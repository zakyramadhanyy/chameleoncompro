'use client';

import { Canvas } from '@react-three/fiber';
import { useEffect, useRef, useState, type ReactNode } from 'react';

/**
 * Base for future Three.js scenes: put React Three Fiber meshes inside it.
 * Rendering pauses off screen, pixel ratio is capped, and reduced-motion visitors get still frames.
 * Import it with `next/dynamic` and `ssr: false` so Three.js only loads on pages that use it.
 */
export function SceneCanvas({ children, className }: { children: ReactNode; className?: string }) {
  const host = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [still, setStill] = useState(false);

  useEffect(() => {
    if (!host.current) return;
    setStill(matchMedia('(prefers-reduced-motion: reduce)').matches);
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { rootMargin: '100px' });
    io.observe(host.current);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={host} className={className} style={{ position: 'relative', width: '100%', height: '100%' }}>
      <Canvas dpr={[1, 1.5]} frameloop={!visible ? 'never' : still ? 'demand' : 'always'}>{children}</Canvas>
    </div>
  );
}
