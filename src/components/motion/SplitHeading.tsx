'use client';

import { useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties } from 'react';

interface Props { text: string; as?: 'h1' | 'h2'; className?: string; style?: CSSProperties }

/** Heading whose characters slide up from behind a mask, line by line. Lines are re-measured on resize. */
export function SplitHeading({ text, as: Tag = 'h1', className = '', style }: Props) {
  const ref = useRef<HTMLHeadingElement>(null);
  const words = useMemo(() => text.trim().split(/\s+/), [text]);
  const [lines, setLines] = useState<number[][] | null>(null);
  const [on, setOn] = useState(false);

  // Unsplit render: group words by their vertical position
  useLayoutEffect(() => {
    if (lines || !ref.current) return;
    let cancelled = false;
    document.fonts.ready.then(() => {
      if (cancelled || !ref.current) return;
      const next: number[][] = [];
      let top: number | null = null;
      ref.current.querySelectorAll<HTMLElement>('[data-word]').forEach((word, i) => {
        if (word.offsetTop !== top) { next.push([]); top = word.offsetTop; }
        next[next.length - 1].push(i);
      });
      setLines(next);
    });
    return () => { cancelled = true; };
  }, [lines]);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    let width = innerWidth;
    const onResize = () => {
      if (innerWidth === width) return;
      width = innerWidth;
      clearTimeout(timer);
      timer = setTimeout(() => setLines(null), 150);
    };
    addEventListener('resize', onResize);
    return () => { clearTimeout(timer); removeEventListener('resize', onResize); };
  }, []);

  useEffect(() => {
    if (!lines || on || !ref.current) return;
    const io = new IntersectionObserver(entries => { if (entries.some(e => e.isIntersecting)) setOn(true); }, { threshold: 0.15 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [lines, on]);

  let char = 0;
  const renderWord = (i: number) => (
    <span key={i}>
      <span data-word style={{ display: 'inline-block' }}>
        {[...words[i]].map((c, j) => <span key={j} className="ch" style={{ transitionDelay: `${char++ * 12}ms` }}>{c}</span>)}
      </span>{' '}
    </span>
  );

  return (
    <Tag ref={ref} className={`reveal ${className} ${lines ? '' : 'measuring'} ${on ? 'on' : ''}`} style={style} aria-label={text}>
      <span aria-hidden="true">
        {lines ? lines.map((line, i) => <span key={i} className="ln">{line.map(renderWord)}</span>) : words.map((_, i) => renderWord(i))}
      </span>
    </Tag>
  );
}
