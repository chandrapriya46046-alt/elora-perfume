import { useEffect } from 'react';

/**
 * Tracks scroll progress for an element and writes damped CSS custom properties
 * (`--scroll-p`, `--scroll-abs`) directly to the DOM node for 60/120fps GPU motion
 * without triggering React re-renders.
 *
 * @param {React.RefObject<HTMLElement>} ref
 * @param {'hero' | 'compact'} mode
 */
export function useScrollProgress(ref, mode = 'hero') {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      el.style.setProperty('--scroll-p', '0');
      el.style.setProperty('--scroll-abs', '0');
      return;
    }

    let current = 0;
    let target = 0;
    let rafId = null;

    const computeTarget = () => {
      const vh = window.innerHeight || 900;

      if (mode === 'hero') {
        // 0 at top of page, smoothly advances to 1 across first ~85% viewport scroll
        const maxScroll = Math.max(vh * 0.85, 420);
        target = Math.min(Math.max(window.scrollY / maxScroll, 0), 1);
      } else {
        // Signed offset relative to viewport center (-1 above, 0 centered, +1 below)
        const rect = el.getBoundingClientRect();
        const centerY = rect.top + rect.height * 0.5;
        const raw = (centerY - vh * 0.5) / Math.max(vh * 0.7, 360);
        target = Math.min(Math.max(raw, -1), 1);
      }
    };

    const tick = () => {
      const diff = target - current;
      if (Math.abs(diff) < 0.0005) {
        current = target;
        rafId = null;
      } else {
        current += diff * 0.1;
        rafId = window.requestAnimationFrame(tick);
      }

      el.style.setProperty('--scroll-p', current.toFixed(4));
      el.style.setProperty('--scroll-abs', Math.abs(current).toFixed(4));
    };

    const handleScrollOrResize = () => {
      computeTarget();
      if (rafId === null) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    // Initialize immediately without initial jump
    computeTarget();
    current = target;
    el.style.setProperty('--scroll-p', current.toFixed(4));
    el.style.setProperty('--scroll-abs', Math.abs(current).toFixed(4));

    window.addEventListener('scroll', handleScrollOrResize, { passive: true });
    window.addEventListener('resize', handleScrollOrResize, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScrollOrResize);
      window.removeEventListener('resize', handleScrollOrResize);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [ref, mode]);
}
