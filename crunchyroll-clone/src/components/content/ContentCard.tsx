'use client';

import { Bookmark, Play, Clock, Eye } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Card, CardContent } from '@/components/ui/Card';
import { formatDuration, formatNumber } from '@/lib/utils';
import { cn } from '@/lib/utils';
import Link from 'next/link';

interface ContentItem {
  id: string;
  slug: string;
  title: string;
  type: string;
  posterUrl: string;
  bannerUrl?: string;
  releaseYear: number;
  maturityRating: string;
  averageRating?: number;
  totalViews: number;
  status: string;
  episodeCount?: number;
}

interface ContentCardProps {
  item: ContentItem;
  variant?: 'poster' | 'banner' | 'compact';
  onBookmark?: (id: string) => void;
  isBookmarked?: boolean;
  className?: string;
}

export function ContentCard({ item, variant = 'poster', onBookmark, isBookmarked, className }: ContentCardProps) {
  const isMovie = item.type === 'MOVIE';

  if (variant === 'compact') {
    return (
      <Link href={`/watch/${item.slug}`} className="flex items-center gap-3 group">
        <div className="relative flex-shrink-0 w-16 h-9 rounded bg-dark-200 dark:bg-dark-700 overflow-hidden">
          <img src={item.posterUrl} alt="" className="w-full h-full object-cover" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="font-medium text-dark-900 dark:text-white truncate">{item.title}</p>
          <p className="text-sm text-dark-500 dark:text-dark-400">
            {item.releaseYear} • {formatDuration(item.episodeCount ? item.episodeCount * 24 * 60 : 120 * 60)}
          </p>
        </div>
        <Button variant="ghost" size="icon" className="text-dark-400 hover:text-white">
          <Play className="h-5 w-5" />
        </Button>
      </Link>
    );
  }

  if (variant === 'banner') {
    return (
      <Link href={`/watch/${item.slug}`} className="group relative block">
        <div className="relative aspect-[16/9] rounded-xl overflow-hidden">
          <img
            src={item.bannerUrl || item.posterUrl}
            alt={item.title}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-4">
            <div className="flex items-center gap-3">
              <p className="text-xl font-bold text-white truncate max-w-md">{item.title}</p>
              <Badge variant="default">{item.type}</Badge>
              <Badge variant="outline">{item.maturityRating}</Badge>
            </div>
            <div className="mt-2 flex items-center gap-4 text-sm text-white/80">
              <span>{item.releaseYear}</span>
              <span>{isMovie ? 'Movie' : `${item.episodeCount || 0} Episodes`}</span>
              {item.averageRating && <span>★ {item.averageRating.toFixed(1)}</span>}
            </div>
            <Button className="mt-3 w-full sm:w-auto" size="lg">
              <Play className="h-5 w-5 mr-2" />
              Play
            </Button>
          </div>
        </div>
      </Link>
    );
  }

  // Poster variant (default)
  return (
    <Link href={`/watch/${item.slug}`} className="group relative block">
      <div className="relative aspect-[2/3] rounded-lg overflow-hidden bg-dark-200 dark:bg-dark-700">
        <img
          src={item.posterUrl}
          alt={item.title}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

        {/* Play overlay */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
          <Button size="lg" className="gap-2">
            <Play className="h-5 w-5" />
            Play
          </Button>
        </div>

        {/* Bookmark */}
        {onBookmark && (
          <Button
            variant="ghost"
            size="icon"
            className="absolute top-2 right-2 text-white opacity-0 group-hover:opacity-100 transition-opacity"
            onClick={(e) => { e.preventDefault(); e.stopPropagation(); onBookmark(item.id); }}
          >
            <Bookmark className={cn('h-5 w-5', isBookmarked ? 'fill-current text-primary-500' : '')} />
          </Button>
        )}

        {/* Badges */}
        <div className="absolute top-2 left-2 flex gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
          <Badge variant="default" className="text-xs">{item.type}</Badge>
          <Badge variant="outline" className="text-xs">{item.maturityRating}</Badge>
        </div>

        {/* Progress indicator */}
        {/* Could add watch progress here */}
      </div>

      <div className="mt-2 space-y-1">
        <h3 className="font-medium text-dark-900 dark:text-white truncate group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
          {item.title}
        </h3>
        <p className="text-sm text-dark-500 dark:text-dark-400 flex items-center gap-2">
          <span>{item.releaseYear}</span>
          <span>•</span>
          <span>{isMovie ? 'Movie' : `${item.episodeCount || 0} Episodes`}</span>
          {item.averageRating && (
            <>
              <span>•</span>
              <span className="flex items-center gap-0.5 text-yellow-500">
                <span>★</span>
                {item.averageRating.toFixed(1)}
              </span>
            </>
          )}
        </p>
      </div>
    </Link>
  );
}
