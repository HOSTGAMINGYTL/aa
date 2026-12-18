'use client';

import { useState } from 'react';
import { Plus, Trash2, GripVertical, Edit2, X, Check } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { cn } from '@/lib/utils';

interface Season {
  id: string;
  seasonNumber: number;
  title?: string;
  episodeCount: number;
}

interface SeasonManagerProps {
  seasons: Season[];
  onAddSeason: (seasonNumber: number, title?: string) => void;
  onRemoveSeason: (seasonId: string) => void;
  onReorderSeasons: (seasons: Season[]) => void;
  isLoading?: boolean;
}

export function SeasonManager({ seasons, onAddSeason, onRemoveSeason, onReorderSeasons, isLoading }: SeasonManagerProps) {
  const [newSeasonTitle, setNewSeasonTitle] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState('');

  const nextSeasonNumber = seasons.length > 0
    ? Math.max(...seasons.map((s) => s.seasonNumber)) + 1
    : 1;

  const handleAddSeason = () => {
    onAddSeason(nextSeasonNumber, newSeasonTitle || undefined);
    setNewSeasonTitle('');
  };

  const handleEdit = (season: Season) => {
    setEditingId(season.id);
    setEditTitle(season.title || '');
  };

  const handleSaveEdit = (seasonId: string) => {
    // In a real app, you'd call an API to update the season title
    setEditingId(null);
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setEditTitle('');
  };

  const handleDragEnd = (result: any) => {
    // Using native HTML5 drag and drop or a library like dnd-kit
    // This is a simplified version
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          Seasons Manager
          <Button size="sm" onClick={handleAddSeason} disabled={isLoading}>
            <Plus className="h-4 w-4 mr-1" />
            Add Season
          </Button>
        </CardTitle>
      </CardHeader>
      <CardContent>
        {seasons.length === 0 ? (
          <div className="text-center py-8 text-dark-500 dark:text-dark-400">
            <p>No seasons yet. Click "Add Season" to create the first season.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {seasons.map((season, index) => (
              <div
                key={season.id}
                className="flex items-center gap-4 p-4 border border-dark-200 dark:border-dark-700 rounded-lg bg-dark-50 dark:bg-dark-800/50"
                draggable
              >
                <GripVertical className="h-6 w-6 text-dark-400 cursor-grab hover:text-dark-600 dark:hover:text-dark-300" />

                <div className="flex-1 min-w-0">
                  {editingId === season.id ? (
                    <div className="flex gap-2">
                      <Input
                        value={editTitle}
                        onChange={(e) => setEditTitle(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSaveEdit(season.id)}
                        placeholder="Season title (optional)"
                        className="flex-1"
                      />
                      <Button size="sm" variant="secondary" onClick={() => handleSaveEdit(season.id)}>
                        <Check className="h-4 w-4" />
                      </Button>
                      <Button size="sm" variant="ghost" onClick={handleCancelEdit}>
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  ) : (
                    <div className="flex items-center gap-3">
                      <span className="font-medium text-dark-900 dark:text-white">
                        Season {season.seasonNumber}
                      </span>
                      {season.title && (
                        <span className="text-dark-500 dark:text-dark-400">: {season.title}</span>
                      )}
                      <Button
                        variant="ghost"
                        size="icon"
                        className="ml-2"
                        onClick={() => handleEdit(season)}
                      >
                        <Edit2 className="h-4 w-4" />
                      </Button>
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-2 text-sm text-dark-500 dark:text-dark-400">
                  <span>{season.episodeCount} episodes</span>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-red-600 hover:text-red-700"
                    onClick={() => onRemoveSeason(season.id)}
                    disabled={isLoading}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}

        {!isLoading && seasons.length === 0 && (
          <div className="mt-4 flex gap-2">
            <Input
              value={newSeasonTitle}
              onChange={(e) => setNewSeasonTitle(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleAddSeason()}
              placeholder="Season title (optional)"
              className="flex-1"
            />
            <Button onClick={handleAddSeason}>
              <Plus className="h-4 w-4 mr-1" />
              Create Season 1
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
