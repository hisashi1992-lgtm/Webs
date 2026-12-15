import 'package:flutter_test/flutter_test.dart';
import 'package:lifelog_preview/android_main.dart';

void main() {
  test('shared layout tokens retain Android and Web dimensions', () {
    expect(LifeLogTokens.page, 18);
    expect(LifeLogTokens.content, 16);
    expect(LifeLogTokens.rowHeight, 52);
    expect(LifeLogTokens.cardRadius, 18);
    expect(LifeLogTokens.pressedRadius, 28);
    expect(LifeLogTokens.selectionRadius, 27);
    expect(LifeLogTokens.selectionInset, 4);
  });
}
