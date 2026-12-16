package com.lifelog.lifelog_preview

fun main() {
    val accepted = listOf("primary:LifeLog", "primary:LIFELOG", "primary:lifelog", "primary:Documents/LifeLog", "primary:Documents/LIFELOG", "primary:Internal storage/LifeLog", "primary:Movies/LifeLog")
    val rejected = listOf("primary:", "primary:Documents", "primary:Download", "primary:Android/data/LifeLog", "primary:Android/LifeLog", "ABCD-1234:LifeLog", "primary:Documents/../LifeLog", "primary:Documents//LifeLog", "primary:LifeLog/", "primary:LifeLog-other", "LifeLog")
    accepted.forEach { check(FolderPolicy.accepts(it)) { "Rejected valid tree: $it" } }
    rejected.forEach { check(!FolderPolicy.accepts(it)) { "Accepted invalid tree: $it" } }
    println("Folder policy: ${accepted.size + rejected.size} cases passed")
}
