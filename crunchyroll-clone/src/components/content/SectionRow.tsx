'use client';

import { ChevronRight } from 'lucide-react';
import { ContentGrid } from './ContentGrid';
import { Button } from '@/components/ui/Button';
import Link from 'next/link';
import { cn } from '@/lib/utils';

interface SectionRowProps {
  title: string;
  items: any[];
  variant?: 'poster' | 'banner' | 'compact';
  href?: string;
  showViewAll?: boolean;
  loading?: boolean;
  emptyMessage?: string;
  onBookmark?: (id: string) => void;
  bookmarkedIds?: Set<string>;
  className?: string;
}

export function SectionRow({
  title,
  items,
  variant = 'poster',
  href,
  showViewAll = true,
  loading = false,
  emptyMessage,
  onBookmark,
  bookmarkedIds,
  className,
}: SectionRowProps) {
  return (
    <section className={cn('space-y-4', className)}>
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-dark-900 dark:text-white">{title}</h2>
        {showViewAll && href && (
          <Button variant="ghost" size="sm" asChild>
            <Link href={href} className="flex items-center gap-1 text-dark-600 dark:text-dark-400 hover:text-primary-600 dark:hover:text-primary-400">
              View All
              <ChevronRight className="h-4 w-4" />
            </Link>
          </Button>
        )}
      </div>
      <ContentGrid
        items={items}
        variant={variant}
        loading={loading}
        emptyMessage={emptyMessage}
        onBookmark={onBookmark}
        bookmarkedIds={bookmarkedIds}
      />
    </section>
  );
}
