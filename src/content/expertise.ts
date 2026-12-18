import type { Expertise } from './types';

export const expertise: Expertise[] = [
  { slug: 'custom-loyalty-platform', title: 'Custom Loyalty Platform', tagline: 'Scalable • Secure • Fully Customizable', art: 'art-c',
    overview: "Build your own customer loyalty program with a flexible, fully brandable solution that's easy to integrate.",
    features: ['Scalable', 'Secure', 'Fully Customizable'] },
  { slug: 'product-development', title: 'Product Development', tagline: 'Strategy • Design • Engineering', art: 'art-h',
    overview: 'Create engaging, interactive apps tailored to boost audience reach and maximize engagement.',
    features: ['Strategy', 'Design', 'Engineering'] },
  { slug: 'website-and-apps-maintenance', title: 'Website and Apps Maintenance', tagline: 'Performance • Security • Ongoing Support', art: 'art-f',
    overview: 'Showcase your business with a professional, modern company profile across web and digital media.',
    features: ['Performance', 'Security', 'Ongoing Support'] },
];

export const expertiseHeading = 'Advanced and Highly Reliable Performance';

/** "The Expertise Behind Our IT Solutions" */
export const strengths: [title: string, text: string][] = [
  ['End To End Support & Transparency', 'Clear guidance at every step to build trust and enable smooth, transparent collaboration.'],
  ['Tailored Solutions For Your Business', 'Every recommendation and product we deliver is designed to fit your goals, not a one-size-fits-all approach.'],
  ['Always Delivered On Time', 'We respect your time through clear planning, disciplined execution, and consistent delivery.'],
  ['Focus On Performance & Grow', 'Our solutions are built to scale and deliver real results for your long-term success.'],
];
