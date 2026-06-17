import { useEffect } from 'react';

/**
 * Observes all elements with [data-a] attribute within the document
 * and marks them visible via a `data-vis="true"` attribute when they
 * enter the viewport — mirrors the original site's scroll-reveal effect.
 *
 * IMPORTANT: this uses a plain attribute (data-vis), not classList,
 * because React fully owns the `className` string for any element it
 * renders. If we toggled a "vis" class directly via classList, the next
 * time React re-renders that element for an unrelated reason (e.g. an
 * accordion open/close toggling a different class), React reconciles
 * className back to whatever the JSX says — silently wiping the class
 * we added outside of React and leaving the element stuck at
 * opacity: 0 forever. A data-* attribute that JSX never references is
 * untouched by React's reconciliation, so it survives any re-render.
 */
export default function useScrollReveal(deps = []) {
  useEffect(() => {
    const els = document.querySelectorAll('[data-a]:not([data-vis="true"])');

    const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.setAttribute('data-vis', 'true');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1, rootMargin: '0px 0px -48px 0px' }
    );

    els.forEach((el) => {
      const rect = el.getBoundingClientRect();
      const alreadyVisible = rect.top < window.innerHeight && rect.bottom > 0;

      if (alreadyVisible) {
        // Reveal on next frame so the opacity/transform transition still runs,
        // instead of leaving it permanently invisible.
        requestAnimationFrame(() => el.setAttribute('data-vis', 'true'));
      } else {
        observer.observe(el);
      }
    });

    // Safety net: force-reveal anything still hidden after a short delay,
    // in case an element never intersects (e.g. it's taller than the
    // viewport, or layout shifted after observation started).
    const fallback = setTimeout(() => {
      document.querySelectorAll('[data-a]:not([data-vis="true"])').forEach((el) => {
        el.setAttribute('data-vis', 'true');
      });
    }, 1500);

    return () => {
      observer.disconnect();
      clearTimeout(fallback);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}