import 'dart:async';
import 'dart:io';
import 'package:flutter/material.dart';
import 'package:flutter/foundation.dart' show kIsWeb;
import 'preview_backend.dart';
import 'package:flutter/cupertino.dart' show CupertinoIcons;
import 'package:flutter/services.dart';
import 'package:video_player/video_player.dart';

part 'core/design_tokens.dart';
part 'components/press_feedback.dart';
part 'core/app.dart';
part 'services/recorder_bridge.dart';
part 'features/recorder_components.dart';
part 'features/recording_view.dart';
part 'features/timeline_view.dart';
part 'features/playback_view.dart';
part 'features/settings_view.dart';
part 'components/navigation.dart';
part 'features/recorder_page.dart';
part 'features/playback_controls.dart';

void main() => runApp(const LifeLog());
