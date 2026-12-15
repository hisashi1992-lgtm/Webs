package com.lifelog.lifelog_preview

import android.Manifest
import android.app.*
import android.content.*
import android.content.pm.PackageManager
import android.content.pm.ServiceInfo
import android.hardware.camera2.*
import android.media.MediaRecorder
import android.os.*
import android.util.Range
import org.json.JSONObject
import java.io.File

class RecorderService:Service(){
    companion object{
        @Volatile var active=false
        @Volatile var recording=false
        @Volatile var started=0L
        @Volatile var error=""
        const val CHANNEL="lifelog_recording"
        const val STOP="com.lifelog.STOP"
    }
    private lateinit var thread:HandlerThread
    private lateinit var worker:Handler
    private var camera:CameraDevice?=null
    private var session:CameraCaptureSession?=null
    private var recorder:MediaRecorder?=null
    private var file:File?=null
    private var segmentDate=0L
    private var segmentStart=0L
    private var wake:PowerManager.WakeLock?=null
    private var cfg=JSONObject()
    private var generation=0
    private var ending=false
    private var registered=false
    private var bitrate=4_000_000
    private var segmentMs=300000L
    private val saver=java.util.concurrent.Executors.newSingleThreadExecutor()
    private var pendingSaves=0
    private var destroyed=false
    private val screen=object:BroadcastReceiver(){
        override fun onReceive(c:Context?,i:Intent?){if(i?.action==Intent.ACTION_SCREEN_OFF&&!cfg.optBoolean("off",true))worker.post{finishAll("")}}
    }
    override fun onBind(i:Intent?)=null
    override fun onCreate(){super.onCreate();thread=HandlerThread("LifeLogCamera").apply{start()};worker=Handler(thread.looper)}
    override fun onStartCommand(intent:Intent?,flags:Int,startId:Int):Int{
        if(intent?.action==STOP){worker.post{finishAll("")};return START_NOT_STICKY}
        if(active)return START_NOT_STICKY
        cfg=Store.recordingConfig(JSONObject(intent?.getStringExtra("config")?:"{}"))
        active=true;recording=false;started=0;error=""
        try{
            val manager=getSystemService(NotificationManager::class.java)
            manager.createNotificationChannel(NotificationChannel(CHANNEL,"LifeLog recording",NotificationManager.IMPORTANCE_LOW))
            val stop=PendingIntent.getService(this,1,Intent(this,RecorderService::class.java).setAction(STOP),PendingIntent.FLAG_IMMUTABLE or PendingIntent.FLAG_UPDATE_CURRENT)
            val open=PendingIntent.getActivity(this,2,Intent(this,MainActivity::class.java),PendingIntent.FLAG_IMMUTABLE or PendingIntent.FLAG_UPDATE_CURRENT)
            val n=Notification.Builder(this,CHANNEL).setSmallIcon(android.R.drawable.ic_menu_camera).setContentTitle("LifeLog recording").setContentText("Camera is in use. Tap Stop to finish.").setOngoing(true).setOnlyAlertOnce(true).setContentIntent(open).addAction(Notification.Action.Builder(android.R.drawable.ic_media_pause,"Stop",stop).build()).build()
            val types=ServiceInfo.FOREGROUND_SERVICE_TYPE_CAMERA or (if(cfg.optBoolean("mic"))ServiceInfo.FOREGROUND_SERVICE_TYPE_MICROPHONE else 0)
            if(Build.VERSION.SDK_INT>=30)startForeground(41,n,types) else startForeground(41,n)
            if(Build.VERSION.SDK_INT>=33)registerReceiver(screen,IntentFilter(Intent.ACTION_SCREEN_OFF),Context.RECEIVER_NOT_EXPORTED) else { @Suppress("DEPRECATION") registerReceiver(screen,IntentFilter(Intent.ACTION_SCREEN_OFF)) }
            registered=true
            if(cfg.optBoolean("off",true)){wake=getSystemService(PowerManager::class.java).newWakeLock(PowerManager.PARTIAL_WAKE_LOCK,"LifeLog:Recorder").apply{acquire()}}
            worker.post{begin()}
        }catch(e:Exception){error=e.message?:"Could not start foreground service";active=false;stopSelf()}
        return START_NOT_STICKY
    }
    @Suppress("DEPRECATION")
    private fun begin(){
        if(ending)return
        val token=++generation
        try{
            val manager=getSystemService(CameraManager::class.java)
            val facing=if(cfg.optString("camera")=="Front")CameraCharacteristics.LENS_FACING_FRONT else CameraCharacteristics.LENS_FACING_BACK
            val id=manager.cameraIdList.firstOrNull{manager.getCameraCharacteristics(it).get(CameraCharacteristics.LENS_FACING)==facing}?:error("Selected camera is unavailable")
            val chars=manager.getCameraCharacteristics(id)
            val quality=cfg.optString("quality","720p · 15 fps")
            val width=if(quality.startsWith("1080"))1920 else 1280
            val height=if(width==1920)1080 else 720
            val fps=if(quality.contains("15 fps"))15 else 30
            val sizes=chars.get(CameraCharacteristics.SCALER_STREAM_CONFIGURATION_MAP)?.getOutputSizes(MediaRecorder::class.java)
            require(sizes?.any{it.width==width&&it.height==height}==true){"Selected resolution is not supported by this camera"}
            val ranges=chars.get(CameraCharacteristics.CONTROL_AE_AVAILABLE_TARGET_FPS_RANGES)
            val range=ranges?.filter{it.lower<=fps&&it.upper>=fps}?.minByOrNull{it.upper-it.lower}?:error("Selected frame rate is unsupported")
            bitrate=if(width==1920)10_000_000 else 4_000_000
            segmentMs=(cfg.optString("length","5 min").substringBefore(" ").toLongOrNull()?:5L)*60000L
            val reserve=(bitrate.toLong()+if(cfg.optBoolean("mic"))128000 else 0)*segmentMs/8000
            SharedFolder.requireReady(this)
            Store.enforce(this,cfg,reserve)
            file=File.createTempFile("recording-",".mp4",Store.active(this))
            val r=if(Build.VERSION.SDK_INT>=31)MediaRecorder(this) else MediaRecorder()
            recorder=r
            if(cfg.optBoolean("mic"))r.setAudioSource(MediaRecorder.AudioSource.MIC)
            r.setVideoSource(MediaRecorder.VideoSource.SURFACE)
            r.setOutputFormat(MediaRecorder.OutputFormat.MPEG_4)
            r.setVideoEncoder(if(cfg.optString("codec")=="H.265")MediaRecorder.VideoEncoder.HEVC else MediaRecorder.VideoEncoder.H264)
            r.setVideoSize(width,height);r.setVideoFrameRate(fps);r.setVideoEncodingBitRate(bitrate)
            if(cfg.optBoolean("mic")){r.setAudioEncoder(MediaRecorder.AudioEncoder.AAC);r.setAudioEncodingBitRate(128000);r.setAudioSamplingRate(44100)}
            r.setOrientationHint(chars.get(CameraCharacteristics.SENSOR_ORIENTATION)?:90)
            r.setOutputFile(file!!.absolutePath)
            r.setOnErrorListener{_,what,extra->worker.post{if(token==generation)finishAll("Recorder error "+what+"/"+extra)}}
            r.prepare()
            if(checkSelfPermission(Manifest.permission.CAMERA)!=PackageManager.PERMISSION_GRANTED)error("Camera permission missing")
            manager.openCamera(id,object:CameraDevice.StateCallback(){
                override fun onOpened(device:CameraDevice){
                    if(token!=generation||ending){device.close();return}
                    camera=device
                    try{
                        val surface=r.surface
                        val request=device.createCaptureRequest(CameraDevice.TEMPLATE_RECORD).apply{addTarget(surface);set(CaptureRequest.CONTROL_AE_TARGET_FPS_RANGE,range)}
                        device.createCaptureSession(listOf(surface),object:CameraCaptureSession.StateCallback(){
                            override fun onConfigured(s:CameraCaptureSession){
                                if(token!=generation||ending){s.close();return};session=s
                                try{s.setRepeatingRequest(request.build(),null,worker);r.start();segmentDate=System.currentTimeMillis();segmentStart=SystemClock.elapsedRealtime();if(started==0L)started=segmentStart;recording=true
                                    worker.postDelayed({if(token==generation&&!ending)rotate()},segmentMs)
                                    worker.postDelayed({if(token==generation&&!ending)monitor(token)},5000L)
                                }catch(e:Exception){finishAll(e.message?:"Unable to start camera capture")}
                            }
                            override fun onConfigureFailed(s:CameraCaptureSession){s.close();if(token==generation)finishAll("Camera could not configure selected video quality")}
                        },worker)
                    }catch(e:Exception){finishAll(e.message?:"Camera configuration failed")}
                }
                override fun onDisconnected(d:CameraDevice){d.close();if(token==generation)finishAll("Camera disconnected")}
                override fun onError(d:CameraDevice,e:Int){d.close();if(token==generation)finishAll("Camera error "+e)}
            },worker)
        }catch(e:Exception){finishAll(e.message?:"Unable to start recording")}
    }
    private fun monitor(token:Int){
        if(token!=generation||ending)return
        try{
            // Keep room to finalize the current private MP4 into the shared folder.
            val currentBytes=file?.length()?:0L
            if(Store.available(this)<Store.FREE_SPACE_FLOOR+currentBytes){finishAll("Low free storage. Recording stopped to protect device space.");return}
            worker.postDelayed({monitor(token)},5000L)
        }catch(e:Exception){finishAll(e.message?:"Storage check failed")}
    }
    private fun closeSegment(){
        ++generation
        val r=recorder;recorder=null
        val f=file;file=null
        val was=recording;recording=false
        var saved=false
        val seconds=((SystemClock.elapsedRealtime()-segmentStart)/1000).toInt()
        try{session?.stopRepeating()}catch(_:Exception){}
        if(was&&r!=null){try{r.stop();saved=true}catch(e:Exception){
            val detail="Clip was interrupted before MP4 finalization."
            error=if(error.isBlank())detail else "$error $detail"
        }}
        try{session?.close()}catch(_:Exception){};session=null
        try{camera?.close()}catch(_:Exception){};camera=null
        try{r?.reset();r?.release()}catch(_:Exception){}
        if(f!=null){
            if(saved)queueSave(f,segmentDate,seconds)
            else if(f.isFile&&f.length()>0L){
                // Keep incomplete media in private active storage for recovery.
                // Never present an unfinalized MP4 as a playable timeline clip.
                val detail="Incomplete recording retained in private storage; playback is not guaranteed."
                error=if(error.isBlank())detail else "$error $detail"
            }else f.delete()
        }
    }
    // Finalize completed clips on a bounded serial I/O worker, not the camera thread.
    private fun queueSave(f:File,date:Long,seconds:Int){
        pendingSaves++
        val settings=JSONObject(cfg.toString())
        saver.execute{
            val problem=try{Store.finish(this,f,settings,date,seconds)}catch(e:Exception){"Could not finalize recording: "+(e.message?:"unknown error")}
            worker.post{
                pendingSaves--
                if(problem!=null){
                    error=problem
                    if(!ending)finishAll(problem)
                }
                if(ending&&pendingSaves==0)completeStop()
            }
        }
    }
    private fun rotate(){
        if(pendingSaves>0){finishAll("Storage is too slow to keep up. Recording stopped safely.");return}
        closeSegment()
        if(error.isNotEmpty()){finishAll(error);return}
        worker.postDelayed({if(!ending)begin()},250L)
    }
    private fun finishAll(message:String){
        if(ending)return
        ending=true
        if(message.isNotEmpty())error=message
        closeSegment()
        if(pendingSaves==0)completeStop()
    }
    private fun completeStop(){
        active=false;recording=false;started=0
        try{wake?.let{if(it.isHeld)it.release()}}catch(_:Exception){}
        wake=null
        stopForeground(STOP_FOREGROUND_REMOVE);stopSelf()
        if(destroyed)thread.quitSafely()
    }
    override fun onDestroy(){
        if(registered){try{unregisterReceiver(screen)}catch(_:Exception){}}
        worker.post{
            destroyed=true
            if(!ending)finishAll("Recording service stopped")
            saver.shutdown()
            if(pendingSaves==0)thread.quitSafely()
        }
        super.onDestroy()
    }
}
