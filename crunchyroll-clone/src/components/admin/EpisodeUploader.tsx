'use client';

import { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload, X, CheckCircle, AlertCircle, Clock, FileVideo, FileText, Globe } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Progress } from '@/components/ui/Progress';
import { cn } from '@/lib/utils';

interface EpisodeFile {
  id: string;
  file: File;
  title: string;
  episodeNumber: number;
  seasonId: string;
  language: string;
  subtitleFile?: File;
  status: 'pending' | 'uploading' | 'processing' | 'ready' | 'error';
  progress: number;
  error?: string;
  assetId?: string;
}

interface EpisodeUploaderProps {
  contentId: string;
  seasons: { id: string; seasonNumber: number; title?: string }[];
  onComplete: (episodes: EpisodeFile[]) => void;
}

const LANGUAGES = [
  { value: 'ja', label: 'Japanese' },
  { value: 'en', label: 'English' },
  { value: 'es', label: 'Spanish' },
  { value: 'pt', label: 'Portuguese' },
  { value: 'fr', label: 'French' },
  { value: 'de', label: 'German' },
  { value: 'zh', label: 'Chinese' },
  { value: 'ko', label: 'Korean' },
];

export function EpisodeUploader({ contentId, seasons, onComplete }: EpisodeUploaderProps) {
  const [files, setFiles] = useState<EpisodeFile[]>([]);
  const [uploading, setUploading] = useState(false);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const videoFiles = acceptedFiles.filter((f) => f.type.startsWith('video/'));
    const subtitleFiles = acceptedFiles.filter((f) => f.type === 'text/vtt' || f.name.endsWith('.vtt') || f.name.endsWith('.srt'));

    const newEpisodes: EpisodeFile[] = videoFiles.map((file, index) => ({
      id: `${Date.now()}-${index}`,
      file,
      title: file.name.replace(/\.[^/.]+$/, ''),
      episodeNumber: files.length + index + 1,
      seasonId: seasons[0]?.id || '',
      language: 'ja',
      status: 'pending',
      progress: 0,
    }));

    setFiles((prev) => [...prev, ...newEpisodes]);
  }, [files.length, seasons]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'video/*': ['.mp4', '.mkv', '.webm', '.mov', '.avi'],
      'text/vtt': ['.vtt', '.srt'],
    },
    multiple: true,
    maxSize: 5 * 1024 * 1024 * 1024, // 5GB
  });

  const updateFile = (id: string, updates: Partial<EpisodeFile>) => {
    setFiles((prev) => prev.map((f) => (f.id === id ? { ...f, ...updates } : f)));
  };

  const removeFile = (id: string) => {
    setFiles((prev) => prev.filter((f) => f.id !== id));
  };

  const handleUpload = async () => {
    const pendingFiles = files.filter((f) => f.status === 'pending');
    if (pendingFiles.length === 0) return;

    setUploading(true);

    for (const episode of pendingFiles) {
      updateFile(episode.id, { status: 'uploading', progress: 0 });

      try {
        // Get signed upload URL from API
        const uploadRes = await fetch(`/api/admin/content/${contentId}/upload`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            filename: episode.file.name,
            contentType: episode.file.type,
            episodeNumber: episode.episodeNumber,
            seasonId: episode.seasonId,
          }),
        });

        const { uploadUrl, assetId } = await uploadRes.json();

        // Upload to S3/Mux
        await uploadToStorage(uploadUrl, episode.file, (progress) => {
          updateFile(episode.id, { progress: Math.round(progress * 100) });
        });

        updateFile(episode.id, { status: 'processing', assetId });

        // Poll for processing completion
        await pollProcessing(episode.id, assetId!);

        updateFile(episode.id, { status: 'ready', progress: 100 });
      } catch (error) {
        updateFile(episode.id, { status: 'error', error: 'Upload failed' });
      }
    }

    setUploading(false);
    onComplete(files.filter((f) => f.status === 'ready'));
  };

  const uploadToStorage = (url: string, file: File, onProgress: (p: number) => void): Promise<void> => {
    return new Promise((resolve, reject) => {
      const xhr = new XMLHttpRequest();
      xhr.upload.addEventListener('progress', (e) => {
        if (e.lengthComputable) onProgress(e.loaded / e.total);
      });
      xhr.addEventListener('load', () => {
        if (xhr.status >= 200 && xhr.status < 300) resolve();
        else reject(new Error('Upload failed'));
      });
      xhr.addEventListener('error', () => reject(new Error('Network error')));
      xhr.open('PUT', url);
      xhr.setRequestHeader('Content-Type', file.type);
      xhr.send(file);
    });
  };

  const pollProcessing = async (fileId: string, assetId: string) => {
    const maxAttempts = 60;
    let attempts = 0;

    while (attempts < maxAttempts) {
      await new Promise((r) => setTimeout(r, 10000));
      attempts++;

      try {
        const res = await fetch(`/api/admin/content/${contentId}/transcode`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ assetId, action: 'status' }),
        });
        const { status } = await res.json();

        if (status === 'ready') return;
        if (status === 'errored') throw new Error('Transcoding failed');
      } catch {
        throw new Error('Status check failed');
      }
    }
    throw new Error('Processing timeout');
  };

  const statusIcons = {
    pending: <Clock className="h-4 w-4 text-dark-400" />,
    uploading: <Upload className="h-4 w-4 text-primary-600 animate-spin" />,
    processing: <Clock className="h-4 w-4 text-yellow-600 animate-pulse" />,
    ready: <CheckCircle className="h-4 w-4 text-green-600" />,
    error: <AlertCircle className="h-4 w-4 text-red-600" />,
  };

  const statusLabels = {
    pending: 'Pending',
    uploading: 'Uploading',
    processing: 'Processing',
    ready: 'Ready',
    error: 'Error',
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            Episode Uploader
            <Badge variant={files.length > 0 ? 'default' : 'secondary'}>{files.length} files</Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div
            {...getRootProps()}
            className={cn(
              'relative rounded-lg border-2 border-dashed p-8 text-center transition-colors',
              isDragActive
                ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
                : 'border-dark-300 dark:border-dark-600 hover:border-primary-400'
            )}
          >
            <input {...getInputProps()} />
            <Upload className="mx-auto h-12 w-12 text-dark-400" />
            <p className="mt-2 text-lg font-medium text-dark-700 dark:text-dark-300">
              {isDragActive ? 'Drop video files here' : 'Drag & drop video files, or click to select'}
            </p>
            <p className="mt-1 text-sm text-dark-500">
              Supports MP4, MKV, WebM, MOV, AVI • Max 5GB per file
            </p>
            <p className="mt-1 text-sm text-dark-500">
              Also drop .vtt/.srt subtitle files to auto-match
            </p>
          </div>

          {files.length > 0 && (
            <div className="mt-6 space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="font-medium text-dark-900 dark:text-white">Upload Queue</h4>
                <Button onClick={handleUpload} disabled={uploading} loading={uploading}>
                  Upload All
                </Button>
              </div>

              <div className="space-y-3 max-h-96 overflow-y-auto">
                {files.map((episode) => (
                  <div key={episode.id} className="border border-dark-200 dark:border-dark-700 rounded-lg p-4">
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0">{statusIcons[episode.status]}</div>

                      <div className="flex-1 min-w-0 space-y-2">
                        <div className="flex items-center gap-2">
                          <FileVideo className="h-4 w-4 text-dark-400" />
                          <span className="font-medium truncate">{episode.file.name}</span>
                          <Badge variant="outline" className="text-xs">
                            {(episode.file.size / (1024 * 1024)).toFixed(1)} MB
                          </Badge>
                        </div>

                        <div className="grid gap-2 sm:grid-cols-3">
                          <Input
                            label="Episode Title"
                            value={episode.title}
                            onChange={(e) => updateFile(episode.id, { title: e.target.value })}
                            placeholder="Episode title"
                          />
                          <Select
                            label="Season"
                            options={seasons.map((s) => ({
                              value: s.id,
                              label: `Season ${s.seasonNumber}${s.title ? `: ${s.title}` : ''}`,
                            }))}
                            value={episode.seasonId}
                            onChange={(e) => updateFile(episode.id, { seasonId: e.target.value })}
                          />
                          <Select
                            label="Audio Language"
                            options={LANGUAGES}
                            value={episode.language}
                            onChange={(e) => updateFile(episode.id, { language: e.target.value })}
                          />
                        </div>

                        {episode.subtitleFile && (
                          <div className="flex items-center gap-2 text-sm text-dark-600 dark:text-dark-400">
                            <FileText className="h-4 w-4" />
                            <span>Subtitle: {episode.subtitleFile.name}</span>
                          </div>
                        )}

                        {episode.status === 'uploading' || episode.status === 'processing' ? (
                          <Progress value={episode.progress} />
                        ) : episode.status === 'error' ? (
                          <p className="text-sm text-red-600 dark:text-red-400 flex items-center gap-1">
                            <AlertCircle className="h-3 w-3" />
                            {episode.error}
                          </p>
                        ) : null}
                      </div>

                      <Button variant="ghost" size="icon" onClick={() => removeFile(episode.id)}>
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
