package app.soma.mobile.capture

import android.content.Context
import android.graphics.Bitmap
import android.graphics.ImageDecoder
import android.net.Uri
import android.util.Base64
import java.io.ByteArrayOutputStream
import kotlin.math.max
import kotlin.math.roundToInt

/** Reference photos: what the model gets to see, and the small previews in the composer. */
object ImageUtils {
    /** A phone photo is 12 MP or more. The model needs shapes and proportions, not pixels, and a smaller image is cheaper and faster. */
    const val MAX_SIDE = 1536
    const val MAX_PHOTOS = 6

    /**
     * The photo as a JPEG (base64) with its longest side at most [MAX_SIDE]. [ImageDecoder] applies the EXIF rotation, and
     * encoding a fresh bitmap leaves the EXIF block behind, so the location of a photo never leaves the phone.
     */
    fun toJpegBase64(context: Context, uri: Uri): String = Base64.encodeToString(toJpegBytes(context, uri), Base64.NO_WRAP)

    /** The same JPEG as bytes: what is sent to the model, and what is kept with the design. */
    fun toJpegBytes(context: Context, uri: Uri): ByteArray {
        val bitmap = decode(context, uri, MAX_SIDE)
        try {
            val out = ByteArrayOutputStream()
            bitmap.compress(Bitmap.CompressFormat.JPEG, 85, out)
            return out.toByteArray()
        } finally { bitmap.recycle() }
    }

    /** The photo as a bitmap for drawing on (rotation applied, at most [MAX_SIDE] on the long side). */
    fun bitmap(context: Context, uri: Uri): Bitmap = decode(context, uri, MAX_SIDE)

    fun thumbnail(context: Context, uri: Uri, side: Int = 192): Bitmap = decode(context, uri, side)

    private fun decode(context: Context, uri: Uri, maxSide: Int): Bitmap =
        ImageDecoder.decodeBitmap(ImageDecoder.createSource(context.contentResolver, uri)) { decoder, info, _ ->
            decoder.allocator = ImageDecoder.ALLOCATOR_SOFTWARE
            val longest = max(info.size.width, info.size.height)
            if (longest > maxSide) {
                val scale = maxSide.toFloat() / longest
                decoder.setTargetSize((info.size.width * scale).roundToInt(), (info.size.height * scale).roundToInt())
            }
        }
}
