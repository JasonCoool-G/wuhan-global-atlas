import type {
  CostBreakdown,
  HotelOption,
  PartySize,
  TravelPlan,
} from "../types";

export function pickHotelForNight(
  plan: TravelPlan,
  stayZoneId: string,
  selectedHotelByNight: Record<number, string>,
  nightNumber: number
): HotelOption | undefined {
  const zone = plan.stayZones?.[stayZoneId];
  if (!zone || !Array.isArray(zone.hotels) || zone.hotels.length === 0) {
    return undefined;
  }
  const chosenId = selectedHotelByNight[nightNumber];
  if (chosenId) {
    const match = zone.hotels.find((h) => h.id === chosenId);
    if (match) return match;
  }
  // Prefer highest-rated non-over-budget hotel by default for budget fairness
  return zone.hotels.find((h) => !h.isOverBudgetFallback) ?? zone.hotels[0];
}

function roomsNeededForHotel(
  hotel: HotelOption | undefined,
  partySize: PartySize
): number {
  if (!hotel) return Math.ceil(partySize / 2);
  if (
    hotel.roomType === "高分青旅床位" ||
    hotel.roomType === "精品胶囊" ||
    hotel.roomType === "独立单间"
  ) {
    return partySize;
  }
  // 独立双人间 / 特色民宿 default 2 guests per room
  return Math.ceil(partySize / 2);
}

function averageMealPerPerson(
  plan: TravelPlan,
  restaurantIds: string[],
  partySize: PartySize
): number {
  if (!restaurantIds || restaurantIds.length === 0) return 0;
  const key = String(partySize) as "1" | "2" | "3" | "4";
  const prices: number[] = [];
  for (const id of restaurantIds) {
    const rest = plan.restaurants?.[id];
    if (!rest) continue;
    const planPrice = rest.orderingPlans?.[key]?.perPersonRmb;
    if (Number.isFinite(planPrice) && planPrice > 0) {
      prices.push(planPrice);
    } else if (Number.isFinite(rest.avgPriceRmb) && rest.avgPriceRmb > 0) {
      prices.push(rest.avgPriceRmb);
    }
  }
  if (prices.length === 0) return 0;
  return prices.reduce((a, b) => a + b, 0) / prices.length;
}

export function calculatePlanCost(
  plan: TravelPlan,
  selectedDays: number,
  partySize: PartySize,
  selectedHotelByNight: Record<number, string>,
  useSelfDrive: boolean
): CostBreakdown {
  const days = (plan.days || []).slice(0, selectedDays);
  const effectiveDays = Math.max(days.length, 1);
  const nights = Math.max(effectiveDays - 1, 0);

  const wuhanRoundTripPerPerson = plan.costSummary?.wuhanRoundTripRmb ?? 0;
  const visaPerPerson = plan.costSummary?.visaRmb ?? 0;
  const simPerPerson = plan.costSummary?.simRmb ?? 0;
  const contingencyPerPerson =
    (plan.costSummary?.contingencyPerDayRmb ?? 0) * effectiveDays;

  let accommodationRoomTotal = 0;
  let sharedBedNights = 0;
  let doubleRoomNights = 0;

  for (let i = 0; i < nights; i++) {
    const day = days[i];
    const nightNumber = day.dayNumber;
    const hotel = pickHotelForNight(
      plan,
      day.stayZoneId,
      selectedHotelByNight,
      nightNumber
    );
    const midPrice = hotel
      ? Math.round((hotel.minPriceRmb + hotel.maxPriceRmb) / 2)
      : 180;
    const rooms = roomsNeededForHotel(hotel, partySize);
    accommodationRoomTotal += midPrice * rooms;
    if (rooms === partySize && partySize > 1) {
      sharedBedNights += 1;
    } else {
      doubleRoomNights += 1;
    }
  }

  const accommodationPerPerson = accommodationRoomTotal / partySize;

  let mealsPerPerson = 0;
  let transitPerPerson = 0;
  let ticketsPerPerson = 0;

  for (const day of days) {
    mealsPerPerson +=
      averageMealPerPerson(plan, day.meals?.breakfast ?? [], partySize) +
      averageMealPerPerson(plan, day.meals?.lunch ?? [], partySize) +
      averageMealPerPerson(plan, day.meals?.dinner ?? [], partySize);
    transitPerPerson += day.dailyBaseTransportRmb ?? 0;
    ticketsPerPerson += day.dailyTicketsRmb ?? 0;
  }

  let selfDriveTotal = 0;
  let selfDrivePerPerson = 0;
  const canSelfDrive = Boolean(plan.selfDriveGuide);
  const actualSelfDrive = useSelfDrive && canSelfDrive;

  if (actualSelfDrive && plan.selfDriveGuide) {
    const scale = effectiveDays / 15;
    selfDriveTotal =
      plan.selfDriveGuide.dailyRentalRmb * effectiveDays +
      plan.selfDriveGuide.estimatedFuelRmb * scale +
      plan.selfDriveGuide.estimatedTollsRmb * scale;
    selfDrivePerPerson = selfDriveTotal / partySize;
  }

  const effectiveTransitPerPerson = actualSelfDrive
    ? Math.round(transitPerPerson * 0.25)
    : transitPerPerson;

  const totalPerPersonRmb = Math.round(
    wuhanRoundTripPerPerson +
      visaPerPerson +
      simPerPerson +
      accommodationPerPerson +
      mealsPerPerson +
      effectiveTransitPerPerson +
      selfDrivePerPerson +
      ticketsPerPerson +
      contingencyPerPerson
  );

  let accommodationFormulaNote = `${nights} 晚均值`;
  if (sharedBedNights > 0 && doubleRoomNights > 0) {
    accommodationFormulaNote = `${nights} 晚（${doubleRoomNights}晚双人间折半 + ${sharedBedNights}晚单床/单间）`;
  } else if (sharedBedNights > 0) {
    accommodationFormulaNote = `${nights} 晚 × ${partySize} 床/单间`;
  } else if (partySize > 1) {
    accommodationFormulaNote = `${nights} 晚 × ${Math.ceil(partySize / 2)} 间双人/民宿均摊`;
  }

  return {
    selectedDays: effectiveDays,
    nights,
    partySize,
    useSelfDrive: actualSelfDrive,
    wuhanRoundTripPerPerson: Math.round(wuhanRoundTripPerPerson),
    visaPerPerson: Math.round(visaPerPerson),
    simPerPerson: Math.round(simPerPerson),
    accommodationPerPerson: Math.round(accommodationPerPerson),
    accommodationRoomTotal: Math.round(accommodationRoomTotal),
    accommodationFormulaNote,
    mealsPerPerson: Math.round(mealsPerPerson),
    transitPerPerson: Math.round(effectiveTransitPerPerson),
    selfDrivePerPerson: Math.round(selfDrivePerPerson),
    selfDriveTotal: Math.round(selfDriveTotal),
    ticketsPerPerson: Math.round(ticketsPerPerson),
    contingencyPerPerson: Math.round(contingencyPerPerson),
    totalPerPersonRmb,
    totalGroupRmb: totalPerPersonRmb * partySize,
  };
}
