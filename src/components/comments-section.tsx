
'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { useUserAuth } from '@/context/auth-context';
import { addComment, getCommentsForManga, type Comment as CommentType } from '@/lib/firebase/comments';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Skeleton } from '@/components/ui/skeleton';
import { formatDistanceToNow } from 'date-fns';
import { Heart } from 'lucide-react';

interface CommentsSectionProps {
  mangaId: string;
}

export default function CommentsSection({ mangaId }: CommentsSectionProps) {
  const { user } = useUserAuth();
  const [comments, setComments] = useState<CommentType[]>([]);
  const [newComment, setNewComment] = useState('');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const fetchComments = useCallback(async () => {
    setLoading(true);
    try {
      const fetchedComments = await getCommentsForManga(mangaId);
      setComments(fetchedComments);
    } catch (error) {
      console.error('Error fetching comments:', error);
    } finally {
      setLoading(false);
    }
  }, [mangaId]);

  useEffect(() => {
    fetchComments();
  }, [fetchComments]);

  const handleSubmitComment = async () => {
    if (!user || !newComment.trim()) return;

    setSubmitting(true);
    try {
      await addComment(mangaId, {
        userId: user.uid,
        text: newComment,
        displayName: user.displayName || user.email?.split('@')[0] || 'Anonymous',
        photoURL: user.photoURL,
      });
      setNewComment('');
      await fetchComments(); // Refresh comments list
    } catch (error) {
      console.error('Error submitting comment:', error);
    } finally {
      setSubmitting(false);
    }
  };
  
  const getInitials = (name: string) => {
    return name ? name.substring(0, 1).toUpperCase() : 'A';
  }

  const formatTime = (date: Date) => {
      const distance = formatDistanceToNow(date);
      // formatDistanceToNow returns "about X hours", "X days", etc.
      // We want to shorten it to "Xh", "Xd", etc.
      if (distance.includes('less than a minute')) return '1m';
      const parts = distance.replace('about ', '').split(' ');
      if (parts.length < 2) return distance;
      const value = parts[0];
      const unit = parts[1];
      if (unit.startsWith('minute')) return `${value}m`;
      if (unit.startsWith('hour')) return `${value}h`;
      if (unit.startsWith('day')) return `${value}d`;
      if (unit.startsWith('month')) return `${value}mo`;
      if (unit.startsWith('year')) return `${value}y`;
      return distance;
  }

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Comments ({comments.length})</h2>
      
      {user ? (
        <div className="flex flex-col gap-4">
          <div className="flex items-start gap-4">
            <Avatar>
                <AvatarImage src={user.photoURL || undefined} />
                <AvatarFallback>{getInitials(user.displayName || user.email || '')}</AvatarFallback>
            </Avatar>
            <div className='w-full space-y-2'>
              <Textarea
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="Add a comment..."
                className="w-full"
                rows={2}
              />
               <Button onClick={handleSubmitComment} disabled={submitting || !newComment.trim()} className="self-end float-right">
                {submitting ? 'Posting...' : 'Post'}
              </Button>
            </div>
          </div>
         
        </div>
      ) : (
        <div className="text-center py-4 border rounded-lg bg-muted/50">
          <p className="text-muted-foreground">You must be logged in to leave a comment.</p>
        </div>
      )}

      <div className="space-y-4">
        {loading ? (
          Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="flex items-start gap-3 p-2">
              <Skeleton className="h-10 w-10 rounded-full" />
              <div className="flex-1 space-y-2">
                <Skeleton className="h-4 w-1/4" />
                <Skeleton className="h-4 w-3/4" />
                 <Skeleton className="h-3 w-1/3" />
              </div>
            </div>
          ))
        ) : comments.length > 0 ? (
          comments.map((comment) => (
            <div key={comment.id} className="flex items-start gap-4">
              <Avatar className="h-10 w-10">
                <AvatarImage src={comment.photoURL || undefined} />
                <AvatarFallback>{getInitials(comment.displayName)}</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <div>
                  <span className="font-semibold text-sm">{comment.displayName}</span>
                  <span className="ml-2 text-sm text-foreground/90">{comment.text}</span>
                </div>
                <div className="flex items-center gap-4 text-xs text-muted-foreground mt-1">
                  <span>{formatTime(comment.createdAt.toDate())}</span>
                  <button className='font-semibold'>Reply</button>
                </div>
              </div>
              <Button variant="ghost" size="icon" className="h-8 w-8 self-center">
                <Heart className="h-4 w-4" />
              </Button>
            </div>
          ))
        ) : (
          <div className="text-center py-8">
            <p className="text-muted-foreground">No comments yet. Be the first to comment!</p>
          </div>
        )}
      </div>
    </div>
  );
}
