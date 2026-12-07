import { useLayoutEffect, useRef } from 'react';

/**
 * Shrinks an element's font size until its longest word fits its width.
 * Titles like "KEDARKANTHA" are one word, so they can't wrap; at 180 px they
 * overflow a 9:16 safe zone. Starts from the CSS size each time, measures
 * again once web fonts have loaded (Teko is much narrower than the fallback),
 * and only ever shrinks.
 */
export function useFitText<T extends HTMLElement>(deps: unknown[]) {
  const ref = useRef<T>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    let cancelled = false;
    const fit = () => {
      el.style.fontSize = '';
      const overflow = el.scrollWidth / el.clientWidth;
      if (overflow > 1.001) {
        const size = parseFloat(getComputedStyle(el).fontSize);
        el.style.fontSize = `${Math.floor(size / overflow)}px`;
      }
    };
    fit();
    document.fonts?.ready.then(() => {
      if (!cancelled) fit();
    });
    return () => {
      cancelled = true;
    };
    // The caller decides what should trigger a new measurement.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return ref;
}
