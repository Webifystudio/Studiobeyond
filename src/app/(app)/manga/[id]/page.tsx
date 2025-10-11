
'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { getManga, incrementMangaViewCount, type Manga } from '@/lib/firebase/mangas';
import { getChaptersForManga, type Chapter } from '@/lib/firebase/chapters';
import { Skeleton } from '@/components/ui/skeleton';
import { Button } from '@/components/ui/button';
import { BookOpen, Star, Eye, ThumbsUp, Download } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { getCategories, type Category } from '@/lib/firebase/categories';
import { useUserAuth } from '@/context/auth-context';
import { useToast } from '@/hooks/use-toast';
import { addLike, removeLike, hasUserLikedManga, getLikeCountForManga } from '@/lib/firebase/likes';
import CommentsSection from '@/components/comments-section';

export default function MangaDetailPage() {
  const params = useParams();
  const router = useRouter();
  const mangaId = params.id as string;
  const { user } = useUserAuth();
  const { toast } = useToast();

  const [manga, setManga] = useState<Manga | null>(null);
  const [chapters, setChapters] = useState<Chapter[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [isLiked, setIsLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(0);
  const [likeLoading, setLikeLoading] = useState(false);

  const fetchLikeStatus = useCallback(async () => {
    if (user && mangaId) {
      setLikeLoading(true);
      const liked = await hasUserLikedManga(mangaId, user.uid);
      setIsLiked(liked);
      setLikeLoading(false);
    }
  }, [user, mangaId]);

  const fetchLikeCount = useCallback(async () => {
    if (mangaId) {
      const count = await getLikeCountForManga(mangaId);
      setLikeCount(count);
    }
  }, [mangaId]);

  useEffect(() => {
    if (!mangaId) return;

    const recordView = async () => {
      const viewedMangasStr = localStorage.getItem('viewedMangas');
      const viewedMangas = viewedMangasStr ? JSON.parse(viewedMangasStr) : [];
      if (!viewedMangas.includes(mangaId)) {
        await incrementMangaViewCount(mangaId);
        viewedMangas.push(mangaId);
        localStorage.setItem('viewedMangas', JSON.stringify(viewedMangas));
      }
    };
    recordView();
  }, [mangaId]);

  useEffect(() => {
    if (!mangaId) return;

    const fetchData = async () => {
      setLoading(true);
      try {
        const [mangaData, chaptersData, categoriesData] = await Promise.all([
          getManga(mangaId),
          getChaptersForManga(mangaId),
          getCategories(),
        ]);

        if (!mangaData) {
          router.push('/not-found');
          return;
        }

        setManga(mangaData);
        setChapters(chaptersData);
        setCategories(categoriesData);
      } catch (error) {
        console.error('Error fetching manga details:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
    fetchLikeCount();
  }, [mangaId, router, fetchLikeCount]);

  useEffect(() => {
    fetchLikeStatus();
  }, [user, fetchLikeStatus]);

  const handleLike = async () => {
    if (!user) {
      toast({
        title: 'Authentication Required',
        description: 'You must be logged in to like a manga.',
        variant: 'destructive'
      });
      return;
    }
    setLikeLoading(true);
    try {
      if (isLiked) {
        await removeLike(mangaId, user.uid);
        setIsLiked(false);
        setLikeCount(prev => prev - 1);
      } else {
        await addLike(mangaId, user.uid);
        setIsLiked(true);
        setLikeCount(prev => prev + 1);
      }
    } catch (error) {
      console.error('Error updating like status', error);
      toast({
        title: 'Error',
        description: 'There was an issue updating your like.',
        variant: 'destructive'
      });
    } finally {
      setLikeLoading(false);
    }
  }

  const getCategoryNames = (categoryIds: string[]) => {
    if (!categoryIds || !categories) return [];
    return categoryIds.map(id => categories.find(cat => cat.id === id)?.name).filter(Boolean) as string[];
  };

  const formatViews = (views: number = 0) => {
    if (views >= 1000000) return `${(views / 1000000).toFixed(1)}M`;
    if (views >= 1000) return `${(views / 1000).toFixed(1)}K`;
    return views.toString();
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-4 lg:col-span-3">
             <Skeleton className="aspect-[2/3] w-full rounded-lg" />
          </div>
          <div className="md:col-span-8 lg:col-span-9 space-y-6">
            <Skeleton className="h-12 w-3/4" />
            <Skeleton className="h-4 w-1/4" />
            <div className="flex gap-4">
                <Skeleton className="h-6 w-20" />
                <Skeleton className="h-6 w-20" />
                <Skeleton className="h-6 w-20" />
            </div>
            <Skeleton className="h-24 w-full" />
            <Skeleton className="h-12 w-48" />
          </div>
        </div>
         <div className="mt-12">
            <Skeleton className="h-8 w-1/3 mb-4" />
            <div className="space-y-2">
                <Skeleton className="h-16 w-full" />
                <Skeleton className="h-16 w-full" />
            </div>
        </div>
      </div>
    );
  }

  if (!manga) {
    return null;
  }

  const categoryNames = getCategoryNames(manga.categoryIds);

  return (
    <div className="w-full">
        {/* Hero Section */}
        <div className="relative w-full text-white pt-12 pb-12 md:pt-24 md:pb-16">
            <div className="absolute inset-0 overflow-hidden">
                <Image
                    src={manga.coverImageUrl}
                    alt={`Background for ${manga.title}`}
                    fill
                    className="object-cover blur-2xl scale-110"
                />
                <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" />
            </div>
            
            <div className="relative container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
                    {/* Left: Cover Image */}
                    <div className="md:col-span-4 lg:col-span-3 flex justify-center">
                        <Image
                            src={manga.coverImageUrl}
                            alt={manga.title}
                            width={300}
                            height={450}
                            className="rounded-lg object-cover shadow-2xl aspect-[2/3]"
                        />
                    </div>

                    {/* Right: Manga Details */}
                    <div className="md:col-span-8 lg:col-span-9 flex flex-col justify-center space-y-4 text-center md:text-left">
                        <p className="text-sm font-semibold text-primary">{manga.author}</p>
                        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tighter text-white !leading-tight">
                            {manga.title}
                        </h1>
                        
                        <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-6 gap-y-2 text-sm text-foreground/80">
                             <div className="flex items-center gap-1.5" title="Rating">
                                <Star className="w-4 h-4 text-yellow-400" />
                                <span>4.9</span>
                            </div>
                             <div className="flex items-center gap-1.5" title="Views">
                                <Eye className="w-4 h-4" />
                                <span>{formatViews(manga.viewCount)}</span>
                            </div>
                            <Button variant="ghost" size="sm" onClick={handleLike} disabled={likeLoading} className="flex items-center gap-1.5 px-2" title="Likes">
                                <ThumbsUp className="w-4 h-4" color={isLiked ? 'hsl(var(--primary))' : 'currentColor'}/>
                                <span>{likeCount}</span>
                            </Button>
                            <div className="flex items-center gap-1.5" title="Downloads">
                                <Download className="w-4 h-4" />
                                <span>1.5M</span>
                            </div>
                        </div>

                         {categoryNames.length > 0 && (
                            <div className="flex items-center justify-center md:justify-start gap-2 pt-2">
                                {categoryNames.map(name => (
                                    <Badge key={name} variant="outline" className="border-white/20 text-white/80">{name}</Badge>
                                ))}
                            </div>
                         )}
                        
                         <p className="text-foreground/70 leading-relaxed max-w-3xl pt-2 text-sm md:text-base">
                            {manga.description}
                        </p>

                         <div className="pt-4 flex items-center justify-center md:justify-start gap-4">
                            {chapters.length > 0 && chapters[0] && (
                                <Link href={`/manga/${manga.id}/chapter/${chapters[0].id}`}>
                                    <Button size="lg">
                                        <BookOpen className="mr-2 h-5 w-5" />
                                        Read First Chapter
                                    </Button>
                                </Link>
                            )}
                         </div>
                    </div>
                </div>
            </div>
        </div>

        {/* Chapters Section */}
        <div className="container mx-auto px-4 py-8">
            <h2 className="text-2xl font-bold mb-4">Chapters</h2>
            {chapters.length > 0 ? (
            <div className="flex flex-wrap gap-2">
            {chapters.map((chapter) => (
                <Link
                    key={chapter.id}
                    href={`/manga/${manga.id}/chapter/${chapter.id}`}
                    passHref
                >
                    <Button variant="outline" className="min-w-[80px]">
                        {chapter.name}
                    </Button>
                </Link>
            ))}
            </div>
            ) : (
            <div className="text-center py-10 text-muted-foreground">
                No chapters have been released yet.
            </div>
            )}
        </div>

        {/* Comments Section */}
        <div className="container mx-auto px-4 py-8">
          <CommentsSection mangaId={mangaId} />
        </div>
    </div>
  );
}
