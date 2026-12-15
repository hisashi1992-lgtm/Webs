# LifeLog

LifeLog is an independent Flutter project in `Webs/lifelog`. Do not modify sibling sites.

- **Canonical source:** [lifelog-android branch](https://github.com/hisashi1992-lgtm/Webs/tree/lifelog-android/lifelog/flutter)
- **Published Web preview:** [open latest](https://hisashi1992-lgtm.github.io/Webs/lifelog/latest.html)
- **Figma:** [LifeLog](https://www.figma.com/design/dw1EjMSrx4V0dxN8SZTmgD/LifeLog)
- **Native build:** manual Codemagic workflow on `lifelog-android`. See [native notes](flutter/NATIVE-ANDROID.md).

Android uses the native Camera2/MediaRecorder service and shared-folder storage. Web uses an in-memory simulation, never requesting camera, microphone or files. Both use the same Flutter views and layout tokens.

## Source map

| Path (under flutter/) | Responsibility |
| --- | --- |
| lib/main.dart, lib/android_main.dart | Entry points and shared library parts |
| lib/core/ | Theme, design tokens |
| lib/components/ | Press feedback and navigation |
| lib/features/ | Screen views, recorder lifecycle/state, playback controls |
| lib/services/ | Native/Web method dispatch |
| lib/preview_backend.dart | In-memory preview and playback simulation |
| native/ | Kotlin Android bridge, capture service, storage and recording policy |
| test/ | Shared design token and preview behavior regression tests |

## Development

```sh
cd lifelog/flutter
flutter pub get
flutter analyze --no-fatal-infos --no-fatal-warnings
flutter test
flutter run -d chrome
```

Web workflow builds the canonical branch and publishes only `lifelog/preview/` on main. Main's historical Flutter source is not the canonical native or web build input. The web build does not build an APK. Do not uninstall an existing Android app to resolve signing conflicts without backing up private recordings.

The modularization is deliberately behavior-preserving: state and screen extensions share one Dart library via `part` files. Native package names, method-channel contracts, preferences, file naming, permissions, capture settings and retention policy are unchanged.
