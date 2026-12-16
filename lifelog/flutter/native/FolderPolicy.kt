package com.lifelog.lifelog_preview

/** Validate the decoded SAF tree document ID, not the displayed storage name. */
internal object FolderPolicy {
    fun accepts(id: String): Boolean {
        if (!id.substringBefore(':').equals("primary", ignoreCase = true)) return false
        val parts = id.substringAfter(':', "").split('/')
        if (parts.any { it.isBlank() || it == "." || it == ".." }) return false
        if (parts.first().equals("Android", ignoreCase = true)) return false
        return parts.last().equals("LifeLog", ignoreCase = true)
    }
}
