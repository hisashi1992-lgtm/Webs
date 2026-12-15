part of '../android_main.dart';

const bg=Color(0xff0d0e13), panel=Color(0xff1d1e25), muted=Color(0xffa1a1ad), blue=Color(0xff0a84ff), red=Color(0xffff453a), green=Color(0xff30d158);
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
