package com.lifelog.lifelog_preview

import org.json.JSONObject

/** Shared capture and storage policy. Keep existing preferences and on-disk formats compatible. */
internal object RecordingPolicy {
    const val SEGMENT_MS = 300000L
    const val FREE_SPACE_FLOOR = 1_000_000_000L
    const val HD_BITRATE = 4_000_000
    const val FULL_HD_BITRATE = 10_000_000
    const val AUDIO_BITRATE = 128_000

    fun recordingConfig(j:JSONObject):JSONObject = JSONObject(j.toString()).apply{
        remove("limit")
        put("codec","H.264")
        put("length","5 min")
        put("quality",when(optString("quality")){"4K · 30 fps","1080p · 30 fps"->"1080p · 30 fps";else->"720p · 15 fps"})
    }
}
