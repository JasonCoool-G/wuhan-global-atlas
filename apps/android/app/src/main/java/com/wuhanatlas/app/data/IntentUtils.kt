package com.wuhanatlas.app.data

import android.content.ClipData
import android.content.ClipboardManager
import android.content.Context
import android.content.Intent
import android.net.Uri
import android.widget.Toast

object IntentUtils {

    fun openExternalUrl(context: Context, rawUrl: String) {
        val url = rawUrl.trim()
        if (url.isEmpty()) {
            Toast.makeText(context, "暂无可用链接", Toast.LENGTH_SHORT).show()
            return
        }
        val normalized = if (url.startsWith("http://") || url.startsWith("https://")) url else "https://$url"
        runCatching {
            val intent = Intent(Intent.ACTION_VIEW, Uri.parse(normalized)).apply {
                addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
            }
            context.startActivity(intent)
        }.onFailure {
            Toast.makeText(context, "无法打开链接，请检查浏览器", Toast.LENGTH_SHORT).show()
        }
    }

    fun openGoogleMapsPlace(
        context: Context,
        placeUrl: String,
        lat: Double,
        lng: Double,
        label: String,
    ) {
        val encodedLabel = Uri.encode(label)
        val candidateUrl = when {
            placeUrl.isNotBlank() -> placeUrl
            lat != 0.0 || lng != 0.0 -> "https://www.google.com/maps/search/?api=1&query=$lat,$lng"
            else -> "https://www.google.com/maps/search/?api=1&query=$encodedLabel"
        }
        runCatching {
            val mapIntent = Intent(Intent.ACTION_VIEW, Uri.parse(candidateUrl)).apply {
                setPackage("com.google.android.apps.maps")
                addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
            }
            if (mapIntent.resolveActivity(context.packageManager) != null) {
                context.startActivity(mapIntent)
            } else {
                openExternalUrl(context, candidateUrl)
            }
        }.onFailure {
            // Fallback to geo URI or browser
            val geoUri = Uri.parse("geo:$lat,$lng?q=$lat,$lng($encodedLabel)")
            val fallback = runCatching {
                context.startActivity(
                    Intent(Intent.ACTION_VIEW, geoUri).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
                )
            }
            if (fallback.isFailure) {
                openExternalUrl(context, candidateUrl)
            }
        }
    }

    fun openGoogleMapsDirections(
        context: Context,
        dirUrl: String,
        lat: Double,
        lng: Double,
        label: String,
    ) {
        val candidateUrl = when {
            dirUrl.isNotBlank() -> dirUrl
            lat != 0.0 || lng != 0.0 -> "https://www.google.com/maps/dir/?api=1&destination=$lat,$lng"
            else -> "https://www.google.com/maps/dir/?api=1&destination=${Uri.encode(label)}"
        }
        runCatching {
            val mapIntent = Intent(Intent.ACTION_VIEW, Uri.parse(candidateUrl)).apply {
                setPackage("com.google.android.apps.maps")
                addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
            }
            if (mapIntent.resolveActivity(context.packageManager) != null) {
                context.startActivity(mapIntent)
            } else {
                openExternalUrl(context, candidateUrl)
            }
        }.onFailure {
            openExternalUrl(context, candidateUrl)
        }
    }

    fun shareText(context: Context, title: String, content: String) {
        runCatching {
            val send = Intent(Intent.ACTION_SEND).apply {
                type = "text/plain"
                putExtra(Intent.EXTRA_SUBJECT, title)
                putExtra(Intent.EXTRA_TEXT, content)
            }
            context.startActivity(
                Intent.createChooser(send, title).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
            )
        }.onFailure {
            Toast.makeText(context, "分享失败", Toast.LENGTH_SHORT).show()
        }
    }

    fun copyToClipboard(context: Context, label: String, text: String) {
        val clipboard = context.getSystemService(Context.CLIPBOARD_SERVICE) as? ClipboardManager
        clipboard?.setPrimaryClip(ClipData.newPlainText(label, text))
        Toast.makeText(context, "已复制", Toast.LENGTH_SHORT).show()
    }
}
