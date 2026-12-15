import 'dart:async';
import 'dart:io';
import 'package:flutter/material.dart';
import 'package:flutter/foundation.dart' show kIsWeb;
import 'preview_backend.dart';
import 'package:flutter/cupertino.dart' show CupertinoIcons;
import 'package:flutter/services.dart';
import 'package:video_player/video_player.dart';

void main()=>runApp(const LifeLog());
const bg=Color(0xff0d0e13), panel=Color(0xff1d1e25), muted=Color(0xffa1a1ad), blue=Color(0xff0a84ff), red=Color(0xffff453a), green=Color(0xff30d158);
const channel=MethodChannel('lifelog/native');
String time(int n)=>[n~/3600,n~/60%60,n%60].map((x)=>x.toString().padLeft(2,'0')).join(':');

// Single source of truth for Android and Web layout geometry.
abstract final class LifeLogTokens {
  static const double page=18, content=16, gap=12, section=24,
    small=8, micro=4, rowHeight=52, cardRadius=18, pressedRadius=28,
    panelRadius=28, videoRadius=20, maxPageWidth=430,
    navWidth=302, navHeight=62, selectionInset=4;
  static const double navRadius=navHeight/2,
    selectionRadius=navRadius-selectionInset;
  static const EdgeInsets rowPadding=EdgeInsets.symmetric(horizontal:content);
  static const EdgeInsets pageScroll=EdgeInsets.fromLTRB(page,0,page,section);
  static const EdgeInsets pageBody=EdgeInsets.fromLTRB(page,page,page,section);
  static const EdgeInsets pageHeader=EdgeInsets.fromLTRB(page,page,page,gap);
  static const EdgeInsets playback=EdgeInsets.fromLTRB(page,micro,page,micro);
  static const BorderRadius cardShape=BorderRadius.all(Radius.circular(cardRadius));
  static const RoundedRectangleBorder rowShape=RoundedRectangleBorder(borderRadius:cardShape);
  static const VisualDensity rowDensity=VisualDensity.standard;
}

/* Shared LifeLog interaction tokens. Native controls retain their own
 * callbacks, semantics, focus and keyboard activation. The listener only
 * paints feedback and never competes with scroll/tap gesture recognizers. */
class PressFeedback extends StatefulWidget {
  const PressFeedback({super.key,required this.child,this.enabled=true,
    this.radius,this.pressedRadius,this.surface=false,this.localMaterial=false});
  final Widget child;
  final bool enabled,surface,localMaterial;
  final double? radius,pressedRadius;
  @override State<PressFeedback> createState()=>_PressFeedbackState();
}
class _PressFeedbackState extends State<PressFeedback> {
  int? pointer;
  Offset? origin;
  bool pressed=false;
  void release(){
    pointer=null;origin=null;
    if(pressed&&mounted)setState(()=>pressed=false);
  }
  @override void didUpdateWidget(covariant PressFeedback oldWidget){
    super.didUpdateWidget(oldWidget);
    if(!widget.enabled&&oldWidget.enabled)release();
  }
  @override Widget build(BuildContext context){
    final active=widget.enabled&&pressed;
    final reduceMotion=MediaQuery.disableAnimationsOf(context);
    final duration=reduceMotion?Duration.zero:Duration(milliseconds:active?110:280);
    const curve=Curves.easeOutCubic;
    Widget content=widget.surface||widget.localMaterial
      ? Material(type:MaterialType.transparency,child:widget.child)
      : widget.child;
    if(widget.radius!=null){
      content=AnimatedContainer(
        duration:duration,curve:curve,
        clipBehavior:Clip.antiAlias,
        decoration:BoxDecoration(
          borderRadius:BorderRadius.circular(active?(widget.pressedRadius??widget.radius!):widget.radius!),
          color:widget.surface?Color.lerp(panel,Colors.white,active ? .07 : 0.0):null,
        ),
        foregroundDecoration:widget.surface?BoxDecoration(
          borderRadius:BorderRadius.circular(active?(widget.pressedRadius??widget.radius!):widget.radius!),
          border:Border.all(color:Colors.white10)):null,
        child:content,
      );
    }
    return Listener(
      behavior:HitTestBehavior.translucent,
      onPointerDown:widget.enabled?(event){
        if(pointer!=null||event.buttons!=1)return;
        pointer=event.pointer;origin=event.position;
        setState(()=>pressed=true);
      }:null,
      onPointerMove:(event){
        if(event.pointer==pointer&&origin!=null&&(event.position-origin!).distance>12)release();
      },
      onPointerUp:(event){if(event.pointer==pointer)release();},
      onPointerCancel:(event){if(event.pointer==pointer)release();},
      child:AnimatedScale(scale:active && !reduceMotion ? .97 : 1.0,
        duration:duration,curve:active?Curves.easeOutCubic:Curves.easeOutBack,child:content),
    );
  }
}
Widget pressGesture({required Widget child,VoidCallback? onTap,HitTestBehavior? behavior,double? radius})=>
  PressFeedback(enabled:onTap!=null,radius:radius,child:GestureDetector(behavior:behavior,onTap:onTap,child:child));
Widget pressIconButton({required Widget icon,required VoidCallback? onPressed,String? tooltip,double? iconSize,Color? color})=>
  PressFeedback(enabled:onPressed!=null,child:IconButton(icon:icon,onPressed:onPressed,tooltip:tooltip,iconSize:iconSize,color:color));
Widget pressTextButton({required Widget child,required VoidCallback? onPressed})=>
  PressFeedback(enabled:onPressed!=null,child:TextButton(onPressed:onPressed,child:child));
Widget pressFilledButton({required Widget child,required VoidCallback? onPressed})=>
  PressFeedback(enabled:onPressed!=null,child:FilledButton(onPressed:onPressed,child:child));
Widget pressFilledIconButton({required Widget icon,required Widget label,required VoidCallback? onPressed,ButtonStyle? style})=>
  PressFeedback(enabled:onPressed!=null,child:FilledButton.icon(onPressed:onPressed,icon:icon,label:label,style:style));

class LifeLog extends StatelessWidget{
 const LifeLog({super.key});
 @override Widget build(BuildContext context)=>MaterialApp(title:'LifeLog',debugShowCheckedModeBanner:false,theme:ThemeData.dark(useMaterial3:true).copyWith(
   scaffoldBackgroundColor:bg,
   colorScheme:const ColorScheme.dark(primary:blue,surface:panel,error:red),
   splashFactory:NoSplash.splashFactory,
   // State overlays must follow the same rounded geometry as their controls.
   listTileTheme:const ListTileThemeData(shape:LifeLogTokens.rowShape,contentPadding:LifeLogTokens.rowPadding,minTileHeight:LifeLogTokens.rowHeight,visualDensity:LifeLogTokens.rowDensity,horizontalTitleGap:LifeLogTokens.small,minVerticalPadding:LifeLogTokens.small),
   textButtonTheme:TextButtonThemeData(style:TextButton.styleFrom(shape:const StadiumBorder())),
   filledButtonTheme:FilledButtonThemeData(style:FilledButton.styleFrom(shape:const StadiumBorder())),
   iconButtonTheme:IconButtonThemeData(style:IconButton.styleFrom(shape:const CircleBorder())),
   bottomSheetTheme:const BottomSheetThemeData(shape:RoundedRectangleBorder(borderRadius:BorderRadius.vertical(top:Radius.circular(LifeLogTokens.panelRadius))),clipBehavior:Clip.antiAlias),
 ),home:const RecorderPage());
}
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
 Future<dynamic> invoke(String m,[dynamic a]) async {
   if(!kIsWeb)return channel.invokeMethod(m,a);
   if(m=='folder'||m=='authenticate'){
     final ok=await showDialog<bool>(context:context,builder:(ctx)=>AlertDialog(
       title:Text(m=='folder'?'Select LifeLog folder':'Device lock (demo)'),
       content:Text(m=='folder'?'Internal storage / LifeLog. The Android app creates .nomedia. This is a simulation.':'Android device authentication is simulated in this web preview.'),
       actions:[pressTextButton(onPressed:()=>Navigator.pop(ctx,false),child:const Text('Cancel')),pressFilledButton(onPressed:()=>Navigator.pop(ctx,true),child:Text(m=='folder'?'Use this folder':'Unlock'))]));
     if(ok!=true)return false;
   }
   return preview.invoke(m,a);
 }
 @override void initState(){super.initState();WidgetsBinding.instance.addObserver(this);init();}
 Future<void> init()async{try{final s=await invoke('settings') as Map; if(!mounted)return;setState((){settings.addAll(Map<String,dynamic>.from(s));settings.remove('limit');settings['codec']='H.264';settings['length']='5 min';if(settings['quality']=='4K · 30 fps')settings['quality']='1080p · 30 fps';if(!['720p · 15 fps','1080p · 30 fps'].contains(settings['quality']))settings['quality']='720p · 15 fps';locked=settings['bio']==true;settings['vault']=true;settings['folder']='LifeLog';ready=true;});await refresh();startTicker();if(locked)await unlock();}catch(e){if(mounted){setState(()=>ready=true);toast('$e');}}}
 void startTicker(){timer?.cancel();if(foreground)timer=Timer.periodic(const Duration(seconds:1),(_)=>tick());}
 @override void didChangeAppLifecycleState(AppLifecycleState state){foreground=state==AppLifecycleState.resumed;if(foreground){startTicker();refresh();}else{timer?.cancel();}if(state==AppLifecycleState.paused&&settings['bio']==true&&!authenticating&&mounted){video?.pause();setState(()=>locked=true);}}
 @override void dispose(){WidgetsBinding.instance.removeObserver(this);timer?.cancel();elapsed.dispose();video?.dispose();super.dispose();}
 void toast(String s){if(mounted)ScaffoldMessenger.of(context).showSnackBar(SnackBar(content:Text(s),duration:const Duration(seconds:4)));}
 Future<void> tick()async{
   if(ticking||!mounted||!foreground)return;
   ticking=true;
   try{
     final m=await invoke('recordingStatus') as Map;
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
     final m=await invoke('status') as Map;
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
 Future<void> change(String key,dynamic value)async{if(recording||busy){toast('Stop recording before changing settings.');return;}final old=settings[key];setState(()=>settings[key]=value);try{await invoke('saveSettings',settings);}catch(e){if(mounted)setState(()=>settings[key]=old);toast('$e');}}
 Future<void> runAction(String method,[dynamic arg])async{if(busy)return;setState(()=>busy=true);try{final r=await invoke(method,arg);if(r is String&&r.isNotEmpty)toast(r);await refresh();}catch(e){toast('$e');}finally{if(mounted)setState(()=>busy=false);}}
 Future<void> unlock()async{if(authenticating)return;authenticating=true;try{final ok=await invoke('authenticate')==true;if(mounted)setState(()=>locked=!ok);}catch(e){toast('$e');}finally{authenticating=false;}}
 Future<void> bio(bool v)async{if(recording||busy)return;authenticating=true;try{if(await invoke('authenticate')==true)await change('bio',v);}catch(e){toast('$e');}finally{authenticating=false;}}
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
           card(values.map((x)=>PressFeedback(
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
   if(key=='folder'&&v=='Custom folder'){try{if(await invoke('folder')!=true)return;}catch(e){toast('$e');return;}}
   await change(key,v);
 }
 Future<bool> selectFolder()async{if(recording||busy)return false;setState(()=>busy=true);try{final ok=await invoke('folder')==true;if(ok){setState(()=>settings['folderReady']=true);await refresh();}return ok;}catch(e){toast('$e');return false;}finally{if(mounted)setState(()=>busy=false);}}
 Future<void> record()async{if(busy)return;if(recording){await runAction('stop');}else{if(settings['folderReady']!=true){toast('Create or select LifeLog in Internal storage or Documents.');if(!await selectFolder())return;}await runAction('start',settings);}}
 Future<void> closeClip()async{final v=video;video=null;if(mounted)setState((){clip=null;playing=false;fullPlayback=false;});await v?.dispose();try{await invoke('clearPlayback');}catch(_){}}
 Future<void> openClip(Map<String,dynamic> c)async{if(busy)return;setState(()=>busy=true);VideoPlayerController? v;try{final path=await invoke('playback',c['id']) as String;v=kIsWeb?PreviewVideoController(c['seconds'] as int):(path.startsWith('content://')?VideoPlayerController.contentUri(Uri.parse(path)):VideoPlayerController.file(File(path)));await v.initialize();if(!mounted){await v.dispose();return;}final controller=v;if(tab!=1){await controller.dispose();return;}setState((){clip=c;video=controller;playing=false;});}catch(e){await v?.dispose();toast('Playback failed: $e');}finally{if(mounted)setState(()=>busy=false);}}
 String date(Map c){final t=DateTime.fromMillisecondsSinceEpoch(c['date'] as int);return t.toLocal().toString().substring(0,16);}
 Widget heading(String t,String sub)=>Column(crossAxisAlignment:CrossAxisAlignment.start,children:[Text(t,style:const TextStyle(fontSize:34,fontWeight:FontWeight.w700,letterSpacing:-1.1)),const SizedBox(height:5),Text(sub,style:const TextStyle(color:muted,fontSize:15)),const SizedBox(height:LifeLogTokens.content)]);
 Widget label(String t)=>Padding(
   padding:const EdgeInsets.fromLTRB(LifeLogTokens.content,LifeLogTokens.section,LifeLogTokens.content,LifeLogTokens.small),
   child:Text(t,style:const TextStyle(color:muted,fontSize:13,letterSpacing:.5)));
 // All cards use the same clipped surface, including static and disabled cards.
 Widget card(List<Widget> items,{bool pressable=false})=>PressFeedback(
   enabled:pressable,radius:LifeLogTokens.cardRadius,pressedRadius:LifeLogTokens.pressedRadius,
   surface:true,child:Column(crossAxisAlignment:CrossAxisAlignment.stretch,children:items));
 Widget row(String t,String v,[VoidCallback? tap])=>PressFeedback(
   enabled:tap!=null,radius:LifeLogTokens.cardRadius,pressedRadius:LifeLogTokens.pressedRadius,localMaterial:true,
   child:LayoutBuilder(builder:(context,box)=>ListTile(
     contentPadding:LifeLogTokens.rowPadding,visualDensity:LifeLogTokens.rowDensity,
     title:Text(t,style:const TextStyle(fontSize:15)),
     trailing:ConstrainedBox(constraints:BoxConstraints(maxWidth:box.maxWidth*.52),
       child:Row(mainAxisSize:MainAxisSize.min,children:[
         Flexible(child:Text(v,textAlign:TextAlign.end,style:const TextStyle(color:muted,fontSize:13))),
         if(tap!=null)...[const SizedBox(width:LifeLogTokens.micro),const Icon(Icons.chevron_right,color:muted,size:18)]
       ])),onTap:tap)));
 Widget toggle(String t,String key)=>PressFeedback(
   enabled:!recording&&!busy,radius:LifeLogTokens.cardRadius,pressedRadius:LifeLogTokens.pressedRadius,localMaterial:true,
   child:SwitchListTile(contentPadding:LifeLogTokens.rowPadding,shape:LifeLogTokens.rowShape,
     visualDensity:LifeLogTokens.rowDensity,activeColor:green,title:Text(t,style:const TextStyle(fontSize:15)),
     value:settings[key]==true,onChanged:recording||busy?null:(v)=>key=='bio'?bio(v):change(key,v)));
 Widget stat(String t,String v)=>Expanded(child:card([Padding(
   padding:const EdgeInsets.all(LifeLogTokens.content),
   child:Column(crossAxisAlignment:CrossAxisAlignment.start,children:[
     Text(t,style:const TextStyle(color:muted,fontSize:13)),
     const SizedBox(height:LifeLogTokens.micro),
     Text(v,style:const TextStyle(fontSize:18,fontWeight:FontWeight.w600))
   ]))]));
 Widget home()=>Column(crossAxisAlignment:CrossAxisAlignment.start,children:[heading('LifeLog','Your day, one moment at a time.'),Expanded(child:Container(width:double.infinity,decoration:BoxDecoration(gradient:const LinearGradient(begin:Alignment.topCenter,end:Alignment.bottomCenter,colors:[Color(0xff343640),Color(0xff191a21)]),borderRadius:BorderRadius.circular(LifeLogTokens.panelRadius),border:Border.all(color:Colors.white10)),child:Column(mainAxisAlignment:MainAxisAlignment.spaceEvenly,children:[Text(busy?'Please wait…':recording?'●  Recording / saving':'Ready to record',style:TextStyle(color:recording?red:muted,fontSize:15,fontWeight:FontWeight.w600)),ValueListenableBuilder<int>(valueListenable:elapsed,builder:(context,value,child)=>Text(time(value),style:const TextStyle(fontSize:52,fontWeight:FontWeight.w300,letterSpacing:-2))),Semantics(button:true,label:recording?'Stop recording':'Start recording',child:pressGesture(radius:52,onTap:busy?null:record,child:Container(width:104,height:104,decoration:BoxDecoration(shape:BoxShape.circle,border:Border.all(color:Colors.white70,width:3)),alignment:Alignment.center,child:AnimatedContainer(duration:const Duration(milliseconds:180),width:recording?49:88,height:recording?49:88,decoration:BoxDecoration(color:red,borderRadius:BorderRadius.circular(recording?14:44)))))),Column(children:[Text(recording?'Stop recording':'Start recording',style:const TextStyle(fontSize:17,fontWeight:FontWeight.w600)),const SizedBox(height:6),Text(recording?(settings['off']==true?'Screen can be turned off':'Keep the screen on'):'Start while the app is visible',style:const TextStyle(color:muted,fontSize:13))])]))),const SizedBox(height:LifeLogTokens.content),Row(children:[stat('Video quality',settings['quality'].toString()),const SizedBox(width:LifeLogTokens.gap),stat('Storage used',used)]),const SizedBox(height:LifeLogTokens.content),card([toggle('Loop recording','loop'),row('Camera',settings['camera'].toString()+' · Mic '+(settings['mic']==true?'on':'off'),()=>choose('Camera','camera',['Rear','Front']))]),const SizedBox(height:LifeLogTokens.gap),const Center(child:Text(kIsWeb?'Web simulation · no camera or files accessed.':'Recording has a persistent Android stop notification.',style:TextStyle(color:muted,fontSize:11)))]);
 Widget timeline()=>ListView.builder(
   key:const PageStorageKey<String>('lifelog-timeline'),
   padding:LifeLogTokens.pageScroll,
   itemCount:clips.isEmpty?2:clips.length+1,
   itemBuilder:(context,index){
     if(index==0)return Column(crossAxisAlignment:CrossAxisAlignment.start,children:[
       Row(children:[stat('Recorded',time(clips.fold<int>(0,(a,c)=>a+(c['seconds'] as int)))),const SizedBox(width:LifeLogTokens.gap),stat('Clips',clips.length.toString())]),
       const SizedBox(height:LifeLogTokens.section),const Text('Saved recordings',style:TextStyle(fontSize:19,fontWeight:FontWeight.w600)),const SizedBox(height:LifeLogTokens.gap)]);
     if(clips.isEmpty)return card([const Padding(padding:EdgeInsets.all(LifeLogTokens.content),child:Text('No recordings yet. Start and stop a recording.'))]);
     final c=clips[index-1];
     return Padding(key:ValueKey(c['id']),padding:const EdgeInsets.only(bottom:LifeLogTokens.gap),child:card([ListTile(contentPadding:LifeLogTokens.rowPadding,leading:Icon(c['vault']==true?Icons.lock_outline:Icons.movie_outlined,color:muted),title:Text(date(c)),subtitle:Text(time(c['seconds'] as int)+' · '+((c['bytes'] as int)/1000000).toStringAsFixed(1)+' MB'),onTap:busy?null:()=>openClip(c))],pressable:!busy));
   });


 bool fullPlayback=false;
 void toggleFullPlayback(){setState(()=>fullPlayback=!fullPlayback);}
 Widget playbackHeading(String subtitle)=>SizedBox(height:48,child:Row(children:[
   pressIconButton(tooltip:'Back to Timeline',onPressed:closeClip,icon:const Icon(Icons.chevron_left,color:blue)),
   const SizedBox(width:4),
   Expanded(child:Column(mainAxisAlignment:MainAxisAlignment.center,crossAxisAlignment:CrossAxisAlignment.start,children:[
     const Text('Playback',style:TextStyle(fontSize:20,fontWeight:FontWeight.w700,letterSpacing:-.35)),
     Text(subtitle,style:const TextStyle(color:muted,fontSize:12),maxLines:1,overflow:TextOverflow.ellipsis)
   ]))
 ]));
 // Keep touch targets at their actual logical size. Only the video shrinks.
 // Very short windows or enlarged accessibility text can scroll rather than
 // reducing touch targets or clipping actions.
 Widget fixedPlayback(Widget content)=>LayoutBuilder(builder:(context,box){
   final scale=MediaQuery.textScalerOf(context).scale(14)/14;
   final minHeight=330.0+((scale-1).clamp(0.0,2.0)*120);
   if(box.maxHeight<minHeight){
     return SingleChildScrollView(child:SizedBox(height:minHeight,
       child:Padding(padding:LifeLogTokens.playback,child:content)));
   }
   return Padding(padding:LifeLogTokens.playback,child:content);
 });
 Widget videoFrame(Widget image,{bool full=false})=>Center(
   child:ConstrainedBox(constraints:BoxConstraints(maxHeight:full?double.infinity:260),
     child:ClipRRect(borderRadius:BorderRadius.circular(full?0:LifeLogTokens.videoRadius),
       child:Stack(fit:StackFit.expand,children:[
         ColoredBox(color:Colors.black,child:Center(child:image)),
         Positioned(right:6, bottom:6,child:Material(color:const Color(0xb3000000),borderRadius:BorderRadius.circular(24),clipBehavior:Clip.antiAlias,
           child:pressIconButton(tooltip:full?'Exit full screen':'Full screen',onPressed:toggleFullPlayback,
             color:Colors.white,icon:Icon(full?Icons.fullscreen_exit:Icons.fullscreen))))
       ]))));

 Widget playback(){final c=clip!,v=video!;
   return Column(crossAxisAlignment:CrossAxisAlignment.stretch,children:[
     playbackHeading(date(c)),
     Expanded(child:videoFrame(AspectRatio(aspectRatio:v.value.aspectRatio,child:kIsWeb?const Center(child:Text('Simulated playback',style:TextStyle(color:muted))):VideoPlayer(v)))),
     PlaybackControls(controller:v),
     Center(child:Text(c['quality'].toString()+' · '+c['codec'].toString(),style:const TextStyle(fontSize:12,color:muted),maxLines:1,overflow:TextOverflow.ellipsis)),
     const SizedBox(height:4),
     SizedBox(height:48,child:pressFilledIconButton(style:FilledButton.styleFrom(backgroundColor:blue,foregroundColor:Colors.white,minimumSize:const Size(0,48)),onPressed:busy||recording?null:()=>runAction('exportMp4',c['id']),icon:const Icon(Icons.download_rounded),label:Text(busy?'Please wait…':'Export MP4'))),
     SizedBox(height:48,child:pressTextButton(onPressed:()async{final yes=await showDialog<bool>(context:context,builder:(ctx)=>AlertDialog(title:const Text('Delete recording?'),actions:[pressTextButton(onPressed:()=>Navigator.pop(ctx,false),child:const Text('Cancel')),pressTextButton(onPressed:()=>Navigator.pop(ctx,true),child:const Text('Delete'))]));if(yes==true){await closeClip();await runAction('delete',c['id']);}},child:const Text('Delete recording',style:TextStyle(color:red))))
   ]);
 }
 Widget fullPlaybackPage(){final v=video!;
   return WillPopScope(onWillPop:()async{toggleFullPlayback();return false;},
     child:Scaffold(backgroundColor:Colors.black,body:SafeArea(child:Padding(
       padding:const EdgeInsets.all(8),child:Column(children:[
         Expanded(child:videoFrame(AspectRatio(aspectRatio:v.value.aspectRatio,child:kIsWeb?const Center(child:Text('Simulated playback',style:TextStyle(color:muted))):VideoPlayer(v)),full:true)),
         PlaybackControls(controller:v)
       ])))));
 }
 Widget settingsPage()=>Column(crossAxisAlignment:CrossAxisAlignment.start,children:[label('RECORDING'),card([row('Camera',settings['camera'],()=>choose('Camera','camera',['Rear','Front'])),row('Quality',settings['quality'],()=>choose('Quality','quality',['720p · 15 fps','1080p · 30 fps'])),toggle('Microphone','mic')]),label('STORAGE & PRIVACY'),card([row('Storage','LifeLog folder',()=>setState(()=>privacy=true)),row('Recording folder',settings['folderReady']==true?'Connected':'Select folder',selectFolder),row('Available Storage',available),toggle('Loop recording','loop'),toggle('Screen-off recording','off')]),const SizedBox(height:LifeLogTokens.gap),const Text('Android permissions and recording notification are required. Supported quality depends on your device. No fixed recording quota. LifeLog reserves at least 1 GB of free space plus space to finalize the next clip. Loop recording deletes the oldest LifeLog folder clips only when more free space is needed; otherwise recording stops. Older internal recordings are not automatically deleted.',style:TextStyle(color:muted,fontSize:12))]);
 Widget privacyPage()=>Column(crossAxisAlignment:CrossAxisAlignment.start,children:[pressTextButton(onPressed:()=>setState(()=>privacy=false),child:const Text('‹ Settings')),heading('Privacy & Storage','Recordings stay out of the gallery.'),label('STORAGE'),card([row('Recording folder',settings['folderReady']==true?'Connected':'Select folder',selectFolder),row('Format','MP4'),row('Gallery visibility','Excluded (.nomedia)')]),const SizedBox(height:LifeLogTokens.gap),const Text('Choose LifeLog in Internal storage or Documents. My Files can open these videos. They are not encrypted and can be accessed by anyone with folder access. Reconnect the same folder after reinstalling. Older encrypted recordings remain readable in LifeLog; export an MP4 copy if needed.',style:TextStyle(color:muted,fontSize:13)),label('SECURITY'),card([toggle('Device lock','bio')])]);
// LifeLog Repo: dark glass capsule, 302 x 62, with a sliding selection lens.
Widget nav() {
  const activeInk = Color(0xff64aeff);
  const inactiveInk = Color(0xffdbdee6);
  const labels = ['Record', 'Timeline', 'Settings'];
  const icons = [CupertinoIcons.camera, CupertinoIcons.clock, CupertinoIcons.gear];
  final radius = BorderRadius.circular(LifeLogTokens.navRadius);
  return Padding(
    padding: const EdgeInsets.fromLTRB(LifeLogTokens.page, LifeLogTokens.small, LifeLogTokens.page, LifeLogTokens.section),
    child: Center(
      child: ConstrainedBox(
        constraints: const BoxConstraints(maxWidth: LifeLogTokens.navWidth),
        child: SizedBox(
          width: double.infinity,
          height: LifeLogTokens.navHeight,
          child: DecoratedBox(
            decoration: BoxDecoration(
              borderRadius: radius,
              boxShadow: const [
                BoxShadow(color: Color(0x66000000), blurRadius: 12, offset: Offset(0, 5)),
              ],
            ),
            child: ClipRRect(
              borderRadius: radius,
              child: RepaintBoundary(
                child: Container(
                  padding: const EdgeInsets.all(LifeLogTokens.selectionInset),
                  foregroundDecoration: BoxDecoration(borderRadius: radius,border: Border.all(color: const Color(0x3bcdDdf6),width: 1)),
                  decoration: BoxDecoration(
                    borderRadius: radius,
                    gradient: const LinearGradient(
                      begin: Alignment.topLeft,
                      end: Alignment.bottomRight,
                      colors: [Color(0xff282c36), Color(0xff20232b), Color(0xff1c1e26)],
                    ),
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
                                borderRadius: BorderRadius.circular(LifeLogTokens.selectionRadius),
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
                                  child: pressGesture(
                                    radius: LifeLogTokens.selectionRadius,
                                    behavior: HitTestBehavior.opaque,
                                    onTap: () {
                                      if (i == tab && clip == null && !privacy) return;
                                      if(busy)return;
                                      if(clip!=null)closeClip();
                                      setState(() { tab = i; clip = null; playing = false; privacy = false; });
                                      if(i!=0)refresh();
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
Widget pinnedPage(String title, String subtitle, Widget content, {bool lazy=false}) {
  return Column(
    crossAxisAlignment: CrossAxisAlignment.stretch,
    children: [
      Padding(
        padding: LifeLogTokens.pageHeader,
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
        child: lazy?content:SingleChildScrollView(
          key: PageStorageKey<String>('pinned-$title'),
          padding: LifeLogTokens.pageScroll,
          child: content,
        ),
      ),
    ],
  );
}


 @override Widget build(BuildContext c){if(!ready)return const Scaffold(body:Center(child:CircularProgressIndicator()));if(locked)return Scaffold(body:Center(child:pressFilledIconButton(onPressed:unlock,icon:const Icon(Icons.lock_open),label:const Text('Unlock LifeLog'))));if(fullPlayback&&clip!=null&&video!=null)return fullPlaybackPage();return Scaffold(body:SafeArea(child:Center(child:ConstrainedBox(constraints:const BoxConstraints(maxWidth:LifeLogTokens.maxPageWidth),child:Column(children:[Expanded(child:tab==0?LayoutBuilder(builder:(context,box)=>FittedBox(fit:BoxFit.scaleDown,alignment:Alignment.topCenter,child:SizedBox(width:box.maxWidth,height:box.maxHeight<640?640:box.maxHeight,child:Padding(padding:const EdgeInsets.fromLTRB(LifeLogTokens.page,LifeLogTokens.page,LifeLogTokens.page,LifeLogTokens.small),child:home())))):(tab==1&&clip==null?pinnedPage('Timeline','Recordings in your LifeLog folder.',timeline(),lazy:true):tab==2&&!privacy?pinnedPage('Settings','Make recording work your way.',settingsPage()):(tab==1?fixedPlayback(playback()):SingleChildScrollView(padding:LifeLogTokens.pageBody,child:privacyPage())))),if(!privacy)nav()])))));}
}

class PlaybackControls extends StatefulWidget{
 const PlaybackControls({super.key,required this.controller});
 final VideoPlayerController controller;
 @override State<PlaybackControls> createState()=>_PlaybackControlsState();
}
class _PlaybackControlsState extends State<PlaybackControls>{
 double? drag;
 Future<void> seek(double seconds)async{
   final duration=widget.controller.value.duration.inMilliseconds/1000;
   await widget.controller.seekTo(Duration(milliseconds:(seconds.clamp(0.0,duration)*1000).round()));
 }
 @override Widget build(BuildContext context)=>ValueListenableBuilder<VideoPlayerValue>(
   valueListenable:widget.controller,
   builder:(context,value,child){
     final max=(value.duration.inMilliseconds/1000).clamp(1.0,double.infinity).toDouble();
     final pos=(drag??value.position.inMilliseconds/1000).clamp(0.0,max).toDouble();
     return Column(mainAxisSize:MainAxisSize.min,children:[
       Slider(value:pos,max:max,onChangeStart:(p)=>setState(()=>drag=p),onChanged:(p)=>setState(()=>drag=p),
         onChangeEnd:(p)async{try{await seek(p);}finally{if(mounted)setState(()=>drag=null);}}),
       Row(mainAxisAlignment:MainAxisAlignment.spaceBetween,children:[Text(time(pos.toInt())),Text(time(max.toInt()))]),
       Row(mainAxisAlignment:MainAxisAlignment.center,children:[
         pressIconButton(onPressed:()=>seek(pos-10),icon:const Icon(Icons.replay_10)),
         pressIconButton(iconSize:40,onPressed:()async{if(value.isPlaying){await widget.controller.pause();}else{if(value.position>=value.duration)await widget.controller.seekTo(Duration.zero);await widget.controller.play();}},icon:Icon(value.isPlaying?Icons.pause_circle:Icons.play_circle)),
         pressIconButton(onPressed:()=>seek(pos+10),icon:const Icon(Icons.forward_10))])
     ]);
   });
}
