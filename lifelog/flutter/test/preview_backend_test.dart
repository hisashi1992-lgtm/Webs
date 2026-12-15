import 'package:flutter_test/flutter_test.dart';
import 'package:lifelog_preview/preview_backend.dart';

void main() {
  test('preview requires a selected demo folder', () async {
    final backend = PreviewBackend();
    expect(await backend.invoke('settings', null), {'folderReady': false});
    await expectLater(backend.invoke('start', {}), throwsStateError);
    expect(backend.active, isFalse);
  });

  test('preview clip metadata, deletion and export remain simulated', () async {
    final backend = PreviewBackend();
    await backend.invoke('folder', null);
    await backend.invoke('start', {'quality': '1080p · 30 fps', 'mic': true});
    expect(backend.active, isTrue);
    backend.add(10);
    final status = await backend.invoke('status', null) as Map;
    final clip = (status['clips'] as List).single as Map;
    expect(clip['seconds'], 10);
    expect(clip['bytes'], 12660000);
    expect(clip['codec'], 'H.264');
    expect(await backend.invoke('exportMp4', clip['id']),
        'Preview only. No MP4 file created.');
    await backend.invoke('stop', null);
    await backend.invoke('delete', clip['id']);
    expect(backend.clips, isEmpty);
    expect(backend.active, isFalse);
  });
}
