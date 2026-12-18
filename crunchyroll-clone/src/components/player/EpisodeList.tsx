'use client';

import { useState } from 'react';
import { ChevronRight, Play, Check, Clock, Eye } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { formatDuration, formatDate } from '@/lib/utils';
import { cn } from '@/lib/utils';

interface Episode {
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
}

interface Season {
  id: string;
  seasonNumber: number;
  title?: string;
  episodes: Episode[];
}

interface EpisodeListProps {
  seasons: Season[];
  currentEpisodeId?: string;
  onEpisodeClick: (episode: Episode, seasonId: string) => void;
  watchHistory?: Record<string, { progress: number; completed: boolean }>;
}

export function EpisodeList({ seasons, currentEpisodeId, onEpisodeClick, watchHistory = {} }: EpisodeListProps) {
  const [expandedSeasons, setExpandedSeasons] = useState<Set<string>>(
    new Set(seasons.map((s) => s.id))
  );

  const toggleSeason = (seasonId: string) => {
    setExpandedSeasons((prev) => {
      const next = new Set(prev);
      if (next.has(seasonId)) next.delete(seasonId);
      else next.add(seasonId);
      return next;
    });
  };

  const getEpisodeStatus = (episode: Episode) => {
    const history = watchHistory[episode.id];
    if (history?.completed) return { label: 'Watched', icon: Check, color: 'text-green-600' };
    if (history?.progress && history.progress > 0) return { label: 'Continue', icon: Clock, color: 'text-primary-600' };
    if (episode.publishStatus === 'PUBLISHED') return { label: 'Available', icon: Play, color: 'text-dark-400' };
    return { label: 'Coming Soon', icon: Clock, color: 'text-yellow-600' };
  };

  return (
    <div className="space-y-6">
      {seasons.map((season) => (
        <Card key={season.id} className="overflow-hidden">
          <div
            className="flex items-center justify-between p-4 bg-dark-50 dark:bg-dark-800/50 cursor-pointer"
            onClick={() => toggleSeason(season.id)}
          >
            <div className="flex items-center gap-3">
              <span className="text-xl font-bold text-dark-900 dark:text-white">
                Season {season.seasonNumber}
              </span>
              {season.title && (
                <span className="text-dark-500 dark:text-dark-400">{season.title}</span>
              )}
              <Badge variant="outline" className="text-sm">
                {season.episodes.length} Episodes
              </Badge>
            </div>
            <ChevronRight
              className={cn(
                'h-5 w-5 text-dark-400 transition-transform',
                expandedSeasons.has(season.id) && 'rotate-90'
              )}
            />
          </div>

          {expandedSeasons.has(season.id) && (
            <CardContent className="p-0">
              <div className="divide-y divide-dark-200 dark:divide-dark-700">
                {season.episodes.map((episode, index) => {
                  const history = watchHistory[episode.id];
                  const isCurrent = episode.id === currentEpisodeId;
                  const status = getEpisodeStatus(episode);
                  const progress = history?.progress || 0;
                  const duration = episode.duration;
                  const progressPercent = duration > 0 ? (progress / duration) * 100 : 0;

                  return (
                    <button
                      key={episode.id}
                      onClick={() => onEpisodeClick(episode, season.id)}
                      className={cn(
                        'w-full px-4 py-3 flex items-center gap-4 text-left transition-colors',
                        'hover:bg-dark-50 dark:hover:bg-dark-800/50',
                        isCurrent && 'bg-primary-50 dark:bg-primary-900/20 border-l-4 border-primary-500'
                      )}
                      disabled={episode.publishStatus !== 'PUBLISHED'}
                    >
                      <div className="relative flex-shrink-0 w-12 h-12 sm:w-16 sm:h-12 rounded bg-dark-200 dark:bg-dark-700 overflow-hidden">
                        {episode.thumbnailUrls?.[0] && (
                          <img src={episode.thumbnailUrls[0]} alt="" className="w-full h-full object-cover" />
                        )}
                        {progress > 0 && progress < duration && (
                          <div className="absolute bottom-0 left-0 right-0 h-1 bg-primary-500" style={{ width: `${progressPercent}%` }} />
                        )}
                        {history?.completed && (
                          <div className="absolute inset-0 flex items-center justify-center bg-black/50">
                            <Check className="h-5 w-5 text-green-400" />
                          </div>
                        )}
                        {episode.publishStatus !== 'PUBLISHED' && (
                          <div className="absolute inset-0 flex items-center justify-center bg-black/50">
                            <Clock className="h-5 w-5 text-white" />
                          </div>
                        )}
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="font-medium text-dark-900 dark:text-white truncate">
                            EP {episode.episodeNumber}: {episode.title}
                          </span>
                          {isCurrent && (
                            <Badge variant="default" className="text-xs">Playing</Badge>
                          )}
                        </div>
                        <div className="flex items-center gap-3 mt-1 text-sm text-dark-500 dark:text-dark-400">
                          <span className="flex items-center gap-1" style={{ color: status.color }}>
                            <status.icon className="h-3.5 w-3.5" />
                            {status.label}
                          </span>
                          <span>{formatDuration(duration)}</span>
                          {episode.publishedAt && <span>{formatDate(episode.publishedAt)}</span>}
                          {episode.viewCount > 0 && <span>{formatNumber(episode.viewCount)} views</span>}
                        </div>
                        {episode.synopsis && (
                          <p className="mt-1 text-sm text-dark-500 dark:text-dark-400 line-clamp-2">{episode.synopsis}</p>
                        )}
                      </div>

                      <Button
                        variant={isCurrent ? 'primary' : 'ghost'}
                        size="sm"
                        disabled={episode.publishStatus !== 'PUBLISHED'}
                        className="flex-shrink-0"
                      >
                        {isCurrent ? 'Playing' : 'Watch'}
                      </Button>
                    </button>
                  );
                })}
              </div>
            </CardContent>
          )}
        </Card>
      ))}
    </div>
  );
}
