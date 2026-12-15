part of '../android_main.dart';

extension _RecorderNavigation on _RecorderPageState {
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
                                      _update(() { tab = i; clip = null; playing = false; privacy = false; });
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
}
