import { useState, useEffect, useRef } from 'react';

export interface ScrollSpyState {
  activeSection: string;
  scrollProgress: number;
}

/**
 * Tracks the currently active section ID and overall page reading progress (0..1)
 * using a single rAF-throttled scroll/resize listener so tall sections (such as
 * scrollytelling architecture chapters) always stay accurately highlighted.
 */
export function useScrollSpy(sectionIds: readonly string[]): ScrollSpyState {
  const [state, setState] = useState<ScrollSpyState>({
    activeSection: sectionIds[0] ?? 'overview',
    scrollProgress: 0,
  });

  const idsKey = sectionIds.join(',');

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const ids = idsKey.split(',').filter(Boolean);
    let rafId = 0;

    const compute = () => {
      rafId = 0;
      const scrollY = window.scrollY || window.pageYOffset || 0;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(1, Math.max(0, scrollY / docHeight)) : 0;

      // Activation line sits comfortably below the 64px navbar (~28% down the viewport)
      const activationOffset = Math.min(260, Math.max(120, window.innerHeight * 0.28));
      let current = ids[0] ?? 'overview';

      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= activationOffset) {
          current = id;
        }
      }

      // Clamp to final section when scrolled essentially to the bottom
      if (docHeight > 0 && scrollY >= docHeight - 24 && ids.length > 0) {
        current = ids[ids.length - 1];
      }

      setState((prev) => {
        const roundedProgress = Math.round(progress * 1000) / 1000;
        if (prev.activeSection === current && prev.scrollProgress === roundedProgress) {
          return prev;
        }
        return {
          activeSection: current,
          scrollProgress: roundedProgress,
        };
      });
    };

    const scheduleCompute = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(compute);
    };

    compute();
    window.addEventListener('scroll', scheduleCompute, { passive: true });
    window.addEventListener('resize', scheduleCompute, { passive: true });

    return () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleCompute);
      window.removeEventListener('resize', scheduleCompute);
    };
  }, [idsKey]);

  return state;
}

/**
 * Lightweight, reduced-motion-safe one-shot reveal hook for editorial sections.
 * Above-the-fold or near-viewport sections are immediately visible to avoid blank frames.
 */
export function useEditorialReveal() {
  const ref = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const prefersReduced =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const el = ref.current;
    if (prefersReduced || !el || typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return;
    }

    const rect = el.getBoundingClientRect();
    if (rect.top <= window.innerHeight + 40) {
      setIsVisible(true);
      return;
    }

    setIsVisible(false);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.02, rootMargin: '0px 0px 40px 0px' },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return { ref, isVisible };
}
