export interface Content {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  logoUrl: string;
  imageHint: string;
}

export const featuredContent: Content[] = [
  {
    id: 'ds-01',
    title: 'Demon Slayer: Kimetsu no Yaiba',
    description: 'A youth begins a quest to fight demons and save his sister after she is turned into a demon.',
    imageUrl: 'https://picsum.photos/seed/demonslayer/1200/675',
    logoUrl: 'https://picsum.photos/seed/dslogo/80/80',
    imageHint: 'anime battle intense',
  },
];

export const sideContent: Content[] = [
  {
    id: 'op-01',
    title: 'One Piece',
    description: 'Follow the adventures of Monkey D. Luffy and his pirate crew.',
    imageUrl: 'https://picsum.photos/seed/onepiece/200/200',
    logoUrl: '',
    imageHint: 'anime pirate crew',
  },
  {
    id: 'mha-01',
    title: 'My Hero Academia',
    description: 'In a world where superpowers are common, a boy without them is determined to become a hero.',
    imageUrl: 'https://picsum.photos/seed/mha/200/200',
    logoUrl: '',
    imageHint: 'anime superheroes',
  },
];
