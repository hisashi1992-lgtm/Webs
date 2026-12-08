# LifeLog native Android build

The public web preview on main is intentionally unchanged. This branch builds lib/android_main.dart, not the web preview. Run the **LifeLog Android APK** manual workflow in Codemagic using branch **lifelog-android**. The generated Android runner uses the original Figma icon.

Implemented source: user-initiated Camera2/MediaRecorder capture, optional microphone, foreground recording notification with Stop action, screen-lock continuation when enabled, clip rotation (brief gap while camera is reopened), private files with AES-GCM encryption after clip completion, actual timeline metadata and file sizes, MP4 playback/export, MediaStore or custom SAF export folder, limits and loop deletion of internal copies, settings persistence, Android device credential lock, password-encrypted backup and restore. Android 10+ required. Gallery storage keeps a local original and a separate gallery/export copy. Device lock uses system device credentials, not a separately implemented fingerprint-only prompt.

**Verification status:** source implementation only until compiled and installed on an Android device. No cloud build was triggered by this commit. Test hardware-specific camera resolution/codec and screen-off recording on the target device. Android restrictions and manufacturer power policies may stop recording. Active clip and playback/export/backup staging files are temporarily plaintext inside app-private storage; completed vault clips are encrypted with an Android Keystore key. Force-stop or process death can interrupt a clip. Do not treat the app as a guaranteed uninterrupted security recorder.

Acceptance checks:
1. Grant camera/notification and optionally audio permissions. Denial must show an error and not record.
2. Record a real 10-second video; stop and verify it appears in timeline and plays actual footage/audio (if enabled).
3. Enable screen-off mode, start in foreground, lock for 30 seconds, unlock and verify duration/footage. With screen-off disabled, locking must stop.
4. Test rear/front, supported quality and codec, clip rotation and loop limit; unsupported settings must fail clearly.
5. Confirm private footage is not in gallery until exported; export and custom folder save a real playable MP4.
6. Restart app and verify timeline/settings persist; delete a clip and verify it disappears. Test gallery mode.
7. Enable device lock; background and reopen app. Verify auth. Create and restore encrypted backup with correct and wrong passwords.
8. Confirm notification Stop action works and camera/mic are released.
