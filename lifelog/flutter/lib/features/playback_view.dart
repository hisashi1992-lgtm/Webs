part of '../android_main.dart';

extension _PlaybackView on _RecorderPageState {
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
}
