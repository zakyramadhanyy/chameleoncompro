'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

const DONE = 'chameleon:menu-hint-done';
const FIRST_DELAY = 2500;  // after the 3D logo intro
const LABEL_TIME = 6000;   // the label fades, the pulse stays
const SCROLL_KEYS = new Set(['ArrowDown', 'PageDown', ' ', 'End']);

export type MenuHint = 'off' | 'pulse' | 'label' | 'nudge';

/**
 * The home page does not scroll, so first-time visitors are pointed to the menu:
 * the button pulses with an "Explore the menu" label, and trying to scroll brings the label back.
 * Ends for the rest of the visit as soon as the menu is opened.
 */
export function useMenuHint(menuOpen: boolean): MenuHint {
  const pathname = usePathname();
  const [hint, setHint] = useState<MenuHint>('off');
  const [done, setDone] = useState(true);

  useEffect(() => { setDone(sessionStorage.getItem(DONE) === '1'); }, []);

  useEffect(() => {
    if (!menuOpen || done) return;
    sessionStorage.setItem(DONE, '1');
    setDone(true);
    setHint('off');
  }, [menuOpen, done]);

  useEffect(() => {
    if (done || pathname !== '/') { setHint('off'); return; }
    let labelTimer: ReturnType<typeof setTimeout>;
    const showLabel = (kind: 'label' | 'nudge') => {
      setHint(kind);
      clearTimeout(labelTimer);
      labelTimer = setTimeout(() => setHint('pulse'), LABEL_TIME);
    };
    const first = setTimeout(() => showLabel('label'), FIRST_DELAY);

    let lastNudge = 0;
    const onScrollAttempt = () => {
      // Only where home really cannot scroll (desktop); on phones it stacks and scrolls normally
      if (document.documentElement.scrollHeight > innerHeight + 1) return;
      const now = Date.now();
      if (now - lastNudge < 1200) return;
      lastNudge = now;
      setHint('off');                                  // restart the nudge animation
      requestAnimationFrame(() => showLabel('nudge'));
    };
    const onKey = (e: KeyboardEvent) => { if (SCROLL_KEYS.has(e.key)) onScrollAttempt(); };
    const listeners = new AbortController();
    const opts = { passive: true, signal: listeners.signal };
    addEventListener('wheel', onScrollAttempt, opts);
    addEventListener('touchmove', onScrollAttempt, opts);
    addEventListener('keydown', onKey, { signal: listeners.signal });
    return () => { clearTimeout(first); clearTimeout(labelTimer); listeners.abort(); };
  }, [done, pathname]);

  return hint;
}
