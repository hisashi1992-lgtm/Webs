import 'dart:async';
import 'dart:ui' show ImageFilter;
import 'package:flutter/material.dart';
import 'package:flutter/cupertino.dart' show CupertinoIcons;
void main() => runApp(const LifeLog());
const bg=Color(0xff0d0e13), panel=Color(0xff1d1e25), muted=Color(0xffa1a1ad), blue=Color(0xff0a84ff), red=Color(0xffff453a), green=Color(0xff30d158);
String time(int n)=>'${(n~/3600).toString().padLeft(2,'0')}:${(n~/60%60).toString().padLeft(2,'0')}:${(n%60).toString().padLeft(2,'0')}';
class Clip {final DateTime date; final int seconds; final bool vault; Clip(this.date,this.seconds,this.vault);}
class LifeLog extends StatelessWidget {
const LifeLog({super.key});
@override Widget build(BuildContext c)=>MaterialApp(title:'LifeLog',debugShowCheckedModeBanner:false,theme:ThemeData.dark(useMaterial3:true).copyWith(scaffoldBackgroundColor:bg,colorScheme:const ColorScheme.dark(primary:blue,surface:panel,error:red)),home:const Preview());
}
class Preview extends StatefulWidget {const Preview({super.key});@override State<Preview> createState()=>_PreviewState();}
class _PreviewState extends State<Preview>{
int tab=0,elapsed=0; bool recording=false,dark=false,vault=true,mic=false,loop=true,off=true,bio=false,privacy=false,playing=false;
String camera='Rear',quality='720p · 15 fps',codec='H.265',length='5 min',folder='Movies/LifeLog',limit='10 GB';
final clips=<Clip>[]; final clock=Stopwatch(); DateTime? sessionStart; int savedSeconds=0,segmentSeconds=300; bool sessionVault=true; Clip? clip; double pos=0; Timer? timer,player;
@override void dispose(){timer?.cancel();player?.cancel();super.dispose();}
@override void initState(){super.initState(); final now=DateTime.now();for(int i=0;i<5;i++){clips.add(Clip(now.subtract(Duration(minutes:5*(i+1))),300,true));}}
void saveSegment(int seconds){if(seconds<=0)return;clips.insert(0,Clip(sessionStart!.add(Duration(seconds:savedSeconds)),seconds,sessionVault));savedSeconds+=seconds; if(loop){final maxSeconds=(int.tryParse(limit.split(' ').first)??10)*4000; while(clips.length>1&&clips.fold<int>(0,(a,c)=>a+c.seconds)>maxSeconds){clips.removeLast();}}}
void syncRecording(){elapsed=clock.elapsed.inSeconds;while(elapsed-savedSeconds>=segmentSeconds){saveSegment(segmentSeconds);}}
void start(){if(recording)return;setState((){recording=true;elapsed=0;savedSeconds=0;segmentSeconds=(int.tryParse(length.split(' ').first)??5)*60;sessionVault=vault;sessionStart=DateTime.now();clock.reset();clock.start();});timer=Timer.periodic(const Duration(seconds:1),(_){if(mounted)setState(syncRecording);});}
void stop(){if(!recording)return;timer?.cancel();clock.stop();setState((){syncRecording();saveSegment(elapsed-savedSeconds);recording=false;dark=false;elapsed=0;});}
String shortTime(DateTime t)=>'${t.hour.toString().padLeft(2,'0')}:${t.minute.toString().padLeft(2,'0')}';
String clipRange(Clip c)=>'${shortTime(c.date)} – ${shortTime(c.date.add(Duration(seconds:c.seconds)))}';
String mmss(int n)=>'${(n~/60).toString().padLeft(2,'0')}:${(n%60).toString().padLeft(2,'0')}';
int get totalSeconds=>clips.fold<int>(0,(a,c)=>a+c.seconds);
String get usedStorage{final mb=(totalSeconds+(recording?elapsed-savedSeconds:0))*0.25;return mb>=1000?'${(mb/1000).toStringAsFixed(1)} GB':'${mb.round()} MB';}

void toast(String s)=>ScaffoldMessenger.of(context).showSnackBar(SnackBar(content:Text(s)));
void closeClip(){fullPlayback=false;player?.cancel();setState((){clip=null;playing=false;});}
void seek(double p)=>setState(()=>pos=p.clamp(0,clip!.seconds.toDouble()).toDouble());
void play(){if(playing){player?.cancel();setState(()=>playing=false);return;}if(pos>=clip!.seconds)pos=0;setState(()=>playing=true);player=Timer.periodic(const Duration(seconds:1),(_){if(!mounted||clip==null){player?.cancel();return;}setState((){pos=(pos+1).clamp(0,clip!.seconds.toDouble()).toDouble();if(pos>=clip!.seconds){playing=false;player?.cancel();}});});}
Future<void> choose(String title,List<String> opts,String current,ValueChanged<String> change)async{final v=await showModalBottomSheet<String>(context:context,builder:(c)=>SafeArea(child:Column(mainAxisSize:MainAxisSize.min,children:[Padding(padding:const EdgeInsets.all(20),child:Text(title,style:const TextStyle(fontSize:22,fontWeight:FontWeight.bold))),...opts.map((o)=>ListTile(title:Text(o),trailing:o==current?const Icon(Icons.check,color:blue):null,onTap:()=>Navigator.pop(c,o)))])));if(v!=null&&mounted)setState(()=>change(v));}
Widget heading(String t,String sub)=>Column(crossAxisAlignment:CrossAxisAlignment.start,children:[Text(t,style:const TextStyle(fontSize:34,fontWeight:FontWeight.w700,letterSpacing:-1.1)),const SizedBox(height:5),Text(sub,style:const TextStyle(color:muted,fontSize:15)),const SizedBox(height:16)]);
Widget label(String t)=>Padding(padding:const EdgeInsets.fromLTRB(12,16,0,8),child:Text(t,style:const TextStyle(color:muted,fontSize:13,letterSpacing:.5)));
Widget card(List<Widget> items)=>Container(decoration:BoxDecoration(color:panel,borderRadius:BorderRadius.circular(18),border:Border.all(color:Colors.white10)),child:Column(children:items));
Widget row(String t,String v,[VoidCallback? tap])=>ListTile(dense:true,visualDensity:const VisualDensity(vertical:-1),title:Text(t,style:const TextStyle(fontSize:15)),trailing:Row(mainAxisSize:MainAxisSize.min,children:[Text(v,style:const TextStyle(color:muted,fontSize:13)),if(tap!=null)const Icon(Icons.chevron_right,color:muted,size:18)]),onTap:tap);
Widget toggle(String t,bool v,ValueChanged<bool> fn)=>SwitchListTile(dense:true,activeColor:green,title:Text(t,style:const TextStyle(fontSize:15)),value:v,onChanged:fn);
Widget button(String t,VoidCallback fn,{Color color=blue,IconData icon=Icons.circle})=>SizedBox(width:double.infinity,height:54,child:FilledButton.icon(style:FilledButton.styleFrom(backgroundColor:color,foregroundColor:color==red?Colors.white:bg),onPressed:fn,icon:Icon(icon),label:Text(t,style:const TextStyle(fontSize:16,fontWeight:FontWeight.w600))));
Widget preview(IconData icon,String title,String sub)=>Container(height:264,width:double.infinity,decoration:BoxDecoration(gradient:const LinearGradient(colors:[Color(0xff2a3041),Color(0xff11141d)],begin:Alignment.topLeft,end:Alignment.bottomRight),borderRadius:BorderRadius.circular(24),border:Border.all(color:Colors.white12)),child:Column(mainAxisAlignment:MainAxisAlignment.center,children:[Icon(icon,size:44,color:recording?red:muted),const SizedBox(height:14),Text(title,style:const TextStyle(fontSize:36,fontWeight:FontWeight.w300)),const SizedBox(height:8),Text(sub,style:const TextStyle(color:muted))]));
Widget stat(String title,String value)=>Expanded(child:Container(padding:const EdgeInsets.all(14),decoration:BoxDecoration(color:panel,borderRadius:BorderRadius.circular(20),border:Border.all(color:Colors.white10)),child:Column(crossAxisAlignment:CrossAxisAlignment.start,children:[Text(title,style:const TextStyle(color:muted,fontSize:13)),const SizedBox(height:4),Text(value,style:const TextStyle(fontSize:18,fontWeight:FontWeight.w600))])));
Widget home()=>Column(crossAxisAlignment:CrossAxisAlignment.start,children:[
heading('LifeLog','Your day, one moment at a time.'),
Expanded(child:Container(width:double.infinity,decoration:BoxDecoration(gradient:const LinearGradient(begin:Alignment.topCenter,end:Alignment.bottomCenter,colors:[Color(0xff343640),Color(0xff191a21)]),borderRadius:BorderRadius.circular(28),border:Border.all(color:Colors.white10)),child:Column(mainAxisAlignment:MainAxisAlignment.spaceEvenly,children:[
Text(recording?'●  Recording':'Ready to record',style:TextStyle(color:recording?red:muted,fontSize:15,fontWeight:FontWeight.w600)),
Text(time(elapsed),style:const TextStyle(fontSize:52,fontWeight:FontWeight.w300,letterSpacing:-2,fontFeatures:[])),
Semantics(button:true,label:recording?'Stop recording':'Start recording',child:GestureDetector(onTap:recording?stop:start,child:Container(width:104,height:104,decoration:BoxDecoration(shape:BoxShape.circle,border:Border.all(color:Colors.white70,width:3)),alignment:Alignment.center,child:AnimatedContainer(duration:const Duration(milliseconds:180),width:recording?49:88,height:recording?49:88,decoration:BoxDecoration(color:red,borderRadius:BorderRadius.circular(recording?14:44)))))),
Column(children:[Text(recording?'Stop recording':'Start recording',style:const TextStyle(fontSize:17,fontWeight:FontWeight.w600)),const SizedBox(height:6),GestureDetector(onTap:recording&&off?()=>setState(()=>dark=true):null,child:Text(recording?(off?'Screen can be turned off · test':'Screen-off disabled'):'Lock your phone after starting',style:const TextStyle(color:muted,fontSize:13),textAlign:TextAlign.center))])]))),
const SizedBox(height:16),Row(children:[stat('Video quality',quality),const SizedBox(width:12),stat('Storage used',usedStorage)]),const SizedBox(height:16),
card([toggle('Loop recording',loop,(v)=>setState(()=>loop=v)),row('Camera','$camera · Mic ${mic?'on':'off'}',()=>choose('Camera',['Rear','Front'],camera,(v)=>camera=v))]),
const SizedBox(height:12),const Center(child:Text('UI PREVIEW · SIMULATED RECORDING',style:TextStyle(color:muted,fontSize:10,letterSpacing:.7)))]);

Widget timeline()=>Column(crossAxisAlignment:CrossAxisAlignment.start,children:[Row(children:[stat('Today','${totalSeconds~/3600}h ${totalSeconds~/60%60}m'),const SizedBox(width:12),stat('Clips','${clips.length}')]),const SizedBox(height:24),const Text('Today · Demo recordings',style:TextStyle(fontSize:19,fontWeight:FontWeight.w600)),const SizedBox(height:12),if(clips.isEmpty)card([const Padding(padding:EdgeInsets.all(24),child:Text('No recordings yet. Start and stop a demo recording.'))]),...clips.map((c)=>Padding(padding:const EdgeInsets.only(bottom:10),child:card([ListTile(contentPadding:const EdgeInsets.all(10),leading:Container(width:80,height:58,alignment:Alignment.center,decoration:BoxDecoration(color:const Color(0xff353742),borderRadius:BorderRadius.circular(11)),child:const Text('VIDEO',style:TextStyle(color:muted,fontSize:11))),title:Text(clipRange(c),style:const TextStyle(fontSize:16,fontWeight:FontWeight.w600)),subtitle:Text('${c.seconds<60?'${c.seconds} sec':'${c.seconds~/60} min'} · ${(c.seconds*.25).round()} MB',style:const TextStyle(color:muted,fontSize:13)),onTap:()=>setState((){clip=c;pos=0;playing=false;}))])))]);


 bool fullPlayback=false;
 void toggleFullPlayback(){setState(()=>fullPlayback=!fullPlayback);}
 Widget playbackHeading(String subtitle)=>SizedBox(height:48,child:Row(children:[
   IconButton(tooltip:'Back to Timeline',onPressed:closeClip,icon:const Icon(Icons.chevron_left,color:blue)),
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
       child:Padding(padding:const EdgeInsets.fromLTRB(18,4,18,4),child:content)));
   }
   return Padding(padding:const EdgeInsets.fromLTRB(18,4,18,4),child:content);
 });
 Widget videoFrame(Widget image,{bool full=false})=>Center(
   child:ConstrainedBox(constraints:BoxConstraints(maxHeight:full?double.infinity:260),
     child:ClipRRect(borderRadius:BorderRadius.circular(full?0:20),
       child:Stack(fit:StackFit.expand,children:[
         ColoredBox(color:Colors.black,child:Center(child:image)),
         Positioned(right:6, bottom:6,child:Material(color:const Color(0xb3000000),borderRadius:BorderRadius.circular(24),
           child:IconButton(tooltip:full?'Exit full screen':'Full screen',onPressed:toggleFullPlayback,
             color:Colors.white,icon:Icon(full?Icons.fullscreen_exit:Icons.fullscreen))))
       ]))));

 Widget playback(Clip c){
   return Column(crossAxisAlignment:CrossAxisAlignment.stretch,children:[
     playbackHeading('${clipRange(c)} · ${c.vault?'Private':'Gallery'}'),
     Expanded(child:videoFrame(const Text('Video preview · simulated',style:TextStyle(color:muted)))),
     Column(mainAxisSize:MainAxisSize.min,children:[
   Slider(value:pos,max:c.seconds.toDouble(),onChanged:seek),
   Row(mainAxisAlignment:MainAxisAlignment.spaceBetween,children:[Text(mmss(pos.toInt()),style:const TextStyle(fontSize:12)),Text(mmss(c.seconds),style:const TextStyle(fontSize:12))]),
   Row(mainAxisAlignment:MainAxisAlignment.center,children:[
     IconButton(onPressed:()=>seek(pos-10),icon:const Icon(Icons.replay_10)),
     IconButton(iconSize:40,onPressed:play,icon:Icon(playing?Icons.pause_circle:Icons.play_circle)),
     IconButton(onPressed:()=>seek(pos+10),icon:const Icon(Icons.forward_10))
   ])
 ]),
     Center(child:Text('$quality · $codec',style:const TextStyle(fontSize:12,color:muted),maxLines:1,overflow:TextOverflow.ellipsis)),
     const SizedBox(height:4),
     SizedBox(height:48,child:FilledButton.icon(style:FilledButton.styleFrom(backgroundColor:blue,foregroundColor:Colors.white,minimumSize:const Size(0,48)),onPressed:()=>toast('Preview only. Android opens Save as to export MP4.'),icon:const Icon(Icons.download_rounded),label:const Text('Export MP4'))),
     SizedBox(height:48,child:TextButton(onPressed:()async{final yes=await showDialog<bool>(context:context,builder:(ctx)=>AlertDialog(title:const Text('Delete recording?'),actions:[TextButton(onPressed:()=>Navigator.pop(ctx,false),child:const Text('Cancel')),TextButton(onPressed:()=>Navigator.pop(ctx,true),child:const Text('Delete'))]));if(yes==true&&mounted){closeClip();setState(()=>clips.remove(c));}},child:const Text('Delete recording',style:TextStyle(color:red))))
   ]);
 }
 Widget fullPlaybackPage(){final c=clip!;
   return WillPopScope(onWillPop:()async{toggleFullPlayback();return false;},
     child:Scaffold(backgroundColor:Colors.black,body:SafeArea(child:Padding(
       padding:const EdgeInsets.all(8),child:Column(children:[
         Expanded(child:videoFrame(const Text('Video preview · simulated',style:TextStyle(color:muted)),full:true)),
         Column(mainAxisSize:MainAxisSize.min,children:[
   Slider(value:pos,max:c.seconds.toDouble(),onChanged:seek),
   Row(mainAxisAlignment:MainAxisAlignment.spaceBetween,children:[Text(mmss(pos.toInt()),style:const TextStyle(fontSize:12)),Text(mmss(c.seconds),style:const TextStyle(fontSize:12))]),
   Row(mainAxisAlignment:MainAxisAlignment.center,children:[
     IconButton(onPressed:()=>seek(pos-10),icon:const Icon(Icons.replay_10)),
     IconButton(iconSize:40,onPressed:play,icon:Icon(playing?Icons.pause_circle:Icons.play_circle)),
     IconButton(onPressed:()=>seek(pos+10),icon:const Icon(Icons.forward_10))
   ])
 ])
       ])))));
 }
Widget settings()=>Column(crossAxisAlignment:CrossAxisAlignment.start,children:[label('RECORDING'),card([row('Camera',camera,()=>choose('Camera',['Rear','Front'],camera,(v)=>camera=v)),row('Quality',quality,()=>choose('Quality',['720p · 15 fps','1080p · 30 fps','4K · 30 fps'],quality,(v)=>quality=v)),row('Format',codec,()=>choose('Codec',['H.265','H.264'],codec,(v)=>codec=v)),toggle('Microphone',mic,(v)=>setState(()=>mic=v)),row('Clip length',length,()=>choose('Clip length',['1 min','5 min','10 min','15 min'],length,(v)=>length=v))]),label('STORAGE & PRIVACY'),card([row('Storage Mode',vault?'Private Vault':'Gallery',()=>setState(()=>privacy=true)),row('Export Location',folder,()=>choose('Export location',['Movies/LifeLog','DCIM/LifeLog','Custom (demo)'],folder,(v)=>folder=v)),row('Available Storage','96 GB (demo)'),row('Storage limit',limit,()=>choose('Storage limit',['5 GB','10 GB','20 GB'],limit,(v)=>limit=v)),toggle('Loop recording',loop,(v)=>setState(()=>loop=v)),toggle('Screen-off recording',off,(v)=>setState(()=>off=v))]),const SizedBox(height:12),const Text('Camera use is always indicated by Android. Web preview does not access camera or microphone.',style:TextStyle(color:muted,fontSize:12))]);
Widget privacyPage()=>Column(crossAxisAlignment:CrossAxisAlignment.start,children:[TextButton(onPressed:()=>setState(()=>privacy=false),child:const Text('‹ Settings')),heading('Privacy & Storage','Private by default.'),label('STORAGE MODE'),card([RadioListTile<bool>(title:const Text('Private Vault'),subtitle:const Text('Encrypted .llv · native planned'),value:true,groupValue:vault,onChanged:recording?null:(v)=>setState(()=>vault=v!)),RadioListTile<bool>(title:const Text('Gallery Storage'),subtitle:const Text('MP4 · opt-in'),value:false,groupValue:vault,onChanged:recording?null:(v)=>setState(()=>vault=v!))]),label('SECURITY'),card([row('Encryption','AES-256-GCM (planned)'),toggle('Biometric Lock (demo)',bio,(v)=>setState(()=>bio=v)),row('Encrypted Backup','Set up',()=>toast('Native feature planned')),row('Restore Backup','Select file',()=>toast('Native feature planned'))]),label('EXPORT'),card([row('Export Location',folder,()=>choose('Export location',['Movies/LifeLog','DCIM/LifeLog','Custom (demo)'],folder,(v)=>folder=v)),row('Export Format','MP4')]),const SizedBox(height:16),const Text('Export keeps the original. Uninstall may erase the native vault and keys. Encryption and biometric controls are mock only.',style:TextStyle(color:muted,fontSize:13))]);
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
                                      player?.cancel();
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

@override Widget build(BuildContext c){if(dark)return Scaffold(backgroundColor:Colors.black,body:SafeArea(child:Semantics(button:true,label:'Return to recording preview',child:GestureDetector(behavior:HitTestBehavior.opaque,onTap:()=>setState(()=>dark=false),child:const SizedBox.expand()))));if(fullPlayback&&clip!=null)return fullPlaybackPage();return Scaffold(body:SafeArea(child:Center(child:ConstrainedBox(constraints:const BoxConstraints(maxWidth:430),child:Column(children:[Expanded(child:tab==0?LayoutBuilder(builder:(context,box)=>FittedBox(fit:BoxFit.scaleDown,alignment:Alignment.topCenter,child:SizedBox(width:box.maxWidth,height:box.maxHeight<640?640:box.maxHeight,child:Padding(padding:const EdgeInsets.fromLTRB(18,18,18,8),child:home())))):(tab==1&&clip==null?pinnedPage('Timeline','Private recordings on this device.',timeline()):tab==2&&!privacy?pinnedPage('Settings','Make recording work your way.',settings()):(tab==1?fixedPlayback(playback(clip!)):SingleChildScrollView(key:ValueKey('$tab-$privacy-${clip!=null}'),padding:const EdgeInsets.fromLTRB(18,18,18,20),child:privacyPage())))),if(!privacy)nav()])))));}


}
