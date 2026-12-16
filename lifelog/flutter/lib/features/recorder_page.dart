part of '../android_main.dart';

class RecorderPage extends StatefulWidget{
 const RecorderPage({super.key});
 @override State<RecorderPage> createState()=>_RecorderPageState();
}
class _RecorderPageState extends State<RecorderPage> with WidgetsBindingObserver {
 int tab=0; final elapsed=ValueNotifier<int>(0); bool foreground=true,ticking=false; int revision=-1; DateTime lastSnapshot=DateTime.fromMillisecondsSinceEpoch(0); bool recording=false,busy=false,ready=false,locked=false,privacy=false,playing=false,refreshing=false,authenticating=false;
 String lastError='',used='0 MB',available='Checking…';
 Map<String,dynamic> settings={'camera':'Rear','quality':'720p · 15 fps','codec':'H.264','mic':false,'loop':true,'off':true,'vault':true,'length':'5 min','folder':'LifeLog','folderReady':false,'bio':false};
 List<Map<String,dynamic>> clips=[]; Map<String,dynamic>? clip;
 VideoPlayerController? video; Timer? timer;
 final preview=PreviewBackend();
 bool fullPlayback=false;
 void _update(VoidCallback callback)=>setState(callback);
 void toggleFullPlayback(){setState(()=>fullPlayback=!fullPlayback);}

 @override void initState(){super.initState();WidgetsBinding.instance.addObserver(this);init();}
 Future<void> init()async{try{final s=await this.invoke('settings') as Map; if(!mounted)return;setState((){settings.addAll(Map<String,dynamic>.from(s));settings.remove('limit');settings['codec']='H.264';settings['length']='5 min';if(settings['quality']=='4K · 30 fps')settings['quality']='1080p · 30 fps';if(!['720p · 15 fps','1080p · 30 fps'].contains(settings['quality']))settings['quality']='720p · 15 fps';locked=settings['bio']==true;settings['vault']=true;settings['folder']='LifeLog';ready=true;});await refresh();startTicker();if(locked)await unlock();}catch(e){if(mounted){setState(()=>ready=true);toast('$e');}}}
 void startTicker(){timer?.cancel();if(foreground)timer=Timer.periodic(const Duration(seconds:1),(_)=>tick());}
 @override void didChangeAppLifecycleState(AppLifecycleState state){foreground=state==AppLifecycleState.resumed;if(foreground){startTicker();refresh();}else{timer?.cancel();}if(state==AppLifecycleState.paused&&settings['bio']==true&&!authenticating&&mounted){video?.pause();setState(()=>locked=true);}}
 @override void dispose(){WidgetsBinding.instance.removeObserver(this);timer?.cancel();elapsed.dispose();video?.dispose();super.dispose();}
 void toast(String s){if(mounted)ScaffoldMessenger.of(context).showSnackBar(SnackBar(content:Text(s),duration:const Duration(seconds:4)));}
 Future<void> tick()async{
   if(ticking||!mounted||!foreground)return;
   ticking=true;
   try{
     final m=await this.invoke('recordingStatus') as Map;
     if(!mounted||!foreground)return;
     final active=m['recording']==true;
     final err=m['error'] as String? ?? '';
     elapsed.value=m['elapsed'] as int? ?? 0;
     final changed=active!=recording;
     if(changed)setState(()=>recording=active);
     if(err.isNotEmpty&&err!=lastError)toast(err);
     lastError=err;
     if(changed||revision!=(m['revision'] as int? ?? 0)||DateTime.now().difference(lastSnapshot).inSeconds>=15)await refresh();
   }catch(e){if(mounted&&lastError!='$e'){lastError='$e';toast('$e');}}
   finally{ticking=false;}
 }
 Future<void> refresh()async{
   if(refreshing||!mounted)return;
   refreshing=true;
   try{
     final m=await this.invoke('status') as Map;
     if(!mounted)return;
     elapsed.value=m['elapsed'] as int? ?? 0;
     final next=(m['clips'] as List? ?? []).map((x)=>Map<String,dynamic>.from(x as Map)).toList();
     final active=m['recording']==true,folder=m['folderReady']==true;
     final u=m['used'] as String? ?? '0 MB',a=m['available'] as String? ?? '';
     bool same=clips.length==next.length;
     if(same){for(var i=0;i<clips.length;i++){if(clips[i]['id']!=next[i]['id']||clips[i]['bytes']!=next[i]['bytes']||clips[i]['uri']!=next[i]['uri']){same=false;break;}}}
     if(active!=recording||folder!=settings['folderReady']||u!=used||a!=available||!same){
       setState((){recording=active;settings['folderReady']=folder;used=u;available=a;if(!same)clips=next;});
     }
     revision=m['revision'] as int? ?? 0;
     lastSnapshot=DateTime.now();
     final err=m['error'] as String? ?? '';
     if(err.isNotEmpty&&err!=lastError)toast(err);
     lastError=err;
   }catch(e){if(mounted&&lastError!='$e'){lastError='$e';toast('$e');}}
   finally{refreshing=false;}
 }
 Future<void> change(String key,dynamic value)async{if(recording||busy){toast('Stop recording before changing settings.');return;}final old=settings[key];setState(()=>settings[key]=value);try{await this.invoke('saveSettings',settings);}catch(e){if(mounted)setState(()=>settings[key]=old);toast('$e');}}
 Future<void> runAction(String method,[dynamic arg])async{if(busy)return;setState(()=>busy=true);try{final r=await this.invoke(method,arg);if(r is String&&r.isNotEmpty)toast(r);await refresh();}catch(e){toast('$e');}finally{if(mounted)setState(()=>busy=false);}}
 Future<void> unlock()async{if(authenticating)return;authenticating=true;try{final ok=await this.invoke('authenticate')==true;if(mounted)setState(()=>locked=!ok);}catch(e){toast('$e');}finally{authenticating=false;}}
 Future<void> bio(bool v)async{if(recording||busy)return;authenticating=true;try{if(await this.invoke('authenticate')==true)await change('bio',v);}catch(e){toast('$e');}finally{authenticating=false;}}
 Future<void> choose(String title,String key,List<String> values)async{
   if(recording||busy){toast('Stop recording before changing settings.');return;}
   final v=await showModalBottomSheet<String>(
     context:context,isScrollControlled:true,
     builder:(c)=>SafeArea(child:Center(heightFactor:1,child:ConstrainedBox(
       constraints:const BoxConstraints(maxWidth:LifeLogTokens.maxPageWidth),
       child:SingleChildScrollView(padding:LifeLogTokens.pageBody,
         child:Column(mainAxisSize:MainAxisSize.min,crossAxisAlignment:CrossAxisAlignment.stretch,children:[
           Padding(padding:const EdgeInsets.symmetric(horizontal:LifeLogTokens.content),
             child:Text(title,style:const TextStyle(fontSize:22,fontWeight:FontWeight.bold))),
           const SizedBox(height:LifeLogTokens.gap),
           this.card(values.map((x)=>PressFeedback(
             radius:LifeLogTokens.cardRadius,pressedRadius:LifeLogTokens.pressedRadius,localMaterial:true,
             child:ListTile(contentPadding:LifeLogTokens.rowPadding,
               title:Text(x,style:const TextStyle(fontSize:15)),
               trailing:SizedBox(width:24,child:x==settings[key]?const Icon(Icons.check,color:blue):null),
               selected:x==settings[key],selectedTileColor:const Color(0x140a84ff),
               onTap:()=>Navigator.pop(c,x)))).toList()),
         ])),
     ))),
   );
   if(v==null||!mounted)return;
   if(key=='folder'&&v=='Custom folder'){try{if(await this.invoke('folder')!=true)return;}catch(e){toast('$e');return;}}
   await change(key,v);
 }
 Future<bool> selectFolder()async{if(recording||busy)return false;setState(()=>busy=true);try{final ok=await this.invoke('folder')==true;if(ok){setState(()=>settings['folderReady']=true);await refresh();}return ok;}catch(e){toast(e is PlatformException ? (e.message ?? 'Could not connect the recording folder.') : '$e');return false;}finally{if(mounted)setState(()=>busy=false);}}
 Future<void> record()async{if(busy)return;if(recording){await runAction('stop');}else{if(settings['folderReady']!=true){toast('Choose a dedicated LifeLog folder in internal storage.');if(!await selectFolder())return;}await runAction('start',settings);}}
 Future<void> closeClip()async{final v=video;video=null;if(mounted)setState((){clip=null;playing=false;fullPlayback=false;});await v?.dispose();try{await this.invoke('clearPlayback');}catch(_){}}
 Future<void> openClip(Map<String,dynamic> c)async{if(busy)return;setState(()=>busy=true);VideoPlayerController? v;try{final path=await this.invoke('playback',c['id']) as String;v=kIsWeb?PreviewVideoController(c['seconds'] as int):(path.startsWith('content://')?VideoPlayerController.contentUri(Uri.parse(path)):VideoPlayerController.file(File(path)));await v.initialize();if(!mounted){await v.dispose();return;}final controller=v;if(tab!=1){await controller.dispose();return;}setState((){clip=c;video=controller;playing=false;});}catch(e){await v?.dispose();toast('Playback failed: $e');}finally{if(mounted)setState(()=>busy=false);}}
 String date(Map c){final t=DateTime.fromMillisecondsSinceEpoch(c['date'] as int);return t.toLocal().toString().substring(0,16);}

 @override Widget build(BuildContext c){if(!ready)return const Scaffold(body:Center(child:CircularProgressIndicator()));if(locked)return Scaffold(body:Center(child:pressFilledIconButton(onPressed:unlock,icon:const Icon(Icons.lock_open),label:const Text('Unlock LifeLog'))));if(fullPlayback&&clip!=null&&video!=null)return this.fullPlaybackPage();return Scaffold(body:SafeArea(child:Center(child:ConstrainedBox(constraints:const BoxConstraints(maxWidth:LifeLogTokens.maxPageWidth),child:Column(children:[Expanded(child:tab==0?LayoutBuilder(builder:(context,box)=>FittedBox(fit:BoxFit.scaleDown,alignment:Alignment.topCenter,child:SizedBox(width:box.maxWidth,height:box.maxHeight<640?640:box.maxHeight,child:Padding(padding:const EdgeInsets.fromLTRB(LifeLogTokens.page,LifeLogTokens.page,LifeLogTokens.page,LifeLogTokens.small),child:this.home())))):(tab==1&&clip==null?this.pinnedPage('Timeline','Recordings in your LifeLog folder.',this.timeline(),lazy:true):tab==2&&!privacy?this.pinnedPage('Settings','Make recording work your way.',this.settingsPage()):(tab==1?this.fixedPlayback(this.playback()):SingleChildScrollView(padding:LifeLogTokens.pageBody,child:this.privacyPage())))),if(!privacy)this.nav()])))));}
}
