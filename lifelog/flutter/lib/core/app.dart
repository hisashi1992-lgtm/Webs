part of '../android_main.dart';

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
