'use client';

import { useLayoutEffect } from 'react';

export type Tone = 'light' | 'dark';

/** The fixed header sits over different backgrounds, so each page sets the logo and menu button tone. */
export function setHeaderTone(brand: Tone, button: Tone) {
  document.body.dataset.themeBrand = brand;
  document.body.dataset.themeBtn = button;
}

export function PageTheme({ brand, button }: { brand: Tone; button: Tone }) {
  useLayoutEffect(() => setHeaderTone(brand, button), [brand, button]);
  return null;
}
