import 'dart:async';
import 'package:flutter/widgets.dart';
import 'package:video_player/video_player.dart';

/// In-memory web preview only. Never requests camera, microphone or files.
class PreviewBackend {
  final settings=<String,dynamic>{'folderReady':false};
  final clips=<Map<String,dynamic>>[];
  final clock=Stopwatch();
  int revision=0, saved=0, sequence=0;
  int started=0;
  bool active=false;
  int get elapsed=>active?clock.elapsed.inSeconds:0;
  void add(int seconds){
    if(seconds<=0)return;
    final quality=settings['quality']??'720p · 15 fps';
    final bitrate=quality.toString().startsWith('1080')?10000000:4000000;
    final bytes=seconds*(bitrate+(settings['mic']==true?128000:0))~/8;
    clips.insert(0,{'id':'demo-${sequence++}','date':started+saved*1000,
      'seconds':seconds,'bytes':bytes,'quality':quality,'codec':'H.264',
      'vault':false,'shared':true,'uri':'demo'});
    saved+=seconds;
    revision++;
  }
  void sync(){if(active){while(elapsed-saved>=300){add(300);}}}
  Map<String,dynamic> status()=>{'recording':active,'elapsed':elapsed,'revision':revision,'error':''};
  Future<dynamic> invoke(String m,dynamic a) async {
    sync();
    switch(m){
      case 'settings': return Map<String,dynamic>.of(settings);
      case 'saveSettings': settings.addAll(Map<String,dynamic>.from(a as Map));return true;
      case 'folder': settings['folderReady']=true;return true;
      case 'authenticate': return true;
      case 'start':
        if(settings['folderReady']!=true)throw StateError('Select the demo folder first.');
        if(!active){settings.addAll(Map<String,dynamic>.from(a as Map));started=DateTime.now().millisecondsSinceEpoch;saved=0;clock.reset();clock.start();active=true;}return true;
      case 'stop':
        if(active){clock.stop();add(elapsed-saved);active=false;}return true;
      case 'recordingStatus':return status();
      case 'status':
        final bytes=clips.fold<int>(0,(n,c)=>n+(c['bytes'] as int));
        return {...status(),'clips':clips.map((c)=>Map<String,dynamic>.of(c)).toList(),'folderReady':settings['folderReady'],'used':'${(bytes/1000000).toStringAsFixed(1)} MB','available':'96 GB (demo)'};
      case 'playback': return 'demo';
      case 'clearPlayback':return true;
      case 'delete':clips.removeWhere((c)=>c['id']==a);revision++;return 'Demo recording deleted.';
      case 'exportMp4':return 'Preview only. No MP4 file created.';
      default:throw UnsupportedError('Preview does not implement $m');
    }
  }
}

/// Uses the same playback controls as Android with a simulated clock.
class PreviewVideoController extends VideoPlayerController {
  PreviewVideoController(this.seconds):super.networkUrl(Uri.parse('https://example.invalid/preview'));
  final int seconds;
  Timer? timer;
  @override Future<void> initialize() async {
    value=VideoPlayerValue(duration:Duration(seconds:seconds),size:const Size(1280,720),isInitialized:true);
  }
  @override Future<void> play() async {
    timer?.cancel();
    value=value.copyWith(isPlaying:true);
    timer=Timer.periodic(const Duration(milliseconds:250),(_){
      final next=value.position+const Duration(milliseconds:250);
      if(next>=value.duration){value=value.copyWith(position:value.duration,isPlaying:false);timer?.cancel();}
      else{value=value.copyWith(position:next);}
    });
  }
  @override Future<void> pause() async {timer?.cancel();value=value.copyWith(isPlaying:false);}
  @override Future<void> seekTo(Duration position) async {
    value=value.copyWith(position:position<Duration.zero?Duration.zero:position>value.duration?value.duration:position);
  }
  @override Future<void> dispose() async {timer?.cancel();await super.dispose();}
}
