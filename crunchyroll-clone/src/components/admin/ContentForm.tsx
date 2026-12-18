'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Upload, X, Video, Image, Tag, Calendar, Globe, BookOpen } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';
import { Select } from '@/components/ui/Select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { cn } from '@/lib/utils';

const contentSchema = z.object({
  title: z.string().min(1, 'Title is required').max(200),
  titleNative: z.string().max(200).optional(),
  synopsis: z.string().min(10, 'Synopsis must be at least 10 characters'),
  type: z.enum(['ANIME', 'MOVIE', 'OVA', 'SPECIAL']),
  maturityRating: z.string().min(1, 'Rating is required'),
  releaseYear: z.number().min(1900).max(new Date().getFullYear() + 2),
  genres: z.array(z.string()).min(1, 'At least one genre is required'),
  tags: z.array(z.string()).optional(),
  studios: z.array(z.string()).optional(),
  posterUrl: z.string().url('Valid poster URL required').optional().or(z.literal('')),
  bannerUrl: z.string().url('Valid banner URL required').optional().or(z.literal('')),
  trailerUrl: z.string().url('Valid trailer URL required').optional().or(z.literal('')),
});

type ContentFormData = z.infer<typeof contentSchema>;

const GENRES = [
  'Action', 'Adventure', 'Comedy', 'Drama', 'Fantasy', 'Horror',
  'Mystery', 'Romance', 'Sci-Fi', 'Slice of Life', 'Sports', 'Supernatural',
  'Thriller', 'Mecha', 'Music', 'Ecchi', 'Harem', 'Isekai',
];

const MATURITY_RATINGS = ['G', 'PG', 'PG-13', 'TV-14', 'TV-MA', 'R', 'NC-17'];

const CURRENT_YEAR = new Date().getFullYear();
const YEARS = Array.from({ length: CURRENT_YEAR - 1960 + 1 }, (_, i) => CURRENT_YEAR - i);

interface ContentFormProps {
  initialData?: Partial<ContentFormData>;
  onSubmit: (data: ContentFormData) => Promise<void>;
  isLoading?: boolean;
}

export function ContentForm({ initialData, onSubmit, isLoading }: ContentFormProps) {
  const [posterPreview, setPosterPreview] = useState<string | null>(initialData?.posterUrl || null);
  const [bannerPreview, setBannerPreview] = useState<string | null>(initialData?.bannerUrl || null);
  const [selectedGenres, setSelectedGenres] = useState<string[]>(initialData?.genres || []);
  const [selectedTags, setSelectedTags] = useState<string[]>(initialData?.tags || []);
  const [selectedStudios, setSelectedStudios] = useState<string[]>(initialData?.studios || []);
  const [customTag, setCustomTag] = useState('');
  const [customStudio, setCustomStudio] = useState('');

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<ContentFormData>({
    resolver: zodResolver(contentSchema),
    defaultValues: {
      title: '',
      titleNative: '',
      synopsis: '',
      type: 'ANIME',
      maturityRating: 'TV-14',
      releaseYear: CURRENT_YEAR,
      genres: [],
      tags: [],
      studios: [],
      posterUrl: '',
      bannerUrl: '',
      trailerUrl: '',
      ...initialData,
    },
  });

  const watchedGenres = watch('genres');
  const watchedType = watch('type');

  const handleGenreToggle = (genre: string) => {
    setSelectedGenres((prev) =>
      prev.includes(genre) ? prev.filter((g) => g !== genre) : [...prev, genre]
    );
  };

  const addTag = () => {
    if (customTag.trim() && !selectedTags.includes(customTag.trim())) {
      setSelectedTags((prev) => [...prev, customTag.trim()]);
      setCustomTag('');
    }
  };

  const addStudio = () => {
    if (customStudio.trim() && !selectedStudios.includes(customStudio.trim())) {
      setSelectedStudios((prev) => [...prev, customStudio.trim()]);
      setCustomStudio('');
    }
  };

  const handleImageUrlChange = (field: 'posterUrl' | 'bannerUrl', url: string) => {
    setValue(field, url);
    if (field === 'posterUrl') setPosterPreview(url);
    if (field === 'bannerUrl') setBannerPreview(url);
  };

  const handleSubmitForm = async (data: ContentFormData) => {
    await onSubmit({
      ...data,
      genres: selectedGenres,
      tags: selectedTags,
      studios: selectedStudios,
    });
  };

  return (
    <form onSubmit={handleSubmit(handleSubmitForm)} className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Basic Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Input
              label="Title *"
              error={errors.title?.message}
              {...register('title')}
              placeholder="Enter content title"
            />
            <Input
              label="Native Title"
              {...register('titleNative')}
              placeholder="Original language title (optional)"
            />
          </div>

          <Textarea
            label="Synopsis *"
            error={errors.synopsis?.message}
            {...register('synopsis')}
            rows={4}
            placeholder="Describe the content..."
          />

          <div className="grid gap-4 md:grid-cols-4">
            <Select
              label="Content Type *"
              options={[
                { value: 'ANIME', label: 'Anime Series' },
                { value: 'MOVIE', label: 'Movie' },
                { value: 'OVA', label: 'OVA' },
                { value: 'SPECIAL', label: 'Special' },
              ]}
              {...register('type')}
            />
            <Select
              label="Maturity Rating *"
              options={MATURITY_RATINGS.map((r) => ({ value: r, label: r }))}
              {...register('maturityRating')}
            />
            <Select
              label="Release Year *"
              options={YEARS.map((y) => ({ value: String(y), label: String(y) }))}
              {...register('releaseYear', { valueAsNumber: true })}
            />
            <Input
              label="Season/Episode Count"
              type="number"
              placeholder="Auto-calculated"
              disabled
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            Genres & Tags
            <Badge variant="outline">{selectedGenres.length} genres</Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2 mb-4">
            {GENRES.map((genre) => (
              <button
                key={genre}
                type="button"
                onClick={() => handleGenreToggle(genre)}
                className={cn(
                  'px-3 py-1.5 text-sm rounded-full border transition-colors',
                  selectedGenres.includes(genre)
                    ? 'bg-primary-600 border-primary-600 text-white'
                    : 'border-dark-300 text-dark-700 hover:border-primary-400 dark:border-dark-600 dark:text-dark-300'
                )}
              >
                {genre}
              </button>
            ))}
          </div>
          {errors.genres && (
            <p className="text-sm text-red-600 dark:text-red-400">{errors.genres.message}</p>
          )}

          <div className="grid gap-4 md:grid-cols-2 mt-6">
            <div>
              <label className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-2">Tags</label>
              <div className="flex flex-wrap gap-2 mb-2">
                {selectedTags.map((tag) => (
                  <Badge key={tag} variant="secondary" className="gap-1">
                    {tag}
                    <button type="button" onClick={() => setSelectedTags((t) => t.filter((t) => t !== tag))}>
                      <X className="h-3 w-3" />
                    </button>
                  </Badge>
                ))}
              </div>
              <div className="flex gap-2">
                <Input
                  value={customTag}
                  onChange={(e) => setCustomTag(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addTag())}
                  placeholder="Add custom tag..."
                  className="flex-1"
                />
                <Button type="button" variant="outline" size="sm" onClick={addTag}>
                  <Tag className="h-4 w-4" />
                </Button>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-2">Studios</label>
              <div className="flex flex-wrap gap-2 mb-2">
                {selectedStudios.map((studio) => (
                  <Badge key={studio} variant="outline" className="gap-1">
                    {studio}
                    <button type="button" onClick={() => setSelectedStudios((s) => s.filter((s) => s !== studio))}>
                      <X className="h-3 w-3" />
                    </button>
                  </Badge>
                ))}
              </div>
              <div className="flex gap-2">
                <Input
                  value={customStudio}
                  onChange={(e) => setCustomStudio(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addStudio())}
                  placeholder="Add studio..."
                  className="flex-1"
                />
                <Button type="button" variant="outline" size="sm" onClick={addStudio}>
                  <BookOpen className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Media Assets</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-2">Poster Image</label>
              <div className="relative aspect-[2/3] max-w-xs rounded-lg border-2 border-dashed border-dark-300 dark:border-dark-600 overflow-hidden">
                {posterPreview ? (
                  <>
                    <img src={posterPreview} alt="Poster preview" className="h-full w-full object-cover" />
                    <Button variant="ghost" size="icon" className="absolute top-2 right-2" type="button" onClick={() => handleImageUrlChange('posterUrl', '')}>
                      <X className="h-4 w-4" />
                    </Button>
                  </>
                ) : (
                  <div className="flex h-full items-center justify-center text-dark-400">
                    <Image className="h-8 w-8" />
                  </div>
                )}
              </div>
              <Input
                label="Poster URL"
                {...register('posterUrl')}
                onChange={(e) => handleImageUrlChange('posterUrl', e.target.value)}
                placeholder="https://example.com/poster.jpg"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-2">Banner Image</label>
              <div className="relative aspect-video max-w-xs rounded-lg border-2 border-dashed border-dark-300 dark:border-dark-600 overflow-hidden">
                {bannerPreview ? (
                  <>
                    <img src={bannerPreview} alt="Banner preview" className="h-full w-full object-cover" />
                    <Button variant="ghost" size="icon" className="absolute top-2 right-2" type="button" onClick={() => handleImageUrlChange('bannerUrl', '')}>
                      <X className="h-4 w-4" />
                    </Button>
                  </>
                ) : (
                  <div className="flex h-full items-center justify-center text-dark-400">
                    <Image className="h-8 w-8" />
                  </div>
                )}
              </div>
              <Input
                label="Banner URL"
                {...register('bannerUrl')}
                onChange={(e) => handleImageUrlChange('bannerUrl', e.target.value)}
                placeholder="https://example.com/banner.jpg"
              />
            </div>
          </div>

          <Input
            label="Trailer URL (YouTube/Vimeo)"
            {...register('trailerUrl')}
            placeholder="https://youtube.com/watch?v=..."
          />
        </CardContent>
      </Card>

      <div className="flex justify-end gap-4 pt-4 border-t border-dark-200 dark:border-dark-700">
        <Button type="button" variant="outline" onClick={() => window.history.back()}>
          Cancel
        </Button>
        <Button type="submit" loading={isLoading}>
          {initialData ? 'Update Content' : 'Create Content'}
        </Button>
      </div>
    </form>
  );
}
