-keepattributes *Annotation*, Signature, InnerClasses, EnclosingMethod
-keepclassmembers class kotlinx.serialization.json.** { *; }
-keep @kotlinx.serialization.Serializable class com.wuhanatlas.app.data.** { *; }
-keepclassmembers class com.wuhanatlas.app.data.** {
    *** Companion;
}
-dontwarn org.osmdroid.**
