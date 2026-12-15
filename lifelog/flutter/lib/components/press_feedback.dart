part of '../android_main.dart';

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
