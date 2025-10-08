import { PlaceHolderImages } from './placeholder-images';

export type Content = {
  id: string;
  title: string;
  description: string;
  genre: 'Action' | 'Comedy' | 'Drama' | 'Sci-Fi' | 'Horror' | 'Thriller';
  releaseYear: number;
  rating: number; // Rating out of 10
  type: 'Movie' | 'TV Show';
  image: {
    id: string;
    url: string;
    hint: string;
  };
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
  {
    id: '8',
    title: 'Just Friends',
    description: 'A group of thirty-somethings navigate love, careers, and friendship in a bustling modern city.',
    genre: 'Comedy',
    releaseYear: 2022,
    rating: 8.1,
    type: 'TV Show',
    image: getImage('vivid-8'),
  },
  {
    id: '9',
    title: 'Starship Odyssey',
    description: 'Centuries in the future, humanity\'s last survivors travel the cosmos in search of a new home.',
    genre: 'Sci-Fi',
    releaseYear: 2025,
    rating: 9.4,
    type: 'Movie',
    image: getImage('vivid-9'),
  },
  {
    id: '10',
    title: 'The Midnight Fear',
    description: 'A series of terrifying events plague a small town after a mysterious object crash-lands in the nearby woods.',
    genre: 'Horror',
    releaseYear: 2023,
    rating: 8.3,
    type: 'TV Show',
    image: getImage('vivid-10'),
  },
  {
    id: '11',
    title: 'The Verdict',
    description: 'A young, idealistic lawyer takes on a powerful corporation in a high-stakes class-action lawsuit.',
    genre: 'Drama',
    releaseYear: 2022,
    rating: 8.6,
    type: 'Movie',
    image: getImage('vivid-11'),
  },
  {
    id: '12',
    title: 'Maximum Impact',
    description: 'A retired special forces operative is forced back into action when his family is kidnapped by a former rival.',
    genre: 'Action',
    releaseYear: 2021,
    rating: 6.9,
    type: 'Movie',
    image: getImage('vivid-12'),
  },
  {
    id: '13',
    title: 'Zeta Reticuli',
    description: 'First contact with an alien civilization goes horribly wrong, leading to an interstellar conflict.',
    genre: 'Sci-Fi',
    releaseYear: 2023,
    rating: 8.0,
    type: 'TV Show',
    image: getImage('vivid-13'),
  },
  {
    id: '14',
    title: 'Life in the Fast Lane',
    description: 'Two estranged friends reunite for a cross-country road trip that will change their lives forever.',
    genre: 'Comedy',
    releaseYear: 2020,
    rating: 7.0,
    type: 'Movie',
    image: getImage('vivid-14'),
  },
  {
    id: '15',
    title: 'The Woods Have Eyes',
    description: 'A group of college students on a camping trip are stalked by a legendary creature of the forest.',
    genre: 'Horror',
    releaseYear: 2022,
    rating: 7.7,
    type: 'Movie',
    image: getImage('vivid-15'),
  },
];
