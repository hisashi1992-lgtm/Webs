part of '../android_main.dart';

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
