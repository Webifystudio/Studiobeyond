export interface Content {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  imageHint: string;
}

export const featuredContent: Content[] = [
  {
    id: 'ds-01',
    title: 'Demon Slayer: Kimetsu no Yaiba',
    description: 'A youth begins a quest to fight demons and save his sister after she is turned into a demon.',
    imageUrl: 'https://i.ibb.co/7JGwBCPx/images.jpg',
    imageHint: 'anime battle intense',
  },
];

export interface Category {
  id: string;
  name: string;
  imageUrl: string;
  imageHint: string;
}

export const categories: Category[] = [
  {
    id: 'romance',
    name: 'Romance',
    imageUrl: 'https://i.ibb.co/L821w8q/romance.png',
    imageHint: 'abstract icon',
  },
  {
    id: 'action',
    name: 'Action',
    imageUrl: 'https://i.ibb.co/P9tS14s/action.png',
    imageHint: 'abstract icon',
  },
  {
    id: 'fantasy',
    name: 'Fantasy',
    imageUrl: 'https://i.ibb.co/G0S1gM9/fantasy.png',
    imageHint: 'abstract icon',
  },
  {
    id: 'comedy',
    name: 'Comedy',
    imageUrl: 'https://i.ibb.co/zVv1sT1/comedy.png',
    imageHint: 'abstract icon',
  },
  {
    id: 'drama',
    name: 'Drama',
    imageUrl: 'https://i.ibb.co/yQ0TzT7/drama.png',
    imageHint: 'abstract icon',
  },
  {
    id: 'sci-fi',
    name: 'Sci-Fi',
    imageUrl: 'https://i.ibb.co/2ZtS5Sj/sci-fi.png',
    imageHint: 'abstract icon',
  },
  {
    id: 'slice-of-life',
    name: 'Slice of Life',
    imageUrl: 'https://i.ibb.co/rpxmJ0J/slice-of-life.png',
    imageHint: 'abstract icon',
  },
  {
    id: 'adventure',
    name: 'Adventure',
    imageUrl: 'https://i.ibb.co/W2zKhT7/adventure.png',
    imageHint: 'abstract icon',
  },
];

export interface NewRelease {
  id: string;
  rank: number;
  title: string;
  subtitle: string;
  imageUrl: string;
  imageHint: string;
}

export const newReleases: NewRelease[] = [
  {
    id: 'nr-1',
    rank: 1,
    title: 'Hell\'s Paradise',
    subtitle: '2023',
    imageUrl: 'https://picsum.photos/seed/hp/400/225',
    imageHint: 'anime ninja',
  },
  {
    id: 'nr-2',
    rank: 2,
    title: 'One Piece',
    subtitle: '1999',
    imageUrl: '/one-piece.jpg',
    imageHint: 'pirate crew',
  },
  {
    id: 'nr-3',
    rank: 3,
    title: 'Jujutsu Kaisen',
    subtitle: '2020',
    imageUrl: 'https://picsum.photos/seed/jjk/400/225',
    imageHint: 'anime sorcerer',
  },
  {
    id: 'nr-4',
    rank: 4,
    title: 'Darling in the Franxx',
    subtitle: '2018',
    imageUrl: '/darling-in-the-franxx.jpg',
    imageHint: 'anime couple',
  },
];
