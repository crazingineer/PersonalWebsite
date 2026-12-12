import test from 'node:test';
import assert from 'node:assert/strict';
import { findClosestChapterIndex } from './chapterScroll';

function buildChapterRects(scrollOffset: number, chapterHeight = 320, gap = 20) {
  const sectionHeaderOffset = 240;
  return [0, 1, 2, 3, 4].map((idx) => {
    const top = sectionHeaderOffset + idx * (chapterHeight + gap) - scrollOffset;
    return { top, bottom: top + chapterHeight };
  });
}

test('findClosestChapterIndex transitions monotonically downward 0 -> 1 -> 2 -> 3 -> 4', () => {
  const focusY = 400;
  let current = 0;
  const visited: number[] = [current];

  for (let scrollY = 0; scrollY <= 1400; scrollY += 15) {
    const next = findClosestChapterIndex(buildChapterRects(scrollY), focusY, current);
    assert.ok(next >= current, `Downward scroll jumped backward from ${current} to ${next} at scrollY=${scrollY}`);
    if (next !== current) {
      assert.equal(next, current + 1, `Downward scroll skipped a chapter: ${current} -> ${next}`);
      visited.push(next);
      current = next;
    }
  }

  assert.deepEqual(visited, [0, 1, 2, 3, 4]);
});

test('findClosestChapterIndex transitions monotonically upward 4 -> 3 -> 2 -> 1 -> 0 with zero glitches', () => {
  const focusY = 400;
  let current = 4;
  const visited: number[] = [current];

  // Specifically verifies scrolling upward from Chapter 3 (index 2) to Chapter 2 (index 1)
  // never transiently jumps to Chapter 1 (index 0) before settling on Chapter 2.
  for (let scrollY = 1400; scrollY >= 0; scrollY -= 15) {
    const next = findClosestChapterIndex(buildChapterRects(scrollY), focusY, current);
    assert.ok(next <= current, `Upward scroll jumped forward from ${current} to ${next} at scrollY=${scrollY}`);
    if (next !== current) {
      assert.equal(next, current - 1, `Upward scroll glitched/skipped from ${current} to ${next} at scrollY=${scrollY}`);
      visited.push(next);
      current = next;
    }
  }

  assert.deepEqual(visited, [4, 3, 2, 1, 0]);
});
