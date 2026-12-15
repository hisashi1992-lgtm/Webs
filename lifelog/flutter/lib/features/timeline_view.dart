part of '../android_main.dart';

extension _TimelineView on _RecorderPageState {
 Widget timeline()=>ListView.builder(
   key:const PageStorageKey<String>('lifelog-timeline'),
   padding:LifeLogTokens.pageScroll,
   itemCount:clips.isEmpty?2:clips.length+1,
   itemBuilder:(context,index){
     if(index==0)return Column(crossAxisAlignment:CrossAxisAlignment.start,children:[
       Row(children:[this.stat('Recorded',time(clips.fold<int>(0,(a,c)=>a+(c['seconds'] as int)))),const SizedBox(width:LifeLogTokens.gap),this.stat('Clips',clips.length.toString())]),
       const SizedBox(height:LifeLogTokens.section),const Text('Saved recordings',style:TextStyle(fontSize:19,fontWeight:FontWeight.w600)),const SizedBox(height:LifeLogTokens.gap)]);
     if(clips.isEmpty)return this.card([const Padding(padding:EdgeInsets.all(LifeLogTokens.content),child:Text('No recordings yet. Start and stop a recording.'))]);
     final c=clips[index-1];
     return Padding(key:ValueKey(c['id']),padding:const EdgeInsets.only(bottom:LifeLogTokens.gap),child:this.card([ListTile(contentPadding:LifeLogTokens.rowPadding,leading:Icon(c['vault']==true?Icons.lock_outline:Icons.movie_outlined,color:muted),title:Text(date(c)),subtitle:Text(time(c['seconds'] as int)+' · '+((c['bytes'] as int)/1000000).toStringAsFixed(1)+' MB'),onTap:busy?null:()=>openClip(c))],pressable:!busy));
   });
}
