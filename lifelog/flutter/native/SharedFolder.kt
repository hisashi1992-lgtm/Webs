package com.lifelog.lifelog_preview

import android.content.Context
import android.net.Uri
import android.os.SystemClock
import android.provider.DocumentsContract
import android.provider.DocumentsContract.Document
import org.json.JSONObject
import java.io.File
import java.util.UUID

// A user-selected, local shared folder. Never publish recordings to MediaStore.
object SharedFolder {
    private const val AUTHORITY="com.android.externalstorage.documents"
    private const val PREF="recordingTree"
    private val pattern=Regex("LifeLog_(\\d+)_([a-f0-9-]{36})_(\\d+)_(720p15|1080p30|4K30)_(H264|H265)\\.mp4")
    private var cachedTree=""
    private var cachedAt=0L
    private var cached=emptyList<JSONObject>()

    fun configured(c:Context):Boolean {
        val raw=Store.prefs(c).getString(PREF,null)?:return false
        val uri=Uri.parse(raw)
        return c.contentResolver.persistedUriPermissions.any{it.uri==uri&&it.isReadPermission&&it.isWritePermission}
    }
    private fun tree(c:Context):Uri {
        require(configured(c)){"Choose the LifeLog recording folder first."}
        return Uri.parse(requireNotNull(Store.prefs(c).getString(PREF,null)))
    }
    private fun checked(uri:Uri) {
        require(uri.authority==AUTHORITY){"Choose a folder in Internal storage, not a cloud provider."}
        val id=DocumentsContract.getTreeDocumentId(uri)
        require(FolderPolicy.accepts(id)){"Select a dedicated folder named LifeLog in your phone’s internal storage (any capitalization). Do not select the storage root or Android folder."}
    }
    private fun parent(t:Uri)=DocumentsContract.buildDocumentUriUsingTree(t,DocumentsContract.getTreeDocumentId(t))
    private fun child(t:Uri,id:String)=DocumentsContract.buildDocumentUriUsingTree(t,id)
    private fun name(c:Context,uri:Uri):String? =
        c.contentResolver.query(uri,arrayOf(Document.COLUMN_DISPLAY_NAME),null,null,null)?.use{if(it.moveToFirst())it.getString(0) else null}
    private fun ensureMarker(c:Context,t:Uri) {
        checked(t)
        val resolver=c.contentResolver
        // ExternalStorageProvider uses path-based document IDs. Query the marker
        // directly because some pickers omit dotfiles from their child listings.
        val expected=child(t,DocumentsContract.getTreeDocumentId(t)+"/.nomedia")
        val exists=try{name(c,expected)==".nomedia"}catch(_:Exception){false}
        if(exists)return
        val children=DocumentsContract.buildChildDocumentsUriUsingTree(t,DocumentsContract.getTreeDocumentId(t))
        val listed=resolver.query(children,arrayOf(Document.COLUMN_DISPLAY_NAME),null,null,null)?.use{q->
            var found=false
            while(q.moveToNext())if(q.getString(0)==".nomedia"){found=true;break}
            found
        }?:false
        if(listed)return
        val made=DocumentsContract.createDocument(resolver,parent(t),"application/octet-stream",".nomedia")
            ?:error("Cannot create .nomedia. Recording has not started.")
        if(name(c,made)!=".nomedia"){
            DocumentsContract.deleteDocument(resolver,made)
            error("This folder provider cannot create the exact .nomedia marker. No video was written.")
        }
        resolver.openOutputStream(made,"wt")?.use{}?:error("Cannot write .nomedia.")
    }
    @Synchronized fun select(c:Context,t:Uri) {
        checked(t)
        require(c.contentResolver.persistedUriPermissions.any{it.uri==t&&it.isReadPermission&&it.isWritePermission}){"Allow both read and write access to the LifeLog folder."}
        ensureMarker(c,t)
        check(Store.prefs(c).edit().putString(PREF,t.toString()).commit()){"Could not save the recording folder. Try again."}
        invalidate()
    }
    @Synchronized fun invalidate(){cachedAt=0L;cachedTree="";cached=emptyList();Store.revision.incrementAndGet()}
    @Synchronized fun requireReady(c:Context){ensureMarker(c,tree(c))}
    @Synchronized fun list(c:Context):List<JSONObject>{
        if(!configured(c))return emptyList()
        val t=tree(c)
        val now=SystemClock.elapsedRealtime()
        if(cachedTree==t.toString()&&now-cachedAt<5000L)return cached
        val uri=DocumentsContract.buildChildDocumentsUriUsingTree(t,DocumentsContract.getTreeDocumentId(t))
        val found=mutableListOf<JSONObject>()
        val fields=arrayOf(Document.COLUMN_DOCUMENT_ID,Document.COLUMN_DISPLAY_NAME,Document.COLUMN_SIZE)
        val cursor=c.contentResolver.query(uri,fields,null,null,null)?:error("Cannot read recording folder.")
        cursor.use{q->
            while(q.moveToNext()){
                val m=pattern.matchEntire(q.getString(1)?:continue)?:continue
                // List destructuring only supports component1 through component5.
                // Regex groups 1–5 are the five captures (group 0 is the full match).
                val (date,id,seconds,quality,codec)=m.destructured
                val bytes=q.getLong(2)
                if(bytes<=0)continue
                found.add(JSONObject().put("id",id).put("date",date.toLong()).put("seconds",seconds.toInt())
                    .put("bytes",bytes).put("vault",false).put("shared",true).put("uri",child(t,q.getString(0)).toString())
                    .put("quality",when(quality){"4K30"->"4K · 30 fps";"1080p30"->"1080p · 30 fps";else->"720p · 15 fps"})
                    .put("codec",if(codec=="H265")"H.265" else "H.264"))
            }
        }
        cachedTree=t.toString();cachedAt=now;cached=found.sortedByDescending{it.optLong("date")}
        return cached
    }
    fun write(c:Context,src:File,id:String,date:Long,seconds:Int,quality:String,codec:String){
        val t=tree(c);ensureMarker(c,t)
        val q=when{quality.startsWith("4K")->"4K30";quality.startsWith("1080")->"1080p30";else->"720p15"}
        val code=if(codec=="H.265")"H265" else "H264"
        val finalName="LifeLog_"+date+"_"+id+"_"+seconds.coerceAtLeast(1)+"_"+q+"_"+code+".mp4"
        val resolver=c.contentResolver
        // Write an unrecognized staging filename first. A crash will not index
        // a half-written MP4 as a completed recording in the timeline.
        val pending=DocumentsContract.createDocument(resolver,parent(t),"application/octet-stream","LifeLog_pending_"+UUID.randomUUID()+".partial")
            ?:error("Could not create recording file.")
        var completed:Uri?=null
        try{
            resolver.openOutputStream(pending,"wt")?.use{out->src.inputStream().use{it.copyTo(out,262144)}}?:error("Cannot write recording.")
            val actual=resolver.query(pending,arrayOf(Document.COLUMN_SIZE),null,null,null)?.use{if(it.moveToFirst())it.getLong(0) else -1L}?:-1L
            require(actual==src.length()){"Recording copy was incomplete."}
            val renamed=DocumentsContract.renameDocument(resolver,pending,finalName)?:error("Could not finalize MP4.")
            completed=renamed
            require(name(c,renamed)==finalName){"Unexpected filename from storage provider."}
            ensureMarker(c,t)
            invalidate()
        }catch(e:Exception){
            try{DocumentsContract.deleteDocument(resolver,completed?:pending)}catch(_:Exception){}
            throw e
        }
    }
    @Synchronized fun delete(c:Context,j:JSONObject){
        require(j.optBoolean("shared")){"Not a shared recording"}
        check(DocumentsContract.deleteDocument(c.contentResolver,Uri.parse(j.getString("uri")))){"Could not delete recording."}
        invalidate()
    }
}
