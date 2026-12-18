import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ContentDetail } from '@/components/content/ContentDetail';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  // In real app, fetch content from database
  return {
    title: `${slug} | AnimeStream`,
    description: `Watch ${slug} online in HD`,
  };
}

export default async function WatchPage({ params }: PageProps) {
  const { slug } = await params;

  // Mock content data - in real app, fetch from database
  const content = {
    id: '1',
    slug,
    title: slug.split('-').map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(' '),
    synopsis: 'This is a sample synopsis for the content. In a real application, this would be fetched from the database.',
    type: 'ANIME',
    status: 'PUBLISHED',
    maturityRating: 'TV-14',
    releaseYear: 2023,
    posterUrl: 'https://picsum.photos/seed/poster/300/450',
    bannerUrl: 'https://picsum.photos/seed/banner/1920/1080',
    averageRating: 9.0,
    totalViews: 1000000,
    genres: [{ name: 'Action', slug: 'action' }, { name: 'Adventure', slug: 'adventure' }],
    tags: [{ name: 'Shounen', slug: 'shounen' }],
    studios: [{ name: 'Studio Example', slug: 'studio-example' }],
    seasons: [
      {
        id: 's1',
        seasonNumber: 1,
        title: 'Season 1',
        episodes: [
          { id: 'e1', episodeNumber: 1, title: 'Episode 1', synopsis: 'First episode', duration: 1440, hlsManifestUrl: 'https://example.com/ep1.m3u8', thumbnailUrls: ['https://picsum.photos/seed/ep1/320/180'], publishStatus: 'PUBLISHED', publishedAt: '2023-01-01', viewCount: 500000, subtitles: [{ language: 'en', label: 'English', vttUrl: 'https://example.com/ep1-en.vtt', isDefault: true }], audioTracks: [{ language: 'ja', label: 'Japanese', hlsUrl: 'https://example.com/ep1-ja.m3u8', isDefault: true }] },
          { id: 'e2', episodeNumber: 2, title: 'Episode 2', synopsis: 'Second episode', duration: 1440, hlsManifestUrl: 'https://example.com/ep2.m3u8', thumbnailUrls: ['https://picsum.photos/seed/ep2/320/180'], publishStatus: 'PUBLISHED', publishedAt: '2023-01-08', viewCount: 480000, subtitles: [{ language: 'en', label: 'English', vttUrl: 'https://example.com/ep2-en.vtt', isDefault: true }], audioTracks: [{ language: 'ja', label: 'Japanese', hlsUrl: 'https://example.com/ep2-ja.m3u8', isDefault: true }] },
        ],
      },
    ],
    createdAt: '2023-01-01',
  };

  if (!content) {
    notFound();
  }

  return <ContentDetail content={content} />;
}
