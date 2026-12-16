package com.lifelog.lifelog_preview

import android.Manifest
import android.app.AlertDialog
import android.app.KeyguardManager
import android.content.Intent
import android.content.pm.PackageManager
import android.os.Build
import android.os.SystemClock
import android.text.InputType
import android.widget.EditText
import io.flutter.embedding.android.FlutterActivity
import io.flutter.embedding.engine.FlutterEngine
import io.flutter.plugin.common.MethodChannel
import org.json.JSONObject
import java.util.concurrent.Executors

class MainActivity:FlutterActivity(){
    private val io=Executors.newSingleThreadExecutor()
    private var pendingStart:Pair<JSONObject,MethodChannel.Result>?=null
    private var pending:MethodChannel.Result?=null
    private var password:CharArray?=null
    private var pendingCode=0
    private val PERMISSIONS=51
    private val FOLDER=52
    private val BACKUP=53
    private val RESTORE=54
    private val AUTH=55
    private val EXPORT_MP4=56
    private var pendingExportId:String?=null
    private fun map(j:JSONObject):Map<String,Any?> = j.keys().asSequence().associateWith{if(j.isNull(it))null else j.get(it)}
    private fun ioCall(r:MethodChannel.Result,f:()->Any?){
        io.execute{try{val value=f();runOnUiThread{r.success(value)}}catch(e:Exception){runOnUiThread{r.error("LIFELOG",e.message?:e.javaClass.simpleName,null)}}}
    }
    override fun configureFlutterEngine(engine:FlutterEngine){
        super.configureFlutterEngine(engine)
        // Remove decrypted playback cache when a fresh app activity starts.
        Store.clearPlayback(this)
        MethodChannel(engine.dartExecutor.binaryMessenger,"lifelog/native").setMethodCallHandler{call,r->
            try{
                when(call.method){
                    "settings"->r.success(map(Store.config(this).put("folderReady",SharedFolder.configured(this))))
                    "saveSettings"->{val config=JSONObject(call.arguments as Map<*,*>);Store.save(this,config);r.success(true)}
                    "recordingStatus"->r.success(recordingStatus())
                    "status"->ioCall(r){
                        val revision=Store.revision.get()
                        val clips=Store.list(this)
                        recordingStatus()+mapOf("revision" to revision,"used" to Store.fmt(Store.bytes(this,clips)),"available" to Store.fmt(Store.available(this)),
                            "clips" to clips.map{map(it)},"folderReady" to SharedFolder.configured(this))
                    }
                    "start"->requestStart(JSONObject(call.arguments as Map<*,*>),r)
                    "stop"->{if(RecorderService.active)startService(Intent(this,RecorderService::class.java).setAction(RecorderService.STOP));r.success(true)}
                    "playback"->ioCall(r){Store.playback(this,call.arguments as String)}
                    "clearPlayback"->ioCall(r){Store.clearPlayback(this);true}
                    "delete"->ioCall(r){Store.delete(this,call.arguments as String);"Recording deleted. Previously exported copies are kept."}
                    "export"->ioCall(r){Store.export(this,call.arguments as String)}
                    "exportMp4"->chooseMp4Destination(call.arguments as String,r)
                    "folder"->{if(RecorderService.active)r.error("BUSY","Stop recording before changing folders.",null) else launchForResult(Intent(Intent.ACTION_OPEN_DOCUMENT_TREE).addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION or Intent.FLAG_GRANT_WRITE_URI_PERMISSION or Intent.FLAG_GRANT_PERSISTABLE_URI_PERMISSION),FOLDER,r)}
                    "authenticate"->{
                        val kg=getSystemService(KeyguardManager::class.java)
                        if(!kg.isDeviceSecure){r.error("LOCK","Set a PIN, pattern or password in Android settings first.",null)}
                        else {
                            @Suppress("DEPRECATION")
                            val intent=kg.createConfirmDeviceCredentialIntent("Unlock LifeLog","Confirm your device credentials")
                            if(intent==null)r.error("LOCK","Device authentication is unavailable.",null)
                            else launchForResult(intent,AUTH,r)
                        }
                    }
                    "backup"->askPassword(BACKUP,r)
                    "restore"->askPassword(RESTORE,r)
                    else->r.notImplemented()
                }
            }catch(e:Exception){r.error("LIFELOG",e.message?:e.javaClass.simpleName,null)}
        }
    }
    private fun recordingStatus():Map<String,Any>{
        val active=RecorderService.active
        val started=RecorderService.started
        return mapOf("recording" to active,"elapsed" to if(active&&started>0)(SystemClock.elapsedRealtime()-started)/1000 else 0L,"error" to RecorderService.error,"revision" to Store.revision.get())
    }
    private fun requestStart(cfg:JSONObject,r:MethodChannel.Result){
        if(RecorderService.active||pendingStart!=null){r.error("RECORDING","A recording is already starting or running.",null);return}
        val needed=mutableListOf(Manifest.permission.CAMERA)
        if(cfg.optBoolean("mic"))needed.add(Manifest.permission.RECORD_AUDIO)
        // A visible notification with a Stop action is mandatory.
        if(Build.VERSION.SDK_INT>=33)needed.add(Manifest.permission.POST_NOTIFICATIONS)
        val missing=needed.filter{checkSelfPermission(it)!=PackageManager.PERMISSION_GRANTED}
        if(missing.isNotEmpty()){
            pendingStart=cfg to r
            requestPermissions(missing.toTypedArray(),PERMISSIONS)
        }else startNow(cfg,r)
    }
    private fun startNow(cfg:JSONObject,r:MethodChannel.Result){
        try{
            val manager=getSystemService(android.app.NotificationManager::class.java)
            require(manager.areNotificationsEnabled()){"Enable LifeLog notifications before recording."}
            val channel=manager.getNotificationChannel(RecorderService.CHANNEL)
            require(channel==null||channel.importance!=android.app.NotificationManager.IMPORTANCE_NONE){"Enable the LifeLog recording notification channel."}
            require(SharedFolder.configured(this)){"Choose the LifeLog recording folder first."}
            Store.save(this,cfg)
            startForegroundService(Intent(this,RecorderService::class.java).putExtra("config",cfg.toString()))
            r.success("Starting camera…")
        }catch(e:Exception){r.error("START",e.message?:"Could not start recording",null)}
    }
    override fun onRequestPermissionsResult(code:Int,permissions:Array<out String>,grantResults:IntArray){
        super.onRequestPermissionsResult(code,permissions,grantResults)
        if(code!=PERMISSIONS)return
        val request=pendingStart?:return
        pendingStart=null
        if(grantResults.isNotEmpty()&&grantResults.all{it==PackageManager.PERMISSION_GRANTED})startNow(request.first,request.second)
        else request.second.error("PERMISSION","Camera, selected microphone and notification permissions are required. Grant them in Android Settings.",null)
    }
    private fun chooseMp4Destination(id:String,r:MethodChannel.Result){
        if(RecorderService.active||pending!=null){r.error("BUSY","Stop recording or complete the open dialog first.",null);return}
        require(Regex("[a-f0-9-]{36}").matches(id)){"Invalid recording ID"}
        pendingExportId=id
        val intent=Intent(Intent.ACTION_CREATE_DOCUMENT).setType("video/mp4")
            .addCategory(Intent.CATEGORY_OPENABLE)
            .putExtra(Intent.EXTRA_TITLE,"LifeLog_"+System.currentTimeMillis()+"_"+id.take(8)+".mp4")
        launchForResult(intent,EXPORT_MP4,r)
        if(pendingCode!=EXPORT_MP4)pendingExportId=null
    }
    private fun launchForResult(intent:Intent,code:Int,r:MethodChannel.Result){
        if(pending!=null){r.error("BUSY","Complete the open dialog first.",null);return}
        pending=r;pendingCode=code
        try{startActivityForResult(intent,code)}catch(e:Exception){pending=null;pendingCode=0;password?.fill('\u0000');password=null;r.error("PICKER",e.message,null)}
    }
    private fun askPassword(code:Int,r:MethodChannel.Result){
        if(RecorderService.active){r.error("BUSY","Stop recording before backing up or restoring.",null);return}
        if(pending!=null){r.error("BUSY","Complete the open dialog first.",null);return}
        val field=EditText(this).apply{inputType=InputType.TYPE_CLASS_TEXT or InputType.TYPE_TEXT_VARIATION_PASSWORD;hint="At least 8 characters"}
        val dialog=AlertDialog.Builder(this).setTitle(if(code==BACKUP)"Encrypt backup" else "Unlock backup")
            .setMessage("Use a password you can remember. A lost password cannot be recovered.").setView(field)
            .setNegativeButton("Cancel"){_,_->r.success(false)}.setPositiveButton("Continue",null).create()
        dialog.setOnCancelListener{r.success(false)}
        dialog.setOnShowListener{dialog.getButton(AlertDialog.BUTTON_POSITIVE).setOnClickListener{
            val p=field.text.toString()
            if(p.length<8){field.error="Use at least 8 characters";return@setOnClickListener}
            password=p.toCharArray();field.text.clear();dialog.dismiss()
            val i=if(code==BACKUP)Intent(Intent.ACTION_CREATE_DOCUMENT).setType("application/octet-stream").addCategory(Intent.CATEGORY_OPENABLE).putExtra(Intent.EXTRA_TITLE,"LifeLog-backup.llbackup")
                else Intent(Intent.ACTION_OPEN_DOCUMENT).setType("*/*").addCategory(Intent.CATEGORY_OPENABLE)
            launchForResult(i,code,r)
        }}
        dialog.show()
    }
    @Deprecated("Android legacy result bridge")
    override fun onActivityResult(requestCode:Int,resultCode:Int,data:Intent?){
        super.onActivityResult(requestCode,resultCode,data)
        if(requestCode!=pendingCode)return
        val r=pending?:return
        pending=null;pendingCode=0
        if(requestCode==AUTH){r.success(resultCode==RESULT_OK);return}
        val exportId=pendingExportId;pendingExportId=null
        val p=password;password=null
        val uri=data?.data
        if(resultCode!=RESULT_OK||uri==null){p?.fill('\u0000');r.success(false);return}
        when(requestCode){
            EXPORT_MP4->ioCall(r){
                require(exportId!=null){"Missing recording ID"}
                Store.exportMp4(this,exportId,uri)
                "MP4 exported. Original recording kept."
            }
            FOLDER->{try{
                val flags=(data?.flags ?: 0) and (Intent.FLAG_GRANT_READ_URI_PERMISSION or Intent.FLAG_GRANT_WRITE_URI_PERMISSION)
                val required=Intent.FLAG_GRANT_READ_URI_PERMISSION or Intent.FLAG_GRANT_WRITE_URI_PERMISSION
                require((flags and required)==required){"Allow read and write access to the LifeLog folder."}
                contentResolver.takePersistableUriPermission(uri,flags)
                ioCall(r){SharedFolder.select(this,uri);true}
            }catch(e:Exception){r.error("FOLDER",e.message,null)}}
            BACKUP,RESTORE->ioCall(r){
                require(p!=null){"Missing password"}
                try{
                    if(requestCode==BACKUP){Store.backup(this,uri,p);"Encrypted backup saved."}
                    else {SharedFolder.requireReady(this); "Restored "+Store.restore(this,uri,p)+" recordings to the LifeLog folder."}
                }finally{p.fill('\u0000')}
            }
        }
    }
}
