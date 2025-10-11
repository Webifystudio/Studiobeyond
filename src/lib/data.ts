

export interface Content {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  imageHint: string;
}

export interface NewRelease {
  id: string;
  rank: number;
  title: string;
  subtitle: string;
  imageUrl: string;
  imageHint: string;
}

export const newReleases: NewRelease[] = [];


export interface ContinueWatchingItem {
  id: string;
  title: string;
  subtitle: string;
  imageUrl: string;
  imageHint: string;
  progress: number;
  timeLeft: string;
}

export const continueWatching: ContinueWatchingItem[] = []

export interface RecentlyReadItem {
  id: string;
  title: string;
  imageUrl: string;
  imageHint: string;
  rating: number;
  views: string;
  likes: string;
}

export const recentlyRead: RecentlyReadItem[] = [];
