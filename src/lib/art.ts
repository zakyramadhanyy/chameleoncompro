const ARTS = ['art-a', 'art-b', 'art-c', 'art-d', 'art-e', 'art-f', 'art-g', 'art-h', 'art-i', 'art-j', 'art-k', 'art-l'];

/** Pick the generated artwork `n` steps after `art`, so related images differ but stay stable. */
export const artAt = (art: string, n: number) => ARTS[(ARTS.indexOf(art) + n) % ARTS.length];
