'use client';

import { useEffect, useRef, type ComponentProps } from 'react';

/** Page wrapper: fades in every `.fade-up` descendant when it scrolls into view. */
export function RevealScope(props: ComponentProps<'section'>) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const io = new IntersectionObserver(entries => entries.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add('on');
      io.unobserve(e.target);
    }), { threshold: 0.15 });
    root.querySelectorAll<HTMLElement>('.reveal,.fade-up').forEach((el, i) => {
      if (!el.classList.contains('fade-up')) return;
      if (!el.closest('.split-main')) el.style.transitionDelay = `${0.35 + i * 0.05}s`;
      io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return <section ref={ref} {...props} />;
}
