import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Providers } from './providers';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata: Metadata = {
  title: 'AnimeStream - Watch Anime & Movies Online',
  description: 'Stream your favorite anime series and movies in HD. Watch subbed and dubbed content with multiple audio tracks and subtitles.',
  keywords: ['anime', 'streaming', 'movies', 'watch online', 'HD', 'subbed', 'dubbed'],
  authors: [{ name: 'AnimeStream' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://animestream.example.com',
    siteName: 'AnimeStream',
    title: 'AnimeStream - Watch Anime & Movies Online',
    description: 'Stream your favorite anime series and movies in HD.',
    images: [
      { url: '/og-image.png', width: 1200, height: 630, alt: 'AnimeStream' },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AnimeStream',
    description: 'Stream your favorite anime series and movies in HD.',
    images: ['/og-image.png'],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className={`${inter.variable} font-sans antialiased`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
