# LifeLog
Independent Flutter project; do not change sibling folders.
Figma: https://www.figma.com/design/dw1EjMSrx4V0dxN8SZTmgD/LifeLog?node-id=17-182
The Flutter source is in flutter/. Native recording, encryption, biometrics and export are explicitly simulated, and clips/settings are in memory only. No camera or microphone permission is requested in the browser.
Local preview: cd flutter && flutter pub get && flutter run -d chrome
Production web: cd flutter && flutter build web --release --base-href /Webs/lifelog/preview/
Copy build/web contents to lifelog/preview/ and publish with the existing GitHub Pages main-root configuration. Do not replace root index or other sites. The workflow provides a downloadable compiled web artifact; it does not change Pages settings or build an APK.
