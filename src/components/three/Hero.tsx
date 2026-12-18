'use client';

import { useEffect, useRef } from 'react';
import { useSiteNav } from '../chrome/SiteChrome';

/** Ray-marched 3D logo. The engine and logo data load on demand, so only the home page pays for them. */
export function Hero() {
  const host = useRef<HTMLDivElement>(null);
  const { hasNavigated } = useSiteNav();

  useEffect(() => {
    let hero: { dispose(): void } | null = null;
    let cancelled = false;
    import('@/lib/hero3d/engine').then(({ createHero3D }) => {
      if (cancelled || !host.current) return;
      const instance = createHero3D(host.current);
      instance.start(hasNavigated() ? 450 : 0);
      hero = instance;
    });
    return () => { cancelled = true; hero?.dispose(); };
  }, [hasNavigated]);

  return <div className="home-media" ref={host} />;
}
