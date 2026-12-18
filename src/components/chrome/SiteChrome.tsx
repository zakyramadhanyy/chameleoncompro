'use client';

import { usePathname, useRouter } from 'next/navigation';
import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { Cursor } from './Cursor';
import { Header } from './Header';
import { SmoothScroll, scrollToHash, scrollToTop } from './SmoothScroll';

type Phase = 'idle' | 'in' | 'cover' | 'out';

interface SiteNav {
  navigate: (href: string) => void;
  /** True once the visitor has moved between pages; the hero intro waits for the wipe then. */
  hasNavigated: () => boolean;
}

const NavContext = createContext<SiteNav | null>(null);

export function useSiteNav() {
  const nav = useContext(NavContext);
  if (!nav) throw new Error('useSiteNav must be used inside <SiteChrome>');
  return nav;
}

const WIPE_IN = 650;
const WIPE_OUT = 800;
const STUCK = 8000;

/** Header, menu, cursor, smooth scroll and the three-colour page wipe. Lives in the root layout. */
export function SiteChrome({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [phase, setPhase] = useState<Phase>('idle');
  const [menuOpen, setMenuOpen] = useState(false);
  const previousPath = useRef(pathname);
  const navigating = useRef(false);
  const navigated = useRef(false);
  /** Section to land on; location.hash is not updated yet when the new route first renders */
  const pendingHash = useRef('');

  const navigate = useCallback((href: string) => {
    if (navigating.current) return;
    const [path, hash] = href.split('#');
    if (path === pathname) {
      setMenuOpen(false);
      if (hash && scrollToHash(`#${hash}`)) window.history.replaceState(null, '', href);
      return;
    }
    navigating.current = true;
    pendingHash.current = hash ? `#${hash}` : '';
    navigated.current = true;
    router.prefetch(href);
    setPhase('in');
    setTimeout(() => {
      setMenuOpen(false);
      router.push(href, { scroll: false });
    }, WIPE_IN);
  }, [pathname, router]);

  // New route is on screen: lift the wipe. Back/forward has no "in" phase, so it starts covered.
  useLayoutEffect(() => {
    if (previousPath.current === pathname) return;
    previousPath.current = pathname;
    navigated.current = true;
    setMenuOpen(false);
    if (navigating.current) { navigating.current = false; if (!scrollToHash(pendingHash.current, true)) scrollToTop(); setPhase('out'); }
    else setPhase('cover');
  }, [pathname]);

  useEffect(() => {
    if (phase === 'idle') return;
    if (phase === 'cover') {
      let inner = 0;
      const outer = requestAnimationFrame(() => { inner = requestAnimationFrame(() => setPhase('out')); });
      return () => { cancelAnimationFrame(outer); cancelAnimationFrame(inner); };
    }
    // "in" normally ends when the route changes; the long timeout only stops a failed load from trapping the visitor
    const id = setTimeout(() => {
      if (phase === 'in') { navigating.current = false; setPhase('out'); } else setPhase('idle');
    }, phase === 'in' ? STUCK : WIPE_OUT);
    return () => clearTimeout(id);
  }, [phase]);

  const nav = useMemo<SiteNav>(() => ({ navigate, hasNavigated: () => navigated.current }), [navigate]);

  return (
    <NavContext value={nav}>
      <SmoothScroll />
      <Header open={menuOpen} setOpen={setMenuOpen} />
      <div className={`transition ${phase === 'idle' ? '' : phase}`} aria-hidden="true"><div /><div /><div /></div>
      <Cursor />
      <main>{children}</main>
    </NavContext>
  );
}
