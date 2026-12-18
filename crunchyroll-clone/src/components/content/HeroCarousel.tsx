'use client';

import { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight, Play, Bookmark } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { formatNumber } from '@/lib/utils';
import Link from 'next/link';
import { cn } from '@/lib/utils';

interface HeroItem {
  id: string;
  slug: string;
  title: string;
  synopsis: string;
  type: string;
  maturityRating: string;
  releaseYear: number;
  bannerUrl: string;
  posterUrl: string;
  averageRating?: number;
  totalViews: number;
}

interface HeroCarouselProps {
  items: HeroItem[];
  autoPlay?: boolean;
  interval?: number;
}

export function HeroCarousel({ items, autoPlay = true, interval = 5000 }: HeroCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [hovered, setHovered] = useState(false);

  const next = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % items.length);
  }, [items.length]);

  const prev = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + items.length) % items.length);
  }, [items.length]);

  useEffect(() => {
    if (!autoPlay || hovered) return;
    const timer = setInterval(next, interval);
    return () => clearInterval(timer);
  }, [autoPlay, hovered, interval, next]);

  if (items.length === 0) return null;

  const currentItem = items[currentIndex];

  return (
    <div className="relative" onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}>
      <div className="relative h-64 md:h-80 lg:h-96 rounded-2xl overflow-hidden">
        {items.map((item, index) => (
          <div
            key={item.id}
            className={cn(
              'absolute inset-0 transition-opacity duration-500',
              index === currentIndex ? 'opacity-100 z-10' : 'opacity-0'
            )}
          >
            <img src={item.bannerUrl} alt={item.title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/40 to-transparent" />

            <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10 max-w-4xl">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <Badge variant="default">{item.type}</Badge>
                <Badge variant="outline">{item.maturityRating}</Badge>
                <Badge variant="outline">{item.releaseYear}</Badge>
                {item.averageRating && (
                  <Badge variant="secondary" className="flex items-center gap-1">
                    ★ {item.averageRating.toFixed(1)}
                  </Badge>
                )}
              </div>

              <Link href={`/watch/${item.slug}`}>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 truncate">{item.title}</h2>
              </Link>

              <p className="text-white/80 text-lg md:text-xl mb-6 max-w-2xl line-clamp-3">{item.synopsis}</p>

              <div className="flex flex-wrap gap-3">
                <Button size="lg" className="gap-2 bg-white text-dark-900 hover:bg-white/90" asChild>
                  <Link href={`/watch/${item.slug}`}>
                    <Play className="h-5 w-5" />
                    {item.type === 'MOVIE' ? 'Play Movie' : 'Watch Now'}
                  </Link>
                </Button>
                <Button size="lg" variant="outline" className="border-white/50 text-white hover:bg-white/10">
                  <Bookmark className="h-5 w-5" />
                  My List
                </Button>
              </div>
            </div>
          </div>
        ))}

        {/* Navigation */}
        {items.length > 1 && (
          <>
            <button
              onClick={prev}
              className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-black/50 hover:bg-black/70 text-white transition-colors"
              aria-label="Previous"
            >
              <ChevronLeft className="h-8 w-8" />
            </button>
            <button
              onClick={next}
              className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-black/50 hover:bg-black/70 text-white transition-colors"
              aria-label="Next"
            >
              <ChevronRight className="h-8 w-8" />
            </button>

            {/* Indicators */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
              {items.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={cn(
                    'w-2 h-2 rounded-full transition-all',
                    index === currentIndex ? 'bg-white w-6' : 'bg-white/50 hover:bg-white/75'
                  )}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
