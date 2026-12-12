export interface ChapterRect {
  top: number;
  bottom: number;
}

/**
 * Deterministically picks the chapter closest to the viewport's reading focus line
 * by evaluating ALL chapter rects simultaneously on every scroll frame.
 *
 * Unlike partial IntersectionObserver delta batches, evaluating the full ordered list
 * guarantees monotonic transitions in both downward and upward scroll directions
 * (e.g. scrolling 3 -> 2 can never transiently flash 1 before settling on 2).
 */
export function findClosestChapterIndex(
  rects: readonly ChapterRect[],
  focusY: number,
  currentIndex: number,
  hysteresisPx = 12,
): number {
  if (rects.length === 0) return 0;

  let bestIndex = 0;
  let bestDistance = Number.POSITIVE_INFINITY;

  for (let i = 0; i < rects.length; i += 1) {
    const rect = rects[i];
    const center = (rect.top + rect.bottom) / 2;
    const distance = Math.abs(center - focusY);
    if (distance < bestDistance) {
      bestDistance = distance;
      bestIndex = i;
    }
  }

  // Apply gentle hysteresis to prevent single-pixel jitter right on a chapter midpoint
  if (
    currentIndex >= 0 &&
    currentIndex < rects.length &&
    bestIndex !== currentIndex
  ) {
    const currentRect = rects[currentIndex];
    const currentCenter = (currentRect.top + currentRect.bottom) / 2;
    const currentDistance = Math.abs(currentCenter - focusY);
    if (currentDistance - bestDistance < hysteresisPx) {
      return currentIndex;
    }
  }

  return bestIndex;
}
