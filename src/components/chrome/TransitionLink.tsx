'use client';

import Link from 'next/link';
import type { ComponentProps } from 'react';
import { useSiteNav } from './SiteChrome';

/** Internal link that plays the page wipe. Modified clicks (new tab etc.) keep their browser behaviour. */
export function TransitionLink({ href, onClick, ...rest }: Omit<ComponentProps<typeof Link>, 'href'> & { href: string }) {
  const { navigate } = useSiteNav();
  return (
    <Link
      href={href}
      onClick={e => {
        onClick?.(e);
        if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        navigate(href);
      }}
      {...rest}
    />
  );
}
