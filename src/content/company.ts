export const journey: [year: string, title: string, text: string][] = [
  ['2016', 'Founded', 'Chameleon was founded as a small, passionate team with a vision to transform businesses through technology.'],
  ['2020', 'World Vision', 'We had the opportunity to collaborate with World Vision, supporting the development of a global platform.'],
  ['2021', 'Mitra Keluarga', 'Our team partnered with Mitra Keluarga delivering solutions that improved their digital ecosystem.'],
  ['2025', 'Loyalty Platform', 'Chameleon offers a white-label loyalty platform to help SMEs improve customer retention and engagement.'],
];

export const values: [title: string, text: string][] = [
  ['Innovation', 'Continuously exploring new ideas and technologies to deliver fresh, effective solutions.'],
  ['Collaboration', 'Working hand-in-hand with clients and teams to achieve shared success.'],
  ['Integrity', 'Maintaining honesty, transparency, and trust in everything we do.'],
  ['Excellence', 'Striving for the highest quality in every product, project, and interaction.'],
  ['Growth Mindset', 'Embracing change and challenges as opportunities to learn and improve.'],
  ['Customer Centric', "Keeping our clients' needs at the heart of every decision and solution."],
];

export const disciplines = ['Product Design', 'Software Engineering', 'Enterprise Solutions', 'Cloud Infrastructure', 'Digital Transformation'];

/** Set `logo` to a file in /public (e.g. '/images/partners/ocbc.svg') to show it instead of the name. */
export const partners: { name: string; logo?: string }[] = [
  'Egghead', 'Amaterasun', 'OCBC', 'Something', 'Pegadaian', 'Dewaweb', 'Alteacare', 'BNI', 'AC', 'IIPT', 'EA', 'Mitra Keluarga', 'Toffedev',
].map(name => ({ name }));
