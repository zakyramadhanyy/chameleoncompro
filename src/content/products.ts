import type { OfferArtName } from '@/components/blocks/OfferArt';

export type ProductType = 'SaaS' | 'ERP' | 'POS' | 'Interactive 3D';

export interface Product {
  /** Also the anchor on /product, e.g. /product#loyalty */
  slug: string;
  name: string;
  type: ProductType;
  /** What it is, in two or three words */
  kind: string;
  headline: string;
  text: string;
  features: string[];
  /** Screenshot or photo in /public, 16:9. Without one, the illustration in `art` is shown. */
  image?: string;
  alt?: string;
  art?: { name: OfferArtName; background: string };
  links: { label: string; href: string }[];
}

const contact = { label: 'Talk to our team', href: '/contact' };

export const products: Product[] = [
  { slug: 'tiketo', name: 'Tiketo', type: 'SaaS', kind: 'Event ticketing',
    headline: 'From registration to check-in.',
    text: 'Run an event from the first sign-up to the last guest at the gate. Guests register, receive a QR e-ticket, and check in with a quick scan from a phone camera.',
    features: ['Custom registration forms', 'Signed QR e-tickets', 'Phone check-in that rejects duplicates', 'Live attendance report', 'Export to Excel', 'Lucky draw for the crowd'],
    image: '/images/portfolio/tiketo/03.webp', alt: 'Tiketo check-in on three phones: scanning, a valid ticket, and a rejected duplicate',
    links: [{ label: 'See the project', href: '/portfolio/tiketo' }, contact] },
  { slug: 'jade-invitation', name: 'Jade Invitation', type: 'SaaS', kind: 'Digital invitations',
    headline: 'Wedding invitations, made digital.',
    text: 'Couples choose a template, make it their own, and share it on WhatsApp. Guests find the details, the map, and the RSVP in one link.',
    features: ['Premium templates', 'Digital RSVP', 'Guestbook', 'Online gift', 'Google Maps', 'WhatsApp sharing'],
    image: '/images/portfolio/jade-invitation/cover.webp', alt: 'Jade Invitation website open on a laptop',
    links: [{ label: 'See the project', href: '/portfolio/jade-invitation' }, contact] },
  { slug: 'tanding', name: 'Tanding', type: 'SaaS', kind: 'Padel tournaments',
    headline: 'From first serve to final score.',
    text: 'Organisers set up brackets and schedules. Players find a tournament, register online, and follow every match as it is scored.',
    features: ['Automatic brackets', 'Event schedule', 'Team management', 'Online registration', 'Real-time notifications', 'Live scoring app'],
    image: '/images/portfolio/tanding-sport/cover.webp', alt: 'Tanding app on two phones lying on a padel court',
    links: [{ label: 'Visit tanding.co.id', href: 'https://tanding.co.id/' }, { label: 'See the project', href: '/portfolio/tanding-sport' }] },
  { slug: 'hris', name: 'HRIS', type: 'ERP', kind: 'Human resources',
    headline: 'Schedules, attendance, and leave in one place.',
    text: 'HR plans shifts, follows attendance, and approves requests from one dashboard. Employees clock in within the radius of their work location, and unusual check-ins are flagged for review.',
    features: ['Employees and departments', 'Fixed and flexible schedules', 'Location-based attendance', 'Flags possible fake GPS', 'Leave, sick, and overtime approval', 'Attendance and overtime recap'],
    image: '/images/products/hris.webp', alt: 'HRIS Chameleon dashboard with attendance totals and items that need action',
    links: [{ label: 'Open HRIS', href: 'https://hris.chameleon.co.id/' }, contact] },
  { slug: 'game', name: 'Game', type: 'Interactive 3D', kind: 'Browser game',
    headline: 'A 3D world, right in the browser.',
    text: 'Run through a city as a chameleon and explore its zones, including Jade Invitation and the Tanding Padel Arena.',
    features: ['Opens in the browser', 'Character controls', 'Two camera views', 'Minimap'],
    art: { name: 'game', background: '#10131f' },
    links: [{ label: 'Play it', href: 'https://3d-v1.chameleon.co.id/' }, contact] },
  { slug: 'loyalty', name: 'Loyalty', type: 'POS', kind: 'Points and rewards',
    headline: 'Turn first-time buyers into regulars.',
    text: 'A white-label loyalty platform for small and medium businesses. Customers collect points and redeem rewards, all under your own brand.',
    features: ['Your own brand', 'Points and rewards', 'Easy to integrate', 'Scalable', 'Secure', 'Fully customizable'],
    art: { name: 'loyalty', background: '#dcedcd' },
    links: [{ label: 'See the project', href: '/portfolio/loyalty-platform-for-modern-retail' }, contact] },
];
