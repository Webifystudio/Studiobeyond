import { MetadataRoute } from 'next';
import { getMangas } from '@/lib/firebase/mangas';
import { getCategories } from '@/lib/firebase/categories';
import { getChaptersForManga } from '@/lib/firebase/chapters';

const BASE_URL = 'https://your-domain.com'; // Replace with your actual domain

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticPages = [
    '/dashboard',
    '/how-it-works',
    '/our-mission',
    '/contact-us',
    '/privacy-policy',
    '/ecosia',
    '/login',
    '/register',
  ].map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));

  const mangas = await getMangas();
  const mangaPages = mangas.map((manga) => ({
    url: `${BASE_URL}/manga/${manga.id}`,
    lastModified: manga.createdAt?.toDate() || new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.9,
  }));

  const categories = await getCategories();
  const categoryPages = categories.map((category) => ({
    url: `${BASE_URL}/category/${category.id}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }));

  const chapterPages: MetadataRoute.Sitemap = [];
  for (const manga of mangas) {
    const chapters = await getChaptersForManga(manga.id);
    chapters.forEach((chapter) => {
      chapterPages.push({
        url: `${BASE_URL}/manga/${manga.id}/chapter/${chapter.id}`,
        lastModified: chapter.createdAt?.toDate() || new Date(),
        changeFrequency: 'weekly' as const,
        priority: 0.6,
      });
    });
  }

  return [
    {
        url: BASE_URL,
        lastModified: new Date(),
        changeFrequency: 'yearly',
        priority: 1,
    },
    ...staticPages, 
    ...mangaPages, 
    ...categoryPages,
    ...chapterPages
];
}
