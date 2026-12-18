'use client';

import { ContentCard } from './ContentCard';
import { Skeleton, ContentCardSkeleton } from '@/components/ui/Skeleton';

interface ContentGridProps {
  items: any[];
  variant?: 'poster' | 'banner' | 'compact';
  loading?: boolean;
  emptyMessage?: string;
  onBookmark?: (id: string) => void;
  bookmarkedIds?: Set<string>;
  className?: string;
}

export function ContentGrid({
  items,
  variant = 'poster',
  loading = false,
  emptyMessage = 'No content found',
  onBookmark,
  bookmarkedIds = new Set(),
  className,
}: ContentGridProps) {
  const gridClasses = {
    poster: 'grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4',
    banner: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6',
    compact: 'space-y-2',
  };

  if (loading) {
    return (
      <div className={gridClasses[variant]}>
        {Array.from({ length: variant === 'banner' ? 6 : 12 }).map((_, i) => (
          <ContentCardSkeleton key={i} />
        ))}
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-dark-500 dark:text-dark-400">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className={cn(gridClasses[variant], className)}>
      {items.map((item) => (
        <ContentCard
          key={item.id}
          item={item}
          variant={variant}
          onBookmark={onBookmark}
          isBookmarked={bookmarkedIds.has(item.id)}
        />
      ))}
    </div>
  );
}
