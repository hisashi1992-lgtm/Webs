import 'dart:async';
import 'dart:io';
import 'dart:ui' show ImageFilter;
import 'package:flutter/material.dart';
import 'package:flutter/cupertino.dart' show CupertinoIcons;
import 'package:flutter/services.dart';
import 'package:video_player/video_player.dart';

void main()=>runApp(const LifeLog());
const bg=Color(0xff0d0e13), panel=Color(0xff1d1e25), muted=Color(0xffa1a1ad), blue=Color(0xff0a84ff), red=Color(0xffff453a), green=Color(0xff30d158);
const channel=MethodChannel('lifelog/native');
String time(int n)=>[n~/3600,n~/60%60,n%60].map((x)=>x.toString().padLeft(2,'0')).join(':');
class LifeLog extends StatelessWidget{
 const LifeLog({super.key});
 @override Widget build(BuildContext context)=>MaterialApp(title:'LifeLog',debugShowCheckedModeBanner:false,theme:ThemeData.dark(useMaterial3:true).copyWith(scaffoldBackgroundColor:bg,colorScheme:const ColorScheme.dark(primary:blue,surface:panel,error:red)),home:const RecorderPage());
}
class RecorderPage extends StatefulWidget{
 const RecorderPage({super.key});
 @override State<RecorderPage> createState()=>_RecorderPageState();
}
class _RecorderPageState extends State<RecorderPage> with WidgetsBindingObserver {
 int tab=0,elapsed=0; bool recording=false,busy=false,ready=false,locked=false,privacy=false,playing=false,refreshing=false,authenticating=false;
 String lastError='',used='0 MB',available='Checking…';
 Map<String,dynamic> settings={'camera':'Rear','quality':'720p · 15 fps','codec':'H.264','mic':false,'loop':true,'off':true,'vault':true,'length':'5 min','limit':'10 GB','folder':'LifeLog','folderReady':false,'bio':false};
 List<Map<String,dynamic>> clips=[]; Map<String,dynamic>? clip;
 VideoPlayerController? video; Timer? timer;
 Future<dynamic> invoke(String m,[dynamic a])=>channel.invokeMethod(m,a);
 @override void initState(){super.initState();WidgetsBinding.instance.addObserver(this);init();}
 Future<void> init()async{try{final s=await invoke('settings') as Map; if(!mounted)return;setState((){settings.addAll(Map<String,dynamic>.from(s));locked=settings['bio']==true;settings['vault']=true;settings['folder']='LifeLog';ready=true;});await refresh();timer=Timer.periodic(const Duration(seconds:1),(_)=>refresh());if(locked)await unlock();}catch(e){if(mounted){setState(()=>ready=true);toast('$e');}}}
 @override void didChangeAppLifecycleState(AppLifecycleState state){if(state==AppLifecycleState.resumed)refresh();if(state==AppLifecycleState.paused&&settings['bio']==true&&!authenticating&&mounted){video?.pause();setState(()=>locked=true);}}
 @override void dispose(){WidgetsBinding.instance.removeObserver(this);timer?.cancel();video?.dispose();super.dispose();}
 void toast(String s){if(mounted)ScaffoldMessenger.of(context).showSnackBar(SnackBar(content:Text(s),duration:const Duration(seconds:4)));}
 Future<void> refresh()async{if(refreshing||!mounted)return;refreshing=true;try{final m=await invoke('status') as Map;if(!mounted)return;setState((){recording=m['recording']==true;settings['folderReady']=m['folderReady']==true;elapsed=m['elapsed'] as int? ?? 0;used=m['used'] as String? ?? '0 MB';available=m['available'] as String? ?? '';clips=(m['clips'] as List? ?? []).map((x)=>Map<String,dynamic>.from(x as Map)).toList();});final err=m['error'] as String? ?? '';if(err.isNotEmpty&&err!=lastError)toast(err);lastError=err;}catch(e){if(lastError!='$e'){lastError='$e';toast('$e');}}finally{refreshing=false;}}
 Future<void> change(String key,dynamic value)async{if(recording||busy){toast('Stop recording before changing settings.');return;}final old=settings[key];setState(()=>settings[key]=value);try{await invoke('saveSettings',settings);}catch(e){if(mounted)setState(()=>settings[key]=old);toast('$e');}}
 Future<void> runAction(String method,[dynamic arg])async{if(busy)return;setState(()=>busy=true);try{final r=await invoke(method,arg);if(r is String&&r.isNotEmpty)toast(r);await refresh();}catch(e){toast('$e');}finally{if(mounted)setState(()=>busy=false);}}
 Future<void> unlock()async{if(authenticating)return;authenticating=true;try{final ok=await invoke('authenticate')==true;if(mounted)setState(()=>locked=!ok);}catch(e){toast('$e');}finally{authenticating=false;}}
 Future<void> bio(bool v)async{if(recording||busy)return;authenticating=true;try{if(await invoke('authenticate')==true)await change('bio',v);}catch(e){toast('$e');}finally{authenticating=false;}}
 Future<void> choose(String title,String key,List<String> values)async{if(recording||busy){toast('Stop recording before changing settings.');return;}final v=await showModalBottomSheet<String>(context:context,builder:(c)=>SafeArea(child:Column(mainAxisSize:MainAxisSize.min,children:[Padding(padding:const EdgeInsets.all(20),child:Text(title,style:const TextStyle(fontSize:22,fontWeight:FontWeight.bold))),...values.map((x)=>ListTile(title:Text(x),trailing:x==settings[key]?const Icon(Icons.check,color:blue):null,onTap:()=>Navigator.pop(c,x)))])));if(v==null||!mounted)return;if(key=='folder'&&v=='Custom folder'){try{if(await invoke('folder')!=true)return;}catch(e){toast('$e');return;}}await change(key,v);}
 Future<bool> selectFolder()async{if(recording||busy)return false;setState(()=>busy=true);try{final ok=await invoke('folder')==true;if(ok){setState(()=>settings['folderReady']=true);await refresh();}return ok;}catch(e){toast('$e');return false;}finally{if(mounted)setState(()=>busy=false);}}
 Future<void> record()async{if(busy)return;if(recording){await runAction('stop');}else{if(settings['folderReady']!=true){toast('Create or select LifeLog in Internal storage or Documents.');if(!await selectFolder())return;}await runAction('start',settings);}}
 Future<void> closeClip()async{final v=video;video=null;if(mounted)setState((){clip=null;playing=false;});await v?.dispose();try{await invoke('clearPlayback');}catch(_){}}
 Future<void> openClip(Map<String,dynamic> c)async{if(busy)return;setState(()=>busy=true);VideoPlayerController? v;try{final path=await invoke('playback',c['id']) as String;v=path.startsWith('content://')?VideoPlayerController.contentUri(Uri.parse(path)):VideoPlayerController.file(File(path));await v.initialize();if(!mounted){await v.dispose();return;}final controller=v;controller.addListener((){if(mounted&&video==controller)setState(()=>playing=controller.value.isPlaying);});setState((){clip=c;video=controller;playing=false;});}catch(e){await v?.dispose();toast('Playback failed: $e');}finally{if(mounted)setState(()=>busy=false);}}
 String date(Map c){final t=DateTime.fromMillisecondsSinceEpoch(c['date'] as int);return t.toLocal().toString().substring(0,16);}
 Widget heading(String t,String sub)=>Column(crossAxisAlignment:CrossAxisAlignment.start,children:[Text(t,style:const TextStyle(fontSize:34,fontWeight:FontWeight.w700,letterSpacing:-1.1)),const SizedBox(height:5),Text(sub,style:const TextStyle(color:muted,fontSize:15)),const SizedBox(height:16)]);
 Widget label(String t)=>Padding(padding:const EdgeInsets.fromLTRB(12,16,0,8),child:Text(t,style:const TextStyle(color:muted,fontSize:13,letterSpacing:.5)));
 Widget card(List<Widget> items)=>Container(decoration:BoxDecoration(color:panel,borderRadius:BorderRadius.circular(18),border:Border.all(color:Colors.white10)),child:Column(children:items));
 Widget row(String t,String v,[VoidCallback? tap])=>ListTile(dense:true,title:Text(t,style:const TextStyle(fontSize:15)),trailing:Row(mainAxisSize:MainAxisSize.min,children:[Text(v,style:const TextStyle(color:muted,fontSize:13)),if(tap!=null)const Icon(Icons.chevron_right,color:muted,size:18)]),onTap:tap);
 Widget toggle(String t,String key)=>SwitchListTile(dense:true,activeColor:green,title:Text(t,style:const TextStyle(fontSize:15)),value:settings[key]==true,onChanged:recording||busy?null:(v)=>key=='bio'?bio(v):change(key,v));
 Widget stat(String t,String v)=>Expanded(child:Container(padding:const EdgeInsets.all(14),decoration:BoxDecoration(color:panel,borderRadius:BorderRadius.circular(20),border:Border.all(color:Colors.white10)),child:Column(crossAxisAlignment:CrossAxisAlignment.start,children:[Text(t,style:const TextStyle(color:muted,fontSize:13)),const SizedBox(height:4),Text(v,style:const TextStyle(fontSize:18,fontWeight:FontWeight.w600))])));
 Widget home()=>Column(crossAxisAlignment:CrossAxisAlignment.start,children:[heading('LifeLog','Your day, one moment at a time.'),Expanded(child:Container(width:double.infinity,decoration:BoxDecoration(gradient:const LinearGradient(begin:Alignment.topCenter,end:Alignment.bottomCenter,colors:[Color(0xff343640),Color(0xff191a21)]),borderRadius:BorderRadius.circular(28),border:Border.all(color:Colors.white10)),child:Column(mainAxisAlignment:MainAxisAlignment.spaceEvenly,children:[Text(busy?'Please wait…':recording?(elapsed==0?'●  Starting / finalizing':'●  Recording'):'Ready to record',style:TextStyle(color:recording?red:muted,fontSize:15,fontWeight:FontWeight.w600)),Text(time(elapsed),style:const TextStyle(fontSize:52,fontWeight:FontWeight.w300,letterSpacing:-2)),Semantics(button:true,label:recording?'Stop recording':'Start recording',child:GestureDetector(onTap:busy?null:record,child:Container(width:104,height:104,decoration:BoxDecoration(shape:BoxShape.circle,border:Border.all(color:Colors.white70,width:3)),alignment:Alignment.center,child:AnimatedContainer(duration:const Duration(milliseconds:180),width:recording?49:88,height:recording?49:88,decoration:BoxDecoration(color:red,borderRadius:BorderRadius.circular(recording?14:44)))))),Column(children:[Text(recording?'Stop recording':'Start recording',style:const TextStyle(fontSize:17,fontWeight:FontWeight.w600)),const SizedBox(height:6),Text(recording?(settings['off']==true?'Screen can be turned off':'Keep the screen on'):'Start while the app is visible',style:const TextStyle(color:muted,fontSize:13))])]))),const SizedBox(height:16),Row(children:[stat('Video quality',settings['quality'].toString()),const SizedBox(width:12),stat('Storage used',used)]),const SizedBox(height:16),card([toggle('Loop recording','loop'),row('Camera',settings['camera'].toString()+' · Mic '+(settings['mic']==true?'on':'off'),()=>choose('Camera','camera',['Rear','Front']))]),const SizedBox(height:12),const Center(child:Text('Recording has a persistent Android stop notification.',style:TextStyle(color:muted,fontSize:11)))]);
 Widget timeline()=>Column(crossAxisAlignment:CrossAxisAlignment.start,children:[Row(children:[stat('Recorded',time(clips.fold<int>(0,(a,c)=>a+(c['seconds'] as int)))),const SizedBox(width:12),stat('Clips',clips.length.toString())]),const SizedBox(height:24),const Text('Saved recordings',style:TextStyle(fontSize:19,fontWeight:FontWeight.w600)),const SizedBox(height:12),if(clips.isEmpty)card([const Padding(padding:EdgeInsets.all(24),child:Text('No recordings yet. Start and stop a recording.'))]),...clips.map((c)=>Padding(padding:const EdgeInsets.only(bottom:10),child:card([ListTile(leading:Icon(c['vault']==true?Icons.lock_outline:Icons.movie_outlined,color:muted),title:Text(date(c)),subtitle:Text(time(c['seconds'] as int)+' · '+((c['bytes'] as int)/1000000).toStringAsFixed(1)+' MB'),onTap:()=>openClip(c))])))]);
 Widget playback(){final c=clip!,v=video!;final max=(v.value.duration.inMilliseconds/1000).clamp(1.0,double.infinity).toDouble();final pos=(v.value.position.inMilliseconds/1000).clamp(0,max).toDouble();return Column(crossAxisAlignment:CrossAxisAlignment.start,children:[TextButton(onPressed:closeClip,child:const Text('‹ Timeline')),heading('Playback',date(c)),AspectRatio(aspectRatio:v.value.aspectRatio,child:VideoPlayer(v)),Slider(value:pos,max:max,onChanged:(p)=>v.seekTo(Duration(milliseconds:(p*1000).round()))),Row(mainAxisAlignment:MainAxisAlignment.spaceBetween,children:[Text(time(pos.toInt())),Text(time(max.toInt()))]),Row(mainAxisAlignment:MainAxisAlignment.center,children:[IconButton(onPressed:()=>v.seekTo(Duration(seconds:(pos-10).clamp(0,max).toInt())),icon:const Icon(Icons.replay_10)),IconButton(iconSize:48,onPressed:()async{if(v.value.isPlaying){await v.pause();}else{if(pos>=max)await v.seekTo(Duration.zero);await v.play();}},icon:Icon(playing?Icons.pause_circle:Icons.play_circle)),IconButton(onPressed:()=>v.seekTo(Duration(seconds:(pos+10).clamp(0,max).toInt())),icon:const Icon(Icons.forward_10))]),card([row('Video',c['quality'].toString()+' · '+c['codec'].toString()),row('Save to folder',c['shared']==true?'Already saved':'MP4 copy',c['shared']==true?null:()async{if(settings['folderReady']!=true&&!await selectFolder())return;await runAction('export',c['id']);})]),Center(child:TextButton(onPressed:()async{final yes=await showDialog<bool>(context:context,builder:(ctx)=>AlertDialog(title:const Text('Delete recording?'),actions:[TextButton(onPressed:()=>Navigator.pop(ctx,false),child:const Text('Cancel')),TextButton(onPressed:()=>Navigator.pop(ctx,true),child:const Text('Delete'))]));if(yes==true){await closeClip();await runAction('delete',c['id']);}},child:const Text('Delete recording',style:TextStyle(color:red))))]);}
 Widget settingsPage()=>Column(crossAxisAlignment:CrossAxisAlignment.start,children:[label('RECORDING'),card([row('Camera',settings['camera'],()=>choose('Camera','camera',['Rear','Front'])),row('Quality',settings['quality'],()=>choose('Quality','quality',['720p · 15 fps','1080p · 30 fps','4K · 30 fps'])),row('Format',settings['codec'],()=>choose('Codec','codec',['H.264','H.265'])),toggle('Microphone','mic'),row('Clip length',settings['length'],()=>choose('Clip length','length',['1 min','5 min','10 min','15 min']))]),label('STORAGE & PRIVACY'),card([row('Storage','LifeLog folder',()=>setState(()=>privacy=true)),row('Recording folder',settings['folderReady']==true?'Connected':'Select folder',selectFolder),row('Available Storage',available),row('Storage limit',settings['limit'],()=>choose('Storage limit','limit',['5 GB','10 GB','20 GB'])),toggle('Loop recording','loop'),toggle('Screen-off recording','off')]),const SizedBox(height:12),const Text('Android permissions and recording notification are required. Supported quality depends on your device. Loop recording deletes the oldest LifeLog folder clips when space is needed. Older internal recordings are not automatically deleted.',style:TextStyle(color:muted,fontSize:12))]);
 Widget privacyPage()=>Column(crossAxisAlignment:CrossAxisAlignment.start,children:[TextButton(onPressed:()=>setState(()=>privacy=false),child:const Text('‹ Settings')),heading('Privacy & Storage','Recordings stay out of the gallery.'),label('STORAGE'),card([row('Recording folder',settings['folderReady']==true?'Connected':'Select folder',selectFolder),row('Format','MP4'),row('Gallery visibility','Excluded (.nomedia)')]),const SizedBox(height:12),const Text('Choose LifeLog in Internal storage or Documents. My Files can open these videos. They are not encrypted and can be accessed by anyone with folder access. Reconnect the same folder after reinstalling. Older encrypted recordings remain readable in LifeLog; use Save to folder to keep an MP4 copy.',style:TextStyle(color:muted,fontSize:13)),label('SECURITY'),card([toggle('Device lock','bio'),row('Encrypted Backup','Create',()=>runAction('backup')),row('Restore Backup','Select file',()async{if(settings['folderReady']!=true&&!await selectFolder())return;await runAction('restore');})])]);
// LifeLog Repo: dark glass capsule, 302 x 62, with a sliding selection lens.
Widget nav() {
  const activeInk = Color(0xff64aeff);
  const inactiveInk = Color(0xffdbdee6);
  const labels = ['Record', 'Timeline', 'Settings'];
  const icons = [CupertinoIcons.camera, CupertinoIcons.clock, CupertinoIcons.gear];
  final radius = BorderRadius.circular(31);
  return Padding(
    padding: const EdgeInsets.fromLTRB(16, 8, 16, 25),
    child: Center(
      child: ConstrainedBox(
        constraints: const BoxConstraints(maxWidth: 302),
        child: SizedBox(
          width: double.infinity,
          height: 62,
          child: DecoratedBox(
            decoration: BoxDecoration(
              borderRadius: radius,
              boxShadow: const [
                BoxShadow(color: Color(0x66000000), blurRadius: 22, offset: Offset(0, 8)),
              ],
            ),
            child: ClipRRect(
              borderRadius: radius,
              child: BackdropFilter(
                filter: ImageFilter.blur(sigmaX: 22, sigmaY: 22),
                child: Container(
                  padding: const EdgeInsets.all(4),
                  decoration: BoxDecoration(
                    borderRadius: radius,
                    gradient: const LinearGradient(
                      begin: Alignment.topLeft,
                      end: Alignment.bottomRight,
                      colors: [Color(0xc92b2f39), Color(0xbd1f222a), Color(0xd01c1e26)],
                    ),
                    border: Border.all(color: const Color(0x3bcdDdf6), width: 1),
                  ),
                  child: LayoutBuilder(
                    builder: (context, constraints) {
                      final width = constraints.maxWidth / 3;
                      return Stack(
                        children: [
                          AnimatedPositioned(
                            duration: const Duration(milliseconds: 300),
                            curve: Curves.easeOutCubic,
                            left: tab * width, top: 0, bottom: 0, width: width,
                            child: DecoratedBox(
                              decoration: BoxDecoration(
                                borderRadius: BorderRadius.circular(27),
                                gradient: const LinearGradient(
                                  begin: Alignment.topCenter,
                                  end: Alignment.bottomCenter,
                                  colors: [Color(0x33d1e2fa), Color(0x18becdeb)],
                                ),
                                border: Border.all(color: const Color(0x24d1e2fa)),
                              ),
                            ),
                          ),
                          Row(
                            children: List.generate(3, (i) {
                              final selected = i == tab;
                              final ink = selected ? activeInk : inactiveInk;
                              return Expanded(
                                child: Semantics(
                                  button: true, selected: selected, label: labels[i],
                                  child: GestureDetector(
                                    behavior: HitTestBehavior.opaque,
                                    onTap: () {
                                      if (i == tab && clip == null && !privacy) return;
                                      if(clip!=null)closeClip();
                                      setState(() { tab = i; clip = null; playing = false; privacy = false; });
                                    },
                                    child: Column(
                                      mainAxisAlignment: MainAxisAlignment.center,
                                      children: [
                                        Icon(icons[i], size: 26, color: ink),
                                        const SizedBox(height: 2),
                                        Text(labels[i], style: TextStyle(
                                          color: ink, fontSize: 11,
                                          fontWeight: FontWeight.w600, height: 1.15,
                                        )),
                                      ],
                                    ),
                                  ),
                                ),
                              );
                            }),
                          ),
                        ],
                      );
                    },
                  ),
                ),
              ),
            ),
          ),
        ),
      ),
    ),
  );
}
// The page heading is outside the scroll viewport so it stays pinned.
Widget pinnedPage(String title, String subtitle, Widget content) {
  return Column(
    crossAxisAlignment: CrossAxisAlignment.stretch,
    children: [
      Padding(
        padding: const EdgeInsets.fromLTRB(18, 18, 18, 12),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(title, style: const TextStyle(
              fontSize: 20, fontWeight: FontWeight.w700, letterSpacing: -.35,
            )),
            const SizedBox(height: 5),
            Text(subtitle, style: const TextStyle(color: muted, fontSize: 15)),
          ],
        ),
      ),
      Expanded(
        child: SingleChildScrollView(
          key: PageStorageKey<String>('pinned-$title'),
          padding: const EdgeInsets.fromLTRB(18, 0, 18, 20),
          child: content,
        ),
      ),
    ],
  );
}


 @override Widget build(BuildContext c){if(!ready)return const Scaffold(body:Center(child:CircularProgressIndicator()));if(locked)return Scaffold(body:Center(child:FilledButton.icon(onPressed:unlock,icon:const Icon(Icons.lock_open),label:const Text('Unlock LifeLog'))));return Scaffold(body:SafeArea(child:Center(child:ConstrainedBox(constraints:const BoxConstraints(maxWidth:430),child:Column(children:[Expanded(child:tab==0?LayoutBuilder(builder:(context,box)=>FittedBox(fit:BoxFit.scaleDown,alignment:Alignment.topCenter,child:SizedBox(width:box.maxWidth,height:box.maxHeight<640?640:box.maxHeight,child:Padding(padding:const EdgeInsets.fromLTRB(18,18,18,8),child:home())))):(tab==1&&clip==null?pinnedPage('Timeline','Recordings in your LifeLog folder.',timeline()):tab==2&&!privacy?pinnedPage('Settings','Make recording work your way.',settingsPage()):SingleChildScrollView(padding:const EdgeInsets.fromLTRB(18,18,18,20),child:tab==1?playback():privacyPage()))),if(!privacy)nav()])))));}
}
