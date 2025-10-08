import { PlaceHolderImages } from './placeholder-images';

export type Content = {
  id: string;
  title: string;
  description: string;
  genre: 'Action' | 'Comedy' | 'Drama' | 'Sci-Fi' | 'Horror' | 'Thriller' | 'Fantasy' | 'Romance' | 'Slice of Life' | 'Adventure';
  releaseYear: number;
  rating: number; // Rating out of 10
  type: 'Movie' | 'TV Show';
  image: {
    id: string;
    url: string;
    hint: string;
  };
  views?: number;
  episodes?: number;
};

const getImage = (id: string) => {
    const image = PlaceHolderImages.find(img => img.id === id);
    if (!image) {
        // Fallback or error
        return { id: 'fallback', url: 'https://picsum.photos/seed/error/400/600', hint: 'fallback image' };
    }
    return { id: image.id, url: image.imageUrl, hint: image.imageHint };
}

export const contentData: Content[] = [
  {
    id: 'ds-1',
    title: 'Demon Slayer',
    description: 'A young man becomes a demon slayer after his family is slaughtered and his younger sister is turned into a demon.',
    genre: 'Action',
    releaseYear: 2019,
    rating: 9.5,
    type: 'TV Show',
    image: getImage('vivid-ds'),
    views: 1234567,
    episodes: 26,
  },
  {
    id: 'op-1',
    title: 'One Piece',
    description: 'Follows the adventures of Monkey D. Luffy and his pirate crew in order to find the greatest treasure ever left by the legendary Pirate, Gold Roger.',
    genre: 'Adventure',
    releaseYear: 1999,
    rating: 9.2,
    type: 'TV Show',
    image: getImage('vivid-op'),
    views: 2345678,
    episodes: 1000,
  },
  {
    id: 'mha-1',
    title: 'My Hero Academia',
    description: 'A superhero-loving boy without any powers is determined to enroll in a prestigious hero academy and learn what it really means to be a hero.',
    genre: 'Action',
    releaseYear: 2016,
    rating: 8.8,
    type: 'TV Show',
    image: getImage('vivid-mha'),
    views: 987654,
    episodes: 113,
  },
  {
    id: 'ditf-1',
    title: 'Darling in the Franxx',
    description: 'In a dystopian future, humanity is under constant threat from giant creatures known as klaxosaurs. A group of children are tasked to pilot giant mechas called Franxx to combat them.',
    genre: 'Sci-Fi',
    releaseYear: 2018,
    rating: 7.9,
    type: 'TV Show',
    image: getImage('vivid-ditf'),
    views: 765432,
    episodes: 24,
  },
  {
    id: 'csm-1',
    title: 'Chainsaw Man',
    description: 'Following a betrayal, a young man left for dead is reborn as a powerful devil-human hybrid after merging with his pet devil and is soon enlisted into an organization dedicated to hunting devils.',
    genre: 'Action',
    releaseYear: 2022,
    rating: 9.1,
    type: 'TV Show',
    image: getImage('vivid-csm'),
    views: 1500000,
    episodes: 12,
  },
  {
    id: '1',
    title: 'Cybernetic City',
    description: 'In a neon-drenched future, a detective hunts a rogue AI that has stolen a dangerous weapon.',
    genre: 'Sci-Fi',
    releaseYear: 2024,
    rating: 8.5,
    type: 'Movie',
    image: getImage('vivid-1'),
  },
  {
    id: '2',
    title: 'The Last Laugh',
    description: 'A struggling stand-up comedian makes a deal with a mysterious stranger to become famous, but success comes at a high price.',
    genre: 'Comedy',
    releaseYear: 2023,
    rating: 7.8,
    type: 'TV Show',
    image: getImage('vivid-2'),
  },
  {
    id: '3',
    title: 'Shadows of the Past',
    description: 'A private investigator uncovers a web of conspiracy and deceit while investigating a simple missing person case.',
    genre: 'Thriller',
    releaseYear: 2022,
    rating: 9.1,
    type: 'Movie',
    image: getImage('vivid-3'),
  },
  {
    id: '4',
    title: 'Galaxy Wanderers',
    description: 'The crew of a deep-space exploration vessel discovers a new form of life that threatens their very existence.',
    genre: 'Sci-Fi',
    releaseYear: 2024,
    rating: 8.9,
    type: 'TV Show',
    image: getImage('vivid-4'),
  },
  {
    id: '5',
    title: 'The Silent Manor',
    description: 'A family moves into a new house, only to find it is haunted by a malevolent spirit that wants them out.',
    genre: 'Horror',
    releaseYear: 2021,
    rating: 7.2,
    type: 'Movie',
    image: getImage('vivid-5'),
  },
  {
    id: '6',
    title: 'The Crown of Thorns',
    description: 'A historical drama detailing the political intrigue and power struggles within a medieval royal court.',
    genre: 'Drama',
    releaseYear: 2020,
    rating: 8.8,
    type: 'TV Show',
    image: getImage('vivid-6'),
  },
  {
    id: '7',
    title: 'Agent X: Overdrive',
    description: 'A top-secret agent must stop a global terrorist organization from launching a devastating cyberattack.',
    genre: 'Action',
    releaseYear: 2023,
    rating: 7.5,
    type: 'Movie',
    image: getImage('vivid-7'),
  },
];
