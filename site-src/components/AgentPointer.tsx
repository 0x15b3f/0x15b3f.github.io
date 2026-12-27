'use client';

/**
 * MagicMouse.js (dshongphuc/magic-mouse-js, MIT) drawn in the site's own
 * colors: a ring that follows the real pointer, so the page feels like it is
 * being worked on. Loaded lazily from the vendored build, skipped entirely for
 * touch devices and reduced motion.
 */
import { useEffect } from 'react';

type MagicMouse = (options: Record<string, unknown>) => void;
declare global {
  interface Window {
    magicMouse?: MagicMouse;
  }
}

const OPTIONS = {
  cursorOuter: 'circle',
  hoverEffect: 'circle-move',
  hoverItemMove: false,
  defaultCursor: true,
  outerWidth: 26,
  outerHeight: 26,
};

export default function AgentPointer() {
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const coarse = window.matchMedia('(pointer: coarse)').matches;
    if (reduce || coarse) return;

    const start = () => {
      try {
        window.magicMouse?.(OPTIONS);
      } catch {
        /* the pointer is decoration; never break the page for it */
      }
    };

    if (window.magicMouse) {
      start();
      return;
    }

    const existing = document.getElementById('magicmouse-lib') as HTMLScriptElement | null;
    if (existing) {
      existing.addEventListener('load', start);
      return () => existing.removeEventListener('load', start);
    }

    const script = document.createElement('script');
    script.id = 'magicmouse-lib';
    script.src = '/vendor/magicmouse.min.js';
    script.async = true;
    script.addEventListener('load', start);
    document.body.appendChild(script);
    return () => script.removeEventListener('load', start);
  }, []);

  return null;
}
