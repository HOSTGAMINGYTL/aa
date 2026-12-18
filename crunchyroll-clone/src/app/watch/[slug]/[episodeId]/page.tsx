import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ContentDetail } from '@/components/content/ContentDetail';

interface PageProps {
  params: Promise<{ slug: string; episodeId: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug, episodeId } = await params;
  return {
    title: `Episode ${episodeId} - ${slug} | AnimeStream`,
    description: `Watch ${slug} Episode ${episodeId} online in HD`,
  };
}

export default async function WatchEpisodePage({ params }: PageProps) {
  const { slug, episodeId } = await params;

  // Mock content data - in real app, fetch from database with episode
  const content = {
    id: '1',
    slug,
    title: slug.split('-').map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(' '),
    synopsis: 'This is a sample synopsis for the content.',
    type: 'ANIME',
    status: 'PUBLISHED',
    maturityRating: 'TV-14',
    releaseYear: 2023,
    posterUrl: 'https://picsum.photos/seed/poster/300/450',
    bannerUrl: 'https://picsum.photos/seed/banner/1920/1080',
    averageRating: 9.0,
    totalViews: 1000000,
    genres: [{ name: 'Action', slug: 'action' }],
    tags: [],
    studios: [],
    seasons: [
      {
        id: 's1',
        seasonNumber: 1,
        title: 'Season 1',
        episodes: [
          { id: 'e1', episodeNumber: 1, title: 'Episode 1', synopsis: 'First episode', duration: 1440, hlsManifestUrl: 'https://example.com/ep1.m3u8', thumbnailUrls: ['https://picsum.photos/seed/ep1/320/180'], publishStatus: 'PUBLISHED', publishedAt: '2023-01-01', viewCount: 500000, subtitles: [], audioTracks: [] },
          { id: 'e2', episodeNumber: 2, title: 'Episode 2', synopsis: 'Second episode', duration: 1440, hlsManifestUrl: 'https://example.com/ep2.m3u8', thumbnailUrls: ['https://picsum.photos/seed/ep2/320/180'], publishStatus: 'PUBLISHED', publishedAt: '2023-01-08', viewCount: 480000, subtitles: [], audioTracks: [] },
        ],
      },
    ],
    createdAt: '2023-01-01',
  };

  const currentEpisode = content.seasons[0]?.episodes.find((e) => e.id === episodeId) || content.seasons[0]?.episodes[0];

  if (!content || !currentEpisode) {
    notFound();
  }

  return <ContentDetail content={content} currentEpisode={currentEpisode} />;
}
