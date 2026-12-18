import type { OfferArtName } from '@/components/blocks/OfferArt';
import { projects } from './projects';

/** Home page copy. The loyalty platform leads; the other services support it. */
export const home = {
  eyebrow: 'White-Label Loyalty Platform',
  heading: 'Turn First-Time Buyers Into Regulars.',
  text: 'Launch a loyalty program under your own brand. Customers collect points, redeem rewards, and have a reason to come back. We build it around your business and connect it to the systems you already use.',
  primary: { label: 'See the Loyalty Platform', href: '/product#loyalty' },
  secondary: { label: 'Talk to our team', href: '/contact' },
};

/** `art` is the illustration shown on hover; set `image` (a file in /public, 13:9) to use a photo instead. */
export const offers: { title: string; text: string; href: string; art: OfferArtName; image?: string }[] = [
  { title: 'Loyalty Platform', text: 'Points and rewards, under your brand.', href: '/product#loyalty', art: 'loyalty' },
  { title: 'AI Integration', text: 'Answer customers 24 hours a day, on WhatsApp, web, or app.', href: '/ai-integration', art: 'ai' },
  { title: 'Web & App Development', text: 'From strategy and design to engineering.', href: '/expertise/product-development', art: 'web' },
];

export const proof = { label: 'Built for retail', project: projects.find(p => p.slug === 'loyalty-platform-for-modern-retail')! };
