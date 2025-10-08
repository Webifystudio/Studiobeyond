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
    imageUrl: 'https://picsum.photos/seed/romance/200/300',
    imageHint: 'love couple',
  },
  {
    id: 'action',
    name: 'Action',
    imageUrl: 'https://picsum.photos/seed/action/200/300',
    imageHint: 'explosion fight',
  },
  {
    id: 'fantasy',
    name: 'Fantasy',
    imageUrl: 'https://picsum.photos/seed/fantasy/200/300',
    imageHint: 'dragon magic',
  },
  {
    id: 'comedy',
    name: 'Comedy',
    imageUrl: 'https://picsum.photos/seed/comedy/200/300',
    imageHint: 'funny laugh',
  },
  {
    id: 'drama',
    name: 'Drama',
    imageUrl: 'https://picsum.photos/seed/drama/200/300',
    imageHint: 'sad cry',
  },
  {
    id: 'sci-fi',
    name: 'Sci-Fi',
    imageUrl: 'https://picsum.photos/seed/scifi/200/300',
    imageHint: 'space robot',
  },
  {
    id: 'slice-of-life',
    name: 'Slice of Life',
    imageUrl: 'https://picsum.photos/seed/sliceoflife/200/300',
    imageHint: 'daily life',
  },
  {
    id: 'adventure',
    name: 'Adventure',
    imageUrl: 'https://picsum.photos/seed/adventure/200/300',
    imageHint: 'journey map',
  },
];
