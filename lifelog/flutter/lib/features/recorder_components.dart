part of '../android_main.dart';

extension _RecorderComponents on _RecorderPageState {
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
}
