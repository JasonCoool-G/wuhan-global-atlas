package com.wuhanatlas.app.data

import kotlin.math.ceil

/**
 * Live budget breakdown calculator supporting 7..15 days and 1..4 travelers.
 */
object BudgetCalculator {

    private fun isSingleBedOrCapsule(roomType: String): Boolean {
        return roomType.contains("单间") ||
            roomType.contains("胶囊") ||
            roomType.contains("床位") ||
            roomType.contains("青旅")
    }

    fun compute(
        plan: TravelPlan,
        daysCount: Int,
        partySize: Int,
        selectedHotelsByDay: Map<Int, String> = emptyMap(),
    ): BudgetBreakdown {
        val safeDays = daysCount.coerceIn(7, plan.days.size.coerceAtLeast(7))
        val safeParty = partySize.coerceIn(1, 4)
        val activeDays = plan.days.take(safeDays)
        val nightsCount = (safeDays - 1).coerceAtLeast(1)

        var hotelGroupTotal = 0.0
        var roomsNeededSample = ceil(safeParty / 2.0).toInt()
        var mealsPerPerson = 0.0
        var transportGroupTotal = 0.0
        var ticketsPerPerson = 0.0

        activeDays.forEachIndexed { idx, day ->
            // Hotel cost for nights 1..(daysCount-1)
            if (idx < nightsCount) {
                val zone = plan.stayZones[day.stayZoneId]
                val chosenId = selectedHotelsByDay[day.dayNumber]
                val hotel = zone?.hotels?.firstOrNull { it.id == chosenId }
                    ?: zone?.hotels?.firstOrNull { !it.isOverBudgetFallback }
                    ?: zone?.hotels?.firstOrNull()
                if (hotel != null) {
                    val nightly = if (hotel.minPriceRmb > 0) hotel.minPriceRmb else 180.0
                    val rooms = if (isSingleBedOrCapsule(hotel.roomType)) {
                        safeParty
                    } else {
                        ceil(safeParty / 2.0).toInt()
                    }
                    roomsNeededSample = maxOf(roomsNeededSample, rooms)
                    hotelGroupTotal += nightly * rooms
                } else {
                    val rooms = ceil(safeParty / 2.0).toInt()
                    hotelGroupTotal += 180.0 * rooms
                }
            }

            // Meals per person using restaurant orderingPlans for partySize when available
            val mealIds = listOf(day.meals.breakfast, day.meals.lunch, day.meals.dinner)
            mealIds.forEach { slotList ->
                val firstRest = slotList.firstNotNullOfOrNull { plan.restaurants[it] }
                val mealCost = firstRest?.orderingPlans?.get(safeParty.toString())?.perPersonRmb
                    ?: firstRest?.avgPriceRmb
                    ?: 40.0
                mealsPerPerson += mealCost
            }

            // Daily local transit (shared if self-drive)
            transportGroupTotal += day.dailyBaseTransportRmb * safeParty
            ticketsPerPerson += day.dailyTicketsRmb
        }

        // Add self-drive vehicle cost if recommended (shared across party!)
        val selfDrive = plan.selfDriveGuide
        if (plan.isSelfDriveRecommended && selfDrive != null) {
            val scale = safeDays.toDouble() / plan.days.size.coerceAtLeast(15).toDouble()
            val rentalGroup = selfDrive.dailyRentalRmb * safeDays
            val fuelGroup = selfDrive.estimatedFuelRmb * scale
            val tollsGroup = selfDrive.estimatedTollsRmb * scale
            transportGroupTotal = rentalGroup + fuelGroup + tollsGroup +
                activeDays.sumOf { it.dailyBaseTransportRmb * 0.25 } * safeParty
        }

        val rtPerPerson = plan.costSummary.wuhanRoundTripRmb.takeIf { it > 0 }
            ?: plan.wuhanDeparture.options.minOfOrNull { it.roundTripRmb }
            ?: 0.0
        val visaPerPerson = plan.costSummary.visaRmb
        val simPerPerson = plan.costSummary.simRmb
        val hotelPerPerson = hotelGroupTotal / safeParty
        val transportPerPerson = transportGroupTotal / safeParty
        val contingencyPerPerson = plan.costSummary.contingencyPerDayRmb * safeDays

        val perPersonTotal = rtPerPerson +
            visaPerPerson +
            simPerPerson +
            hotelPerPerson +
            mealsPerPerson +
            transportPerPerson +
            ticketsPerPerson +
            contingencyPerPerson

        return BudgetBreakdown(
            daysCount = safeDays,
            partySize = safeParty,
            roomsNeeded = roomsNeededSample,
            wuhanRoundTripPerPerson = rtPerPerson,
            visaPerPerson = visaPerPerson,
            simPerPerson = simPerPerson,
            hotelPerPerson = hotelPerPerson,
            mealsPerPerson = mealsPerPerson,
            transportPerPerson = transportPerPerson,
            ticketsPerPerson = ticketsPerPerson,
            contingencyPerPerson = contingencyPerPerson,
            perPersonTotal = perPersonTotal,
            groupTotal = perPersonTotal * safeParty,
        )
    }

    /**
     * Quick KML 2.2 export matching packages/schema/kml-export.mjs for Android sharing.
     */
    fun exportPlanToKml(plan: TravelPlan, daysCount: Int): String {
        val sb = StringBuilder()
        sb.appendLine("""<?xml version="1.0" encoding="UTF-8"?>""")
        sb.appendLine("""<kml xmlns="http://www.opengis.net/kml/2.2">""")
        sb.appendLine("<Document>")
        sb.appendLine("<name>${esc(plan.title)} (${daysCount}天)</name>")
        sb.appendLine("<description>${esc(plan.intro)}</description>")
        plan.days.take(daysCount).forEach { day ->
            sb.appendLine("<Folder><name>Day ${day.dayNumber}: ${esc(day.title)}</name>")
            val coords = mutableListOf<String>()
            day.hourlyBlocks.forEach { block ->
                if (block.lat != 0.0 || block.lng != 0.0) {
                    coords += "${block.lng},${block.lat},0"
                    sb.appendLine(
                        "<Placemark><name>${esc(block.timeRange)} ${esc(block.title)}</name>" +
                            "<description>${esc(block.intro)}</description>" +
                            "<Point><coordinates>${block.lng},${block.lat},0</coordinates></Point></Placemark>"
                    )
                }
            }
            if (coords.size >= 2) {
                sb.appendLine(
                    "<Placemark><name>Day ${day.dayNumber} Route</name>" +
                        "<LineString><tessellate>1</tessellate><coordinates>${coords.joinToString(" ")}</coordinates></LineString></Placemark>"
                )
            }
            sb.appendLine("</Folder>")
        }
        sb.appendLine("</Document></kml>")
        return sb.toString()
    }

    private fun esc(value: String): String =
        value.replace("&", "&amp;")
            .replace("<", "&lt;")
            .replace(">", "&gt;")
            .replace("\"", "&quot;")
            .replace("'", "&apos;")
}
