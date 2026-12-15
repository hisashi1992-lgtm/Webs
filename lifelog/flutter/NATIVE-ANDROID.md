# LifeLog Android: folder storage replacement

Same Android application ID and lifelog-android branch. Codemagic workflow unchanged and manual. No cloud build or physical device test has been performed for this change.

New recordings are finalized as ordinary MP4 files in a user-authorized local shared directory: Internal storage/LifeLog or Internal storage/Documents/LifeLog. The app verifies or creates the exact .nomedia marker before recording and before writing each file. The marker excludes the folder from Android's normal media scanning; it is not encryption, and Samsung Gallery behavior must be confirmed on the target phone. No automatic MediaStore gallery publishing remains. The user must select/create the folder via Android's directory picker once, then reauthorize the same folder after reinstall. Finalized MP4s in the shared folder are independent of the app's private files. Do not delete the folder or enable loop recording if all footage must be retained.

Legacy encrypted clips and private MP4s remain readable; no automatic migration or deletion of these clips. Save to folder creates an additional MP4 copy and leaves the original intact. The device credential lock protects the app UI only, not shared files. Exported public gallery copies from older versions are not altered. Folder selection is restricted to the local primary volume's LifeLog directory, not arbitrary storage providers.

The recorder still captures into an app-private temporary MP4 and copies it to the selected folder on finalization. If the write fails, the app retains a recoverable internal MP4 (subject to available storage) and reports the failure. Shared file metadata is reconstructed from filenames; renamed files are not automatically indexed. Incomplete .partial files are not indexed. The new direct URI playback path avoids full-file decryption of new clips. The V1.0.2 recorder still reopens the camera between segments, but MP4 finalization now runs on a separate serial worker so the camera can restart without waiting for the full copy. The foreground service stays active until pending saves complete. If storage cannot keep up, recording stops with an error rather than building an unbounded queue. Codemagic now compiles in release mode.

Test on device after a successful compilation: authorize folder; verify exact .nomedia marker; record short clip; play in LifeLog and My Files; verify clip absent in Samsung Gallery; lock screen and record; force-close and reopen; test old clip playback and Save to folder; revoke storage permission and verify safe failure; reauthorize folder; test loop deletion, encrypted backup and restore. Back up old clips before attempting any update if Android signing credentials differ. Never uninstall simply to work around signature mismatch.

## V1.0.2 performance changes

- Flutter uses a lightweight recording-status channel and a separate storage snapshot on revision change, resume, navigation to timeline/settings, and at most about every 15 seconds during ordinary foreground polling. The timer updates its own ValueNotifier; background UI polling pauses.
- The timeline builds rows lazily. Playback controls listen to the player independently; dragging the slider seeks once on release. Glass navigation retains the gradient and moving selection but removes live backdrop blur.
- Legacy metadata is cached and invalidated after changes; shared directory cache invalidates on save/delete/folder selection. Status calculates totals from the same snapshot rather than rescanning the list.
- Manual release APK workflow retains the package identity. The generated runner normally uses a debug signing key for release unless release signing is configured. A previous cloud build may have been signed with a different key. Do not uninstall an existing installation to resolve signature mismatch without backing up legacy private clips. This change does not establish persistent signing credentials.

Validation: source-level review and delimiter checks only; no Flutter/Android SDK or target-device profiling was available. Compile and test actual MP4 recording, folder selection, Gallery exclusion, playback and seek, lock-screen capture, clip boundaries, storage-full behavior, notification Stop, and upgrade/data retention before considering the release verified. No continuous gapless recording guarantee or measured FPS/battery improvement is claimed.


## Recording quality and space policy

New Android recordings support 720p/15 fps and 1080p/30 fps only. Old 4K settings migrate to 1080p; existing 4K clips remain readable. There is no fixed library-size quota. At segment start, preserve 1 GB of device free space plus twice the estimated next segment size for capture and finalization. Loop mode may remove oldest managed shared-folder clips to meet this requirement; otherwise stop safely. Low free space during capture stops recording. The reserve is a best-effort safeguard, not a guarantee against concurrent device writes. Verify on hardware.

New recordings use H.264 with automatic five-minute segments. The settings selectors are removed; old recording preferences are normalized on load and recording start. Existing H.265 and 4K clip metadata, playback, export and restore paths are unchanged. Segment boundaries are not guaranteed gapless.
