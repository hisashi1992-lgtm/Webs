package com.lifelog.lifelog_preview

import android.content.ContentValues
import android.content.Context
import android.net.Uri
import android.os.StatFs
import android.provider.DocumentsContract
import android.provider.MediaStore
import android.security.keystore.KeyGenParameterSpec
import android.security.keystore.KeyProperties
import org.json.JSONObject
import java.io.*
import java.security.KeyStore
import java.security.SecureRandom
import java.util.UUID
import java.util.zip.ZipEntry
import java.util.zip.ZipInputStream
import java.util.zip.ZipOutputStream
import javax.crypto.Cipher
import javax.crypto.CipherOutputStream
import javax.crypto.KeyGenerator
import javax.crypto.SecretKeyFactory
import javax.crypto.spec.GCMParameterSpec
import javax.crypto.spec.PBEKeySpec
import javax.crypto.spec.SecretKeySpec

object Store {
    private val rng=SecureRandom()
    val revision=java.util.concurrent.atomic.AtomicLong(0)
    private var legacyAt=0L
    private var legacyCache=emptyList<JSONObject>()
    @Synchronized fun invalidateLegacy(){legacyAt=0L;legacyCache=emptyList();revision.incrementAndGet()}
    fun prefs(c:Context)=c.getSharedPreferences("lifelog",Context.MODE_PRIVATE)
    fun recordingConfig(j:JSONObject):JSONObject = JSONObject(j.toString()).apply{
        remove("limit")
        put("codec","H.264")
        put("length","5 min")
        put("quality",when(optString("quality")){"4K · 30 fps","1080p · 30 fps"->"1080p · 30 fps";else->"720p · 15 fps"})
    }
    fun config(c:Context)=recordingConfig(JSONObject(prefs(c).getString("settings","{}") ?: "{}"))
    fun save(c:Context,j:JSONObject){prefs(c).edit().putString("settings",recordingConfig(j).toString()).apply()}
    fun directory(c:Context)=File(c.filesDir,"clips").apply{mkdirs()}
    fun active(c:Context)=File(c.filesDir,"active").apply{mkdirs()}
    fun playbackDir(c:Context)=File(c.cacheDir,"playback").apply{mkdirs()}
    fun clearPlayback(c:Context){playbackDir(c).listFiles()?.forEach{it.delete()}}
    fun fmt(n:Long)=if(n>=1_000_000_000) "%.2f GB".format(java.util.Locale.US,n/1e9) else "%.1f MB".format(java.util.Locale.US,n/1e6)
    fun available(c:Context)=StatFs(c.filesDir.absolutePath).availableBytes
    @Synchronized private fun key():javax.crypto.SecretKey {
        val ks=KeyStore.getInstance("AndroidKeyStore").apply{load(null)}
        val old=ks.getKey("lifelog_vault_v1",null) as? javax.crypto.SecretKey
        if(old!=null)return old
        return KeyGenerator.getInstance(KeyProperties.KEY_ALGORITHM_AES,"AndroidKeyStore").apply{
            init(KeyGenParameterSpec.Builder("lifelog_vault_v1",KeyProperties.PURPOSE_ENCRYPT or KeyProperties.PURPOSE_DECRYPT)
                .setBlockModes(KeyProperties.BLOCK_MODE_GCM).setEncryptionPaddings(KeyProperties.ENCRYPTION_PADDING_NONE).setKeySize(256).build())
        }.generateKey()
    }
    @Synchronized private fun newEncrypt():Cipher=Cipher.getInstance("AES/GCM/NoPadding").apply{init(Cipher.ENCRYPT_MODE,key())}
    private fun transform(input:InputStream,out:OutputStream,cipher:Cipher){
        val buf=ByteArray(65536)
        while(true){val n=input.read(buf);if(n<0)break;cipher.update(buf,0,n)?.let{out.write(it)}}
        out.write(cipher.doFinal())
    }
    private fun encrypt(src:File,dst:File){
        val cipher=newEncrypt()
        FileOutputStream(dst).buffered().use{out->out.write(cipher.iv);FileInputStream(src).buffered().use{transform(it,out,cipher)}}
    }
    private fun decrypt(src:File,dst:File){
        FileInputStream(src).buffered().use{input->
            val iv=ByteArray(12);DataInputStream(input).readFully(iv)
            val cipher=Cipher.getInstance("AES/GCM/NoPadding").apply{init(Cipher.DECRYPT_MODE,key(),GCMParameterSpec(128,iv))}
            try{FileOutputStream(dst).buffered().use{transform(input,it,cipher)}}catch(e:Exception){dst.delete();throw e}
        }
    }
    @Synchronized private fun legacyList(c:Context):List<JSONObject> {
        val now=android.os.SystemClock.elapsedRealtime()
        if(legacyAt!=0L&&now-legacyAt<15000L)return legacyCache
        legacyCache=directory(c).listFiles()?.filter{it.extension=="json"}?.mapNotNull{
            try{val j=JSONObject(it.readText());if(media(c,j).isFile)j else null}catch(_:Exception){null}
        }?.sortedByDescending{it.optLong("date")}?:emptyList()
        legacyAt=now
        return legacyCache
    }
    fun list(c:Context):List<JSONObject> = (legacyList(c)+SharedFolder.list(c)).distinctBy{it.getString("id")}.sortedByDescending{it.optLong("date")}
    private fun valid(id:String):String{require(Regex("[a-f0-9-]{36}").matches(id)){"Invalid recording ID"};return id}
    private fun meta(c:Context,id:String):JSONObject {
        val local=File(directory(c),valid(id)+".json")
        if(local.isFile)return JSONObject(local.readText())
        return SharedFolder.list(c).firstOrNull{it.getString("id")==id}?:error("Recording not found. Reconnect the LifeLog folder.")
    }
    private fun media(c:Context,j:JSONObject)=File(directory(c),valid(j.getString("id"))+if(j.optBoolean("vault"))".llv" else ".mp4")
    fun bytes(c:Context,clips:List<JSONObject> = list(c))=clips.sumOf{it.optLong("bytes")}+(active(c).listFiles()?.sumOf{it.length()}?:0L)
    // Free-space safety floor, not a quota on the size of the LifeLog library.
    const val FREE_SPACE_FLOOR=1_000_000_000L
    fun enforce(c:Context,j:JSONObject,reserve:Long){
        // Capture and finalization can temporarily need two copies of the clip.
        val required=FREE_SPACE_FLOOR+reserve*2
        if(j.optBoolean("loop",true)&&available(c)<required){
            for(old in list(c).filter{it.optBoolean("shared")}.asReversed()){
                if(available(c)>=required)break
                // Only managed LifeLog clips, never unrelated files or gallery exports.
                SharedFolder.delete(c,old)
            }
        }
        require(available(c)>=required){"Not enough free storage. Recording stopped to protect device space."}
    }
    fun finish(c:Context,src:File,j:JSONObject,date:Long,seconds:Int,restoredId:String?=null):String?{
        if(!src.isFile||src.length()==0L){src.delete();return null}
        val id=restoredId?.let{valid(it)}?:UUID.randomUUID().toString()
        try{
            SharedFolder.write(c,src,id,date,seconds,j.optString("quality","720p · 15 fps"),j.optString("codec","H.264"))
            src.delete()
            return null
        }catch(e:Exception){
            // Preserve the completed original internally if the folder was revoked,
            // removed, or the copy failed. Never fall back to the public gallery.
            return saveRecovery(c,src,j,date,seconds,id,"Folder save failed. MP4 retained inside LifeLog; reconnect the folder and use Save to folder. "+(e.message?:""))
        }
    }
    private fun saveRecovery(c:Context,src:File,j:JSONObject,date:Long,seconds:Int,id:String,warning:String):String {
        val info=JSONObject().put("id",id).put("date",date).put("seconds",seconds.coerceAtLeast(1))
            .put("vault",false).put("quality",j.optString("quality","720p · 15 fps")).put("codec",j.optString("codec","H.264"))
        val dst=media(c,info)
        try{
            src.copyTo(dst)
            info.put("bytes",dst.length())
            val tmp=File(directory(c),id+".pending")
            tmp.writeText(info.toString())
            check(tmp.renameTo(File(directory(c),id+".json"))){"Could not save clip metadata"}
        }catch(e:Exception){dst.delete();throw e}
        src.delete()
        invalidateLegacy()
        return warning
    }
    fun playback(c:Context,id:String):String {
        val j=meta(c,id)
        if(j.optBoolean("shared"))return j.getString("uri")
        val f=media(c,j)
        if(!j.getBoolean("vault"))return f.absolutePath
        clearPlayback(c)
        return File(playbackDir(c),valid(id)+".mp4").also{decrypt(f,it)}.absolutePath
    }
    fun delete(c:Context,id:String){
        val j=meta(c,id)
        if(j.optBoolean("shared")){SharedFolder.delete(c,j);return}
        check(media(c,j).delete()){"Could not delete recording"}
        File(directory(c),valid(id)+".json").delete()
        File(playbackDir(c),valid(id)+".mp4").delete()
        invalidateLegacy()
    }
    private fun plain(c:Context,j:JSONObject):Pair<File,Boolean>{
        if(j.optBoolean("shared")){
            val tmp=File.createTempFile("export-",".mp4",c.cacheDir)
            try{c.contentResolver.openInputStream(Uri.parse(j.getString("uri")))?.use{input->tmp.outputStream().use{input.copyTo(it)}}?:error("Cannot read recording");return tmp to true}catch(e:Exception){tmp.delete();throw e}
        }
        if(!j.getBoolean("vault"))return media(c,j) to false
        val tmp=File.createTempFile("export-",".mp4",c.cacheDir)
        try{decrypt(media(c,j),tmp);return tmp to true}catch(e:Exception){tmp.delete();throw e}
    }
    fun export(c:Context,id:String):String {
        val j=meta(c,id)
        if(j.optBoolean("shared"))return "Already saved in the LifeLog folder."
        val (f,temporary)=plain(c,j)
        try{
            SharedFolder.write(c,f,UUID.randomUUID().toString(),j.getLong("date"),j.getInt("seconds"),j.optString("quality"),j.optString("codec"))
            return "MP4 copy saved in the LifeLog folder. Original kept."
        }finally{if(temporary)f.delete()}
    }
    // Explicit user-selected MP4 export. The original is never moved or deleted.
    fun exportMp4(c:Context,id:String,destination:Uri){
        val j=meta(c,id)
        val resolver=c.contentResolver
        val source=if(j.optBoolean("shared"))Uri.parse(j.getString("uri")) else null
        if(source!=null){
            val sameDocument=source.authority==destination.authority&&
                runCatching{DocumentsContract.getDocumentId(source)==DocumentsContract.getDocumentId(destination)}.getOrDefault(false)
            require(source!=destination&&!sameDocument){"Choose a different file to preserve the original."}
        }
        if(source!=null){
            resolver.openInputStream(source)?.use{input->
                resolver.openOutputStream(destination,"wt")?.use{out->input.copyTo(out,262144)}
                    ?:error("Cannot open export destination")
            }?:error("Cannot read recording")
        }else{
            val (file,temporary)=plain(c,j)
            try{
                file.inputStream().use{input->
                    resolver.openOutputStream(destination,"wt")?.use{out->input.copyTo(out,262144)}
                        ?:error("Cannot open export destination")
                }
            }finally{if(temporary)file.delete()}
        }
    }
    private fun backupKey(password:CharArray,salt:ByteArray):SecretKeySpec{
        val spec=PBEKeySpec(password,salt,310000,256)
        try{return SecretKeySpec(SecretKeyFactory.getInstance("PBKDF2WithHmacSHA256").generateSecret(spec).encoded,"AES")}finally{spec.clearPassword()}
    }
    fun backup(c:Context,uri:Uri,password:CharArray){
        val salt=ByteArray(16).also{rng.nextBytes(it)};val iv=ByteArray(12).also{rng.nextBytes(it)}
        val cipher=Cipher.getInstance("AES/GCM/NoPadding").apply{init(Cipher.ENCRYPT_MODE,backupKey(password,salt),GCMParameterSpec(128,iv))}
        val out=c.contentResolver.openOutputStream(uri,"wt")?:error("Cannot open backup")
        out.use{raw->
            raw.write("LLBACK1".toByteArray(Charsets.US_ASCII));raw.write(salt);raw.write(iv)
            ZipOutputStream(CipherOutputStream(raw,cipher)).use{zip->
                for(j in list(c)){
                    val id=j.getString("id")
                    zip.putNextEntry(ZipEntry(id+".json"));zip.write(j.toString().toByteArray(Charsets.UTF_8));zip.closeEntry()
                    val (f,temp)=plain(c,j)
                    try{zip.putNextEntry(ZipEntry(id+".mp4"));f.inputStream().use{it.copyTo(zip)};zip.closeEntry()}finally{if(temp)f.delete()}
                }
            }
        }
    }
    fun restore(c:Context,uri:Uri,password:CharArray):Int{
        // Authenticate the complete archive before importing any files.
        val archive=File.createTempFile("restore-",".zip",c.cacheDir)
        val staging=File(c.cacheDir,"restore-"+UUID.randomUUID()).apply{mkdirs()}
        try{
            val raw=c.contentResolver.openInputStream(uri)?:error("Cannot open backup")
            raw.buffered().use{input->
                val header=ByteArray(7);val salt=ByteArray(16);val iv=ByteArray(12)
                val data=DataInputStream(input);data.readFully(header);require(String(header,Charsets.US_ASCII)=="LLBACK1"){"Invalid backup"};data.readFully(salt);data.readFully(iv)
                val cipher=Cipher.getInstance("AES/GCM/NoPadding").apply{init(Cipher.DECRYPT_MODE,backupKey(password,salt),GCMParameterSpec(128,iv))}
                archive.outputStream().buffered().use{transform(input,it,cipher)}
            }
            ZipInputStream(archive.inputStream().buffered()).use{zip->
                var count=0
                while(true){
                    val e=zip.nextEntry?:break
                    require(Regex("[a-f0-9-]{36}\\.(json|mp4)").matches(e.name)&&!e.isDirectory){"Invalid archive entry"}
                    require(++count<=20000){"Too many entries"}
                    val dst=File(staging,e.name);require(!dst.exists()){"Duplicate entry"}
                    dst.outputStream().use{out->
                        val buf=ByteArray(65536);var total=0L
                        while(true){val n=zip.read(buf);if(n<0)break;total+=n;require(total<=if(e.name.endsWith(".json"))65536L else 20_000_000_000L){"Archive entry too large"};out.write(buf,0,n)}
                    }
                    zip.closeEntry()
                }
            }
            var count=0
            for(f in staging.listFiles()?.filter{it.extension=="json"}?:emptyList()){
                val j=JSONObject(f.readText());val id=valid(j.getString("id"));require(f.name==id+".json"){"Invalid metadata"}
                val src=File(staging,id+".mp4");require(src.isFile){"Missing video"}
                if(list(c).any{it.optString("id")==id})continue
                val restoreConfig=JSONObject().put("vault",true).put("quality",j.optString("quality")).put("codec",j.optString("codec"))
                // Never overwrite or loop-delete existing clips during a restore.
                require(available(c)>src.length()+100_000_000L){"Not enough space to restore"}
                val warning=finish(c,src,restoreConfig,j.getLong("date"),j.getInt("seconds"),id)
                require(warning==null){warning?:"Restore interrupted"};count++
            }
            return count
        }finally{archive.delete();staging.deleteRecursively()}
    }
}
