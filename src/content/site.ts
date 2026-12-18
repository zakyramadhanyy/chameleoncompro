export const SITE_NAME = 'Chameleon';
// On Vercel, falls back to the production domain so canonical links never point at localhost. Server only.
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL
  ?? (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : 'http://localhost:3000');
export const SITE_TITLE = 'Chameleon | Your Trusted Global IT Partner & Software House';
export const SITE_DESCRIPTION =
  'Scale your operations with Chameleon. Expert custom web and mobile application development designed to transform your business. Get a free consultation.';
export const TAGLINE = 'A creative digital studio building thoughtful products and experiences.';

export const MAIL = 'chameleonimpact@gmail.com';
export const WEBSITE = 'https://www.chameleon.co.id';
export const ADDRESS = 'Jl. TB. Simatupang No.5, RT.5/RW.7, Ragunan, Ps. Minggu, Kota Jakarta Selatan, Daerah Khusus Ibukota Jakarta 12550';

export const social = {
  LinkedIn: 'https://linkedin.com/company/chameleon',
  Instagram: 'https://instagram.com/chameleon',
  X: 'https://x.com/chameleon',
};

/** Closing call to action used across the site */
export const cta = {
  eyebrow: 'Software House',
  heading: 'Build the Right Solution From the Start',
  text: 'Discuss your goals, explore the right approach, and get practical solutions tailored to your business needs. We help you see the bigger picture, avoid costly mistakes, and move forward with clarity and confidence.',
  action: 'Start a Conversation',
};

/** The 3D Experience menu item opens this separate site */
export const EXPERIENCE_3D_URL = 'https://3d-v1.chameleon.co.id/';
