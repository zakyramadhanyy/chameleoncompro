'use client';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { useEffect } from 'react';

let lenis: Lenis | null = null;

export function scrollToTop() {
  if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
  else window.scrollTo(0, 0);
}

/** Scrolls to the element a `#hash` names. Returns false when there is none. */
export function scrollToHash(hash: string, immediate = false) {
  const target = hash.length > 1 ? document.getElementById(hash.slice(1)) : null;
  if (!target) return false;
  // Lenis and scrollIntoView both respect the target's scroll-margin-top
  if (lenis) {
    lenis.resize(); // right after a page change it still holds the previous page's height
    lenis.scrollTo(target, { immediate, force: true });
  } else target.scrollIntoView();
  return true;
}

/** Lenis driven by GSAP's ticker, so any ScrollTrigger added later stays in sync with the scroll. */
export function SmoothScroll() {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const instance = new Lenis({ autoRaf: false });
    lenis = instance;
    const tick = (time: number) => instance.raf(time * 1000);
    instance.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      instance.destroy();
      lenis = null;
    };
  }, []);
  return null;
}
