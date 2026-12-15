part of '../android_main.dart';

const channel=MethodChannel('lifelog/native');

extension _RecorderBridge on _RecorderPageState {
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
}
