export const journey: [year: string, title: string, text: string][] = [
  ['2016', 'Founded', 'Chameleon was founded as a small, passionate team with a vision to transform businesses through technology.'],
  ['2020', 'World Vision', 'We had the opportunity to collaborate with World Vision, supporting the development of a global platform.'],
  ['2021', 'Mitra Keluarga', 'Our team partnered with Mitra Keluarga delivering solutions that improved their digital ecosystem.'],
  ['2025', 'Loyalty Platform', 'Chameleon offers a white-label loyalty platform to help SMEs improve customer retention and engagement.'],
];

/** Photos: Unsplash License (free for commercial use). Credits are in public/images/CREDITS.md. */
export const values: [title: string, text: string, image: string][] = [
  ['Innovation', 'Continuously exploring new ideas and technologies to deliver fresh, effective solutions.', '/images/values/innovation.webp'],
  ['Collaboration', 'Working hand-in-hand with clients and teams to achieve shared success.', '/images/values/collaboration.webp'],
  ['Integrity', 'Maintaining honesty, transparency, and trust in everything we do.', '/images/values/integrity.webp'],
  ['Excellence', 'Striving for the highest quality in every product, project, and interaction.', '/images/values/excellence.webp'],
  ['Growth Mindset', 'Embracing change and challenges as opportunities to learn and improve.', '/images/values/growth-mindset.webp'],
  ['Customer Centric', "Keeping our clients' needs at the heart of every decision and solution.", '/images/values/customer-centric.webp'],
];

/** "Software House" on the About page */
export const services: { title: string; text: string; scope: string[]; href: string }[] = [
  { title: 'Custom Loyalty Platform', text: 'A loyalty program under your own brand, easy to integrate with the systems you already use.',
    scope: ['White-Label', 'Points', 'Rewards'], href: '/product#loyalty' },
  { title: 'Product Development', text: 'Web and mobile apps, taken from strategy and design through to engineering.',
    scope: ['Product Design', 'Software Engineering'], href: '/expertise/product-development' },
  { title: 'AI Integration', text: 'Chatbots, automated reports, and smart search built into your existing business systems.',
    scope: ['AI Chatbot', 'Data Analysis', 'Workflow Automation'], href: '/ai-integration' },
  { title: 'Enterprise Solutions', text: 'Systems for larger teams, such as our visitor management platform for enterprise offices.',
    scope: ['Cloud Infrastructure', 'Digital Transformation'], href: '/portfolio/visitor-management-system' },
  { title: 'Website and Apps Maintenance', text: 'We keep your website and apps fast, secure, and supported after launch.',
    scope: ['Performance', 'Security', 'Ongoing Support'], href: '/expertise/website-and-apps-maintenance' },
];

/** Logos are light versions for dark backgrounds. Without a `logo`, the name is shown instead. */
export const partners: { name: string; logo?: string }[] = [
  { name: 'Egghead Branding Agency', logo: '/images/partners/egghead.png' },
  { name: 'Amaterasun', logo: '/images/partners/amaterasun.png' },
  { name: 'Mitra Keluarga', logo: '/images/partners/mitra-keluarga.png' },
  { name: 'Toffeedev', logo: '/images/partners/toffeedev.png' },
  { name: 'OCBC NISP', logo: '/images/partners/ocbc-nisp.png' },
  { name: 'Beautyhaul', logo: '/images/partners/beautyhaul.png' },
  { name: 'Clarkia Floristry', logo: '/images/partners/clarkia.png' },
  { name: 'Digitalhub BSD City', logo: '/images/partners/digitalhub.png' },
  { name: 'Kementerian PANRB', logo: '/images/partners/panrb.png' },
  { name: 'Unika Atma Jaya', logo: '/images/partners/atma-jaya.png' },
  { name: 'Lunarsol Furniture', logo: '/images/partners/lunarsol.png' },
];
