'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ContentForm } from '@/components/admin/ContentForm';
import { SeasonManager } from '@/components/admin/SeasonManager';
import { EpisodeUploader } from '@/components/admin/EpisodeUploader';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/Tabs';
import toast from 'react-hot-toast';

const initialSeasons = [
  { id: 's1', seasonNumber: 1, title: '', episodeCount: 0 },
];

export default function NewContentPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<'details' | 'seasons' | 'episodes'>('details');
  const [seasons, setSeasons] = useState(initialSeasons);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [contentId, setContentId] = useState<string | null>(null);

  const handleContentSubmit = async (data: any) => {
    setIsSubmitting(true);
    try {
      const res = await fetch('/api/admin/content', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const result = await res.json();
      if (!res.ok) throw new Error(result.error || 'Failed to create content');
      setContentId(result.id);
      toast.success('Content created! Now add seasons and episodes.');
      setActiveTab('seasons');
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to create content');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleAddSeason = (seasonNumber: number, title?: string) => {
    const newSeason = {
      id: `s${Date.now()}`,
      seasonNumber,
      title,
      episodeCount: 0,
    };
    setSeasons((prev) => [...prev, newSeason]);
  };

  const handleRemoveSeason = (seasonId: string) => {
    setSeasons((prev) => prev.filter((s) => s.id !== seasonId));
  };

  const handleEpisodesComplete = (episodes: any[]) => {
    toast.success(`${episodes.length} episodes uploaded successfully!`);
    router.push('/admin/content');
  };

  if (!contentId) {
    return (
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-dark-900 dark:text-white">Add New Content</h1>
            <p className="text-dark-600 dark:text-dark-400">Fill in the basic information first</p>
          </div>
        </div>

        <Card>
          <CardContent className="p-6">
            <ContentForm onSubmit={handleContentSubmit} isLoading={isSubmitting} />
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-dark-900 dark:text-white">Add New Content</h1>
          <p className="text-dark-600 dark:text-dark-400">Content ID: {contentId}</p>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList>
          <TabsTrigger value="details">Details</TabsTrigger>
          <TabsTrigger value="seasons">Seasons</TabsTrigger>
          <TabsTrigger value="episodes">Episodes</TabsTrigger>
        </TabsList>

        <TabsContent value="details">
          <Card>
            <CardContent className="p-6">
              <ContentForm onSubmit={handleContentSubmit} isLoading={isSubmitting} />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="seasons">
          <SeasonManager
            seasons={seasons}
            onAddSeason={handleAddSeason}
            onRemoveSeason={handleRemoveSeason}
            onReorderSeasons={setSeasons}
          />
        </TabsContent>

        <TabsContent value="episodes">
          {seasons.length === 0 ? (
            <Card>
              <CardContent className="p-6 text-center text-dark-500">
                Please create at least one season first.
              </CardContent>
            </Card>
          ) : (
            <EpisodeUploader contentId={contentId} seasons={seasons} onComplete={handleEpisodesComplete} />
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
