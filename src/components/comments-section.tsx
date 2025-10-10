
'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { useUserAuth } from '@/context/auth-context';
import { addComment, getCommentsForManga, type Comment as CommentType } from '@/lib/firebase/comments';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Skeleton } from '@/components/ui/skeleton';
import { formatDistanceToNow } from 'date-fns';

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

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Comments</h2>
      
      {user ? (
        <div className="flex flex-col gap-2">
          <Textarea
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            placeholder="Write a comment..."
            className="w-full"
            rows={3}
          />
          <Button onClick={handleSubmitComment} disabled={submitting || !newComment.trim()} className="self-end">
            {submitting ? 'Submitting...' : 'Submit Comment'}
          </Button>
        </div>
      ) : (
        <div className="text-center py-4 border rounded-lg">
          <p className="text-muted-foreground">You must be logged in to leave a comment.</p>
        </div>
      )}

      <div className="space-y-4">
        {loading ? (
          Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="flex gap-3">
              <Skeleton className="h-10 w-10 rounded-full" />
              <div className="flex-1 space-y-2">
                <Skeleton className="h-4 w-1/4" />
                <Skeleton className="h-4 w-3/4" />
              </div>
            </div>
          ))
        ) : comments.length > 0 ? (
          comments.map(comment => (
            <div key={comment.id} className="flex items-start gap-4">
              <Avatar>
                <AvatarImage src={comment.photoURL || undefined} />
                <AvatarFallback>{getInitials(comment.displayName)}</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <p className="font-semibold">{comment.displayName}</p>
                  <p className="text-xs text-muted-foreground">
                    {formatDistanceToNow(comment.createdAt.toDate(), { addSuffix: true })}
                  </p>
                </div>
                <p className="text-sm text-foreground/90">{comment.text}</p>
              </div>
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
