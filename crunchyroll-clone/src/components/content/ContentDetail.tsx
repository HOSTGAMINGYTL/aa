'use client';

import { useState } from 'react';
import { Bookmark, Share2, Star, ChevronDown, ChevronUp, Play, Download, Calendar, Ticket, Tag, BookOpen, Building2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Card, CardContent } from '@/components/ui/Card';
import { Dropdown, DropdownItem } from '@/components/ui/Dropdown';
import { Avatar } from '@/components/ui/Avatar';
import { EpisodeList } from '@/components/player/EpisodeList';
import { VideoPlayer } from '@/components/player/VideoPlayer';
import { formatDate, formatDuration, formatNumber } from '@/lib/utils';
import { cn } from '@/lib/utils';
import Link from 'next/link';

interface ContentDetailProps {
  content: {
    id: string;
    slug: string;
    title: string;
    titleNative?: string;
    synopsis: string;
    type: string;
    status: string;
    maturityRating: string;
    releaseYear: number;
    posterUrl: string;
    bannerUrl?: string;
    trailerUrl?: string;
    averageRating?: number;
    totalViews: number;
    genres: { name: string; slug: string }[];
    tags: { name: string; slug: string }[];
    studios: { name: string; slug: string }[];
    seasons: {
      id: string;
      seasonNumber: number;
      title?: string;
      episodes: {
        id: string;
        episodeNumber: number;
        title: string;
        synopsis?: string;
        duration: number;
        thumbnailUrls?: string[];
        publishStatus: string;
        publishedAt?: string;
        viewCount: number;
        skipTimes?: { intro?: [number, number]; credits?: [number, number] };
        subtitles?: { language: string; label: string; vttUrl: string; isDefault: boolean }[];
        audioTracks?: { language: string; label: string; hlsUrl: string; isDefault: boolean }[];
      }[];
    }[];
    createdAt: string;
  };
  currentEpisode?: any;
  watchHistory?: Record<string, { progress: number; completed: boolean }>;
  isBookmarked?: boolean;
  isSubscribed?: boolean;
  onBookmark?: (id: string) => void;
  onSubscribe?: (id: string) => void;
  onEpisodeSelect?: (episode: any, seasonId: string) => void;
}

export function ContentDetail({
  content,
  currentEpisode,
  watchHistory = {},
  isBookmarked,
  isSubscribed,
  onBookmark,
  onSubscribe,
  onEpisodeSelect,
}: ContentDetailProps) {
  const [showFullSynopsis, setShowFullSynopsis] = useState(false);
  const [activeTab, setActiveTab] = useState<'episodes' | 'details' | 'related'>('episodes');

  const isMovie = content.type === 'MOVIE';
  const hasSeasons = content.seasons && content.seasons.length > 0;

  const currentEpisodeData = currentEpisode || (hasSeasons ? content.seasons[0]?.episodes[0] : null);

  return (
    <div className="min-h-screen bg-dark-50 dark:bg-dark-950">
      {/* Hero Banner */}
      <div className="relative">
        {content.bannerUrl && (
          <img
            src={content.bannerUrl}
            alt={content.title}
            className="w-full h-64 md:h-80 lg:h-96 object-cover"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-16">
          <div className="flex flex-col md:flex-row gap-8 items-start md:items-end">
            <div className="relative flex-shrink-0">
              <img
                src={content.posterUrl}
                alt={content.title}
                className="w-36 h-54 md:w-48 md:h-72 rounded-lg shadow-2xl object-cover"
              />
              {content.status === 'PUBLISHED' && (
                <Badge className="absolute -bottom-2 -right-2 bg-green-500 text-white">Available</Badge>
              )}
            </div>

            <div className="flex-1 text-white">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <Badge variant="default">{content.type}</Badge>
                <Badge variant="outline">{content.maturityRating}</Badge>
                <Badge variant="outline">{content.releaseYear}</Badge>
                {content.averageRating && (
                  <Badge variant="secondary" className="flex items-center gap-1">
                    <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                    {content.averageRating.toFixed(1)}
                  </Badge>
                )}
              </div>

              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-3">{content.title}</h1>
              {content.titleNative && (
                <p className="text-lg text-white/70 mb-4">{content.titleNative}</p>
              )}

              <div className="flex flex-wrap items-center gap-4 text-white/80 mb-4">
                <span>{formatNumber(content.totalViews)} views</span>
                <span>•</span>
                <span>{content.genres.map((g) => g.name).join(', ')}</span>
              </div>

              <div className="flex flex-wrap gap-3 mb-6">
                <Button size="lg" className="gap-2 bg-white text-dark-900 hover:bg-white/90">
                  <Play className="h-5 w-5" />
                  {isMovie ? 'Play Movie' : 'Continue Watching'}
                </Button>
                {content.trailerUrl && (
                  <Button size="lg" variant="outline" className="border-white/50 text-white hover:bg-white/10" asChild>
                    <Link href={content.trailerUrl} target="_blank" rel="noopener noreferrer">
                      <Play className="h-5 w-5" />
                      Trailer
                    </Link>
                  </Button>
                )}
                <Button size="lg" variant="ghost" className="text-white hover:bg-white/10" onClick={onBookmark}>
                  <Bookmark className={cn('h-5 w-5', isBookmarked ? 'fill-current text-primary-500' : '')} />
                </Button>
                <Button size="lg" variant="ghost" className="text-white hover:bg-white/10" onClick={onSubscribe}>
                  <Ticket className={cn('h-5 w-5', isSubscribed ? 'fill-current text-primary-500' : '')} />
                </Button>
                <Dropdown
                  trigger={
                    <Button size="lg" variant="ghost" className="text-white hover:bg-white/10">
                      <Share2 className="h-5 w-5" />
                    </Button>
                  }
                  items={[
                    { label: 'Copy Link', icon: <Link className="h-4 w-4" />, onClick: () => navigator.clipboard.writeText(window.location.href) },
                    { label: 'Share to Twitter', onClick: () => {} },
                    { label: 'Share to Facebook', onClick: () => {} },
                  ]}
                  align="right"
                />
              </div>

              {/* Meta info */}
              <div className="flex flex-wrap gap-6 text-sm text-white/70">
                <div className="flex items-center gap-2"><Calendar className="h-4 w-4" /> {content.releaseYear}</div>
                <div className="flex items-center gap-2"><Tag className="h-4 w-4" /> {content.genres.map((g) => g.name).join(', ')}</div>
                {content.studios.length > 0 && (
                  <div className="flex items-center gap-2"><Building2 className="h-4 w-4" /> {content.studios.map((s) => s.name).join(', ')}</div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Video Player / Episode List */}
          <div className="lg:col-span-2 space-y-8">
            {/* Video Player */}
            {currentEpisodeData && (
              <div className="relative aspect-video rounded-xl overflow-hidden bg-black">
                <VideoPlayer
                  src={currentEpisodeData.hlsManifestUrl || ''}
                  poster={currentEpisodeData.thumbnailUrls?.[0]}
                  subtitles={currentEpisodeData.subtitles?.map((s: any) => ({
                    label: s.label,
                    language: s.language,
                    src: s.vttUrl,
                    default: s.isDefault,
                  })) || []}
                  audioTracks={currentEpisodeData.audioTracks?.map((a: any) => ({
                    label: a.label,
                    language: a.language,
                    src: a.hlsUrl,
                    default: a.isDefault,
                  })) || []}
                  skipTimes={currentEpisodeData.skipTimes}
                  autoPlay={false}
                />
              </div>
            )}

            {/* Episode List */}
            {hasSeasons && (
              <div>
                <h2 className="text-xl font-bold text-dark-900 dark:text-white mb-4">Episodes</h2>
                <EpisodeList
                  seasons={content.seasons}
                  currentEpisodeId={currentEpisodeData?.id}
                  onEpisodeClick={onEpisodeSelect}
                  watchHistory={watchHistory}
                />
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Synopsis */}
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-semibold text-dark-900 dark:text-white">Synopsis</h3>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowFullSynopsis(!showFullSynopsis)}
                    className="text-dark-500 hover:text-dark-700 dark:hover:text-dark-300"
                  >
                    {showFullSynopsis ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                  </Button>
                </div>
                <p className={cn('text-dark-600 dark:text-dark-300 line-clamp-3', showFullSynopsis ? 'line-clamp-none' : '')}>
                  {content.synopsis}
                </p>
              </CardContent>
            </Card>

            {/* Details */}
            <Card>
              <CardContent className="pt-6">
                <h3 className="font-semibold text-dark-900 dark:text-white mb-4">Details</h3>
                <dl className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <dt className="text-dark-500 dark:text-dark-400">Type</dt>
                    <dd className="font-medium text-dark-900 dark:text-white">{content.type}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-dark-500 dark:text-dark-400">Status</dt>
                    <dd className="font-medium text-dark-900 dark:text-white">{content.status}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-dark-500 dark:text-dark-400">Release Year</dt>
                    <dd className="font-medium text-dark-900 dark:text-white">{content.releaseYear}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-dark-500 dark:text-dark-400">Maturity Rating</dt>
                    <dd className="font-medium text-dark-900 dark:text-white">{content.maturityRating}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-dark-500 dark:text-dark-400">Total Views</dt>
                    <dd className="font-medium text-dark-900 dark:text-white">{formatNumber(content.totalViews)}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-dark-500 dark:text-dark-400">Average Rating</dt>
                    <dd className="font-medium text-dark-900 dark:text-white">{content.averageRating?.toFixed(1) || '—'}</dd>
                  </div>
                  {content.genres.length > 0 && (
                    <div>
                      <dt className="text-dark-500 dark:text-dark-400">Genres</dt>
                      <dd className="mt-1 flex flex-wrap gap-1">
                        {content.genres.map((g) => (
                          <Badge key={g.slug} variant="outline">{g.name}</Badge>
                        ))}
                      </dd>
                    </div>
                  )}
                  {content.tags.length > 0 && (
                    <div>
                      <dt className="text-dark-500 dark:text-dark-400">Tags</dt>
                      <dd className="mt-1 flex flex-wrap gap-1">
                        {content.tags.map((t) => (
                          <Badge key={t.slug} variant="secondary">{t.name}</Badge>
                        ))}
                      </dd>
                    </div>
                  )}
                  {content.studios.length > 0 && (
                    <div>
                      <dt className="text-dark-500 dark:text-dark-400">Studios</dt>
                      <dd className="mt-1 flex flex-wrap gap-1">
                        {content.studios.map((s) => (
                          <Badge key={s.slug} variant="outline">{s.name}</Badge>
                        ))}
                      </dd>
                    </div>
                  )}
                </dl>
              </CardContent>
            </Card>

            {/* Cast/Crew - placeholder */}
            {/* <Card>...</Card> */}
          </div>
        </div>
      </div>
    </div>
  );
}
