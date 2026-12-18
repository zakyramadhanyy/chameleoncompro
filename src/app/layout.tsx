import type { Metadata } from 'next';
import { DM_Sans, Instrument_Serif } from 'next/font/google';
import type { ReactNode } from 'react';
import { SiteChrome } from '@/components/chrome/SiteChrome';
import { SITE_DESCRIPTION, SITE_NAME, SITE_TITLE, SITE_URL } from '@/content/site';
import '@/styles/globals.css';

const serif = Instrument_Serif({ subsets: ['latin'], weight: '400', variable: '--font-serif' });
const sans = DM_Sans({ subsets: ['latin'], axes: ['opsz'], variable: '--font-sans' });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: SITE_TITLE, template: `%s | ${SITE_NAME}` },
  description: SITE_DESCRIPTION,
  openGraph: { type: 'website', siteName: SITE_NAME, title: SITE_TITLE, description: SITE_DESCRIPTION },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body data-theme-brand="light" data-theme-btn="dark" suppressHydrationWarning>
        <noscript><style>{'.fade-up{opacity:1!important;transform:none!important}.reveal.measuring{visibility:visible!important}.reveal .ch{transform:none!important}'}</style></noscript>
        <SiteChrome>{children}</SiteChrome>
      </body>
    </html>
  );
}
