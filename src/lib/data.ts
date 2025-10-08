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


export interface ContinueWatchingItem {
  id: string;
  title: string;
  subtitle: string;
  imageUrl: string;
  imageHint: string;
  progress: number;
  timeLeft: string;
}

export const continueWatching: ContinueWatchingItem[] = [
    {
    id: 'cw-1',
    title: 'Attack on Titan',
    subtitle: 'S4, E25',
    imageUrl: 'https://picsum.photos/seed/aot/400/225',
    imageHint: 'anime titans',
    progress: 75,
    timeLeft: '10m left',
  },
  {
    id: 'cw-2',
    title: 'My Hero Academia',
    subtitle: 'S6, E12',
    imageUrl: '/my-hero-academia.jpg',
    imageHint: 'anime superhero',
    progress: 40,
    timeLeft: '25m left',
  },
  {
    id: 'cw-3',
    title: 'Chainsaw Man',
    subtitle: 'S1, E8',
    imageUrl: '/chainsaw-man.jpg',
    imageHint: 'anime devil',
    progress: 90,
    timeLeft: '3m left',
  },
    {
    id: 'cw-4',
    title: 'Spy x Family',
    subtitle: 'S2, E1',
    imageUrl: 'https://picsum.photos/seed/spy/400/225',
    imageHint: 'anime family',
    progress: 15,
    timeLeft: '35m left',
  },
   {
    id: 'cw-5',
    title: 'Cyberpunk: Edgerunners',
    subtitle: 'S1, E9',
    imageUrl: 'https://picsum.photos/seed/cyber/400/225',
    imageHint: 'cyberpunk anime',
    progress: 60,
    timeLeft: '15m left',
  },
  {
    id: 'cw-6',
    title: 'Vinland Saga',
    subtitle: 'S2, E20',
    imageUrl: 'https://picsum.photos/seed/vinland/400/225',
    imageHint: 'viking anime',
    progress: 50,
    timeLeft: '20m left',
  },
]

export interface RecentlyReadItem {
  id: string;
  title: string;
  imageUrl: string;
  imageHint: string;
  rating: number;
  views: string;
  likes: string;
}

export const recentlyRead: RecentlyReadItem[] = [
  {
    id: 'rr-1',
    title: 'Demon Slayer',
    imageUrl: 'https://picsum.photos/seed/ds-rr/400/225',
    imageHint: 'anime fight',
    rating: 4.8,
    views: '1.2M',
    likes: '800k',
  },
  {
    id: 'rr-2',
    title: 'Fire Punch',
    imageUrl: 'https://picsum.photos/seed/fp-rr/400/225',
    imageHint: 'dystopian anime',
    rating: 4.6,
    views: '950k',
    likes: '650k',
  },
  {
    id: 'rr-3',
    title: 'Pray for the Best',
    imageUrl: 'https://picsum.photos/seed/pftb-rr/400/225',
    imageHint: 'fantasy battle',
    rating: 4.9,
    views: '2.1M',
    likes: '1.5M',
  },
  {
    id: 'rr-4',
    title: 'Rolling Stone',
    imageUrl: 'https://picsum.photos/seed/rs-rr/400/225',
    imageHint: 'rock and roll anime',
    rating: 4.5,
    views: '780k',
    likes: '500k',
  },
];

export interface FeaturedMangaItem {
  id: string;
  title: string;
  description: string;
  coverImageUrl: string;
  coverImageHint: string;
  backgroundImageUrl: string;
  backgroundImageHint: string;
  downloads: string;
  views: string;
  likes: string;
  rating: number;
  reviews: string;
  categories: string[];
}

export const featuredManga: FeaturedMangaItem = {
  id: 'fm-1',
  title: 'Chainsaw Man',
  description: 'Denji has a simple dream—to live a happy and peaceful life, spending time with a girl he likes. This is a far cry from reality, however, as Denji is forced by the yakuza into killing devils in order to pay off his crushing debts.',
  coverImageUrl: '/chainsaw-man.jpg',
  coverImageHint: 'anime devil boy',
  backgroundImageUrl: 'https://picsum.photos/seed/csm-bg/1280/720',
  backgroundImageHint: 'dark anime monster',
  downloads: '1.5M',
  views: '5.2M',
  likes: '3.1M',
  rating: 4.9,
  reviews: '1.2k',
  categories: ['Action', 'Dark Fantasy', 'Supernatural'],
};
