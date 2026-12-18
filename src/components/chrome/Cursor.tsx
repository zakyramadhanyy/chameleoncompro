'use client';

import { useEffect, useRef } from 'react';

export function Cursor() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !matchMedia('(hover:hover) and (pointer:fine)').matches) return;
    const listeners = new AbortController();
    const { signal } = listeners;
    let x = -50, y = -50, tx = x, ty = y, raf = 0;
    addEventListener('mousemove', e => { tx = e.clientX; ty = e.clientY; el.classList.add('show'); }, { signal });
    document.documentElement.addEventListener('mouseleave', () => el.classList.remove('show'), { signal });
    document.addEventListener('mouseover', e => {
      el.classList.toggle('big', e.target instanceof Element && !!e.target.closest('a,button,[data-cursor]'));
    }, { signal });
    const loop = () => {
      x += (tx - x) * 0.22; y += (ty - y) * 0.22;
      el.style.transform = `translate(${x}px,${y}px)`;
      raf = requestAnimationFrame(loop);
    };
    loop();
    return () => { listeners.abort(); cancelAnimationFrame(raf); };
  }, []);

  return <div className="cursor" ref={ref} aria-hidden="true" />;
}
