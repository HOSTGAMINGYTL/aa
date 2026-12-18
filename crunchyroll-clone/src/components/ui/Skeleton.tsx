import { cn } from '@/lib/utils';

interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'text' | 'circular' | 'rectangular';
}

export function Skeleton({ className, variant = 'text', ...props }: SkeletonProps) {
  const variants = {
    text: 'h-4 w-full',
    circular: 'rounded-full',
    rectangular: 'rounded-md',
  };

  return (
    <div
      className={cn('animate-pulse bg-dark-200 dark:bg-dark-700', variants[variant], className)}
      {...props}
    />
  );
}

export function ContentCardSkeleton() {
  return (
    <div className="group relative flex flex-col h-full">
      <Skeleton className="aspect-video w-full rounded-t-lg" variant="rectangular" />
      <div className="flex-1 p-3 space-y-3">
        <Skeleton className="h-5 w-3/4" variant="text" />
        <Skeleton className="h-4 w-1/2" variant="text" />
        <div className="flex gap-2">
          <Skeleton className="h-5 w-16" variant="rectangular" />
          <Skeleton className="h-5 w-16" variant="rectangular" />
        </div>
      </div>
    </div>
  );
}

export function EpisodeRowSkeleton() {
  return (
    <div className="flex items-center gap-4 p-3">
      <Skeleton className="h-10 w-10 rounded" variant="circular" />
      <div className="flex-1 space-y-2">
        <Skeleton className="h-4 w-1/3" variant="text" />
        <Skeleton className="h-3 w-1/4" variant="text" />
      </div>
      <Skeleton className="h-8 w-20" variant="rectangular" />
    </div>
  );
}
