import { Metadata } from 'next';
import { SectionRow } from '@/components/content/SectionRow';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { Select } from '@/components/ui/Select';
import { Badge } from '@/components/ui/Badge';

export const metadata: Metadata = {
  title: 'Browse - AnimeStream',
  description: 'Browse all anime series and movies available on AnimeStream',
};

const allItems = [
  { id: '1', slug: 'attack-on-titan', title: 'Attack on Titan', type: 'ANIME', maturityRating: 'TV-MA', releaseYear: 2013, posterUrl: 'https://picsum.photos/seed/aot/300/450', averageRating: 9.5, totalViews: 12500000, episodeCount: 87 },
  { id: '2', slug: 'demon-slayer', title: 'Demon Slayer', type: 'ANIME', maturityRating: 'TV-14', releaseYear: 2019, posterUrl: 'https://picsum.photos/seed/ds/300/450', averageRating: 9.2, totalViews: 9800000, episodeCount: 44 },
  { id: '3', slug: 'jujutsu-kaisen', title: 'Jujutsu Kaisen', type: 'ANIME', maturityRating: 'TV-14', releaseYear: 2020, posterUrl: 'https://picsum.photos/seed/jjk/300/450', averageRating: 9.1, totalViews: 8500000, episodeCount: 24 },
  { id: '4', slug: 'spy-x-family', title: 'SPY×FAMILY', type: 'ANIME', maturityRating: 'TV-14', releaseYear: 2022, posterUrl: 'https://picsum.photos/seed/spy/300/450', averageRating: 9.0, totalViews: 7200000, episodeCount: 25 },
  { id: '5', slug: 'chainsaw-man', title: 'Chainsaw Man', type: 'ANIME', maturityRating: 'TV-MA', releaseYear: 2022, posterUrl: 'https://picsum.photos/seed/csm/300/450', averageRating: 8.9, totalViews: 6800000, episodeCount: 12 },
  { id: '6', slug: 'one-piece', title: 'One Piece', type: 'ANIME', maturityRating: 'TV-14', releaseYear: 1999, posterUrl: 'https://picsum.photos/seed/op/300/450', averageRating: 9.3, totalViews: 15000000, episodeCount: 1100 },
  { id: '7', slug: 'naruto', title: 'Naruto', type: 'ANIME', maturityRating: 'TV-14', releaseYear: 2002, posterUrl: 'https://picsum.photos/seed/naruto/300/450', averageRating: 9.0, totalViews: 11000000, episodeCount: 220 },
  { id: '8', slug: 'death-note', title: 'Death Note', type: 'ANIME', maturityRating: 'TV-14', releaseYear: 2006, posterUrl: 'https://picsum.photos/seed/dn/300/450', averageRating: 9.2, totalViews: 9500000, episodeCount: 37 },
  { id: '9', slug: 'your-name', title: 'Your Name', type: 'MOVIE', maturityRating: 'PG-13', releaseYear: 2016, posterUrl: 'https://picsum.photos/seed/yn/300/450', averageRating: 9.4, totalViews: 5200000 },
  { id: '10', slug: 'spirited-away', title: 'Spirited Away', type: 'MOVIE', maturityRating: 'PG', releaseYear: 2001, posterUrl: 'https://picsum.photos/seed/spirited/300/450', averageRating: 9.6, totalViews: 4500000 },
  { id: '11', slug: 'princess-mononoke', title: 'Princess Mononoke', type: 'MOVIE', maturityRating: 'PG-13', releaseYear: 1997, posterUrl: 'https://picsum.photos/seed/mononoke/300/450', averageRating: 9.4, totalViews: 3800000 },
  { id: '12', slug: 'frieren', title: 'Frieren', type: 'ANIME', maturityRating: 'TV-14', releaseYear: 2023, posterUrl: 'https://picsum.photos/seed/frieren/300/450', averageRating: 9.3, totalViews: 3200000, episodeCount: 28 },
];

const genres = ['All', 'Action', 'Adventure', 'Comedy', 'Drama', 'Fantasy', 'Horror', 'Mystery', 'Romance', 'Sci-Fi', 'Slice of Life', 'Sports', 'Supernatural', 'Thriller'];
const types = ['All', 'ANIME', 'MOVIE', 'OVA', 'SPECIAL'];
const years = ['All', '2024', '2023', '2022', '2021', '2020', '2019', '2018', '2017', '2016', '2015', '2010s', '2000s', '1990s', 'Classic'];
const sorts = ['Popular', 'Trending', 'Newest', 'Oldest', 'A-Z', 'Rating', 'Most Viewed'];

export default function BrowsePage() {
  return (
    <div className="min-h-screen bg-dark-50 dark:bg-dark-950">
      <header className="sticky top-0 z-50 bg-white/80 dark:bg-dark-950/80 backdrop-blur-lg border-b border-dark-200 dark:border-dark-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-primary-600 flex items-center justify-center">
                <span className="text-white font-bold text-lg">A</span>
              </div>
              <span className="text-xl font-bold text-dark-900 dark:text-white">AnimeStream</span>
            </Link>
            <nav className="hidden md:flex items-center gap-6">
              <Link href="/browse" className="text-sm font-medium text-primary-600 dark:text-primary-400">Browse</Link>
              <Link href="/search" className="text-sm font-medium text-dark-600 dark:text-dark-400 hover:text-primary-600 dark:hover:text-primary-400">Search</Link>
              <Link href="/schedule" className="text-sm font-medium text-dark-600 dark:text-dark-400 hover:text-primary-600 dark:hover:text-primary-400">Schedule</Link>
            </nav>
            <div className="flex items-center gap-4">
              <Button variant="ghost">Sign In</Button>
              <Button>Start Free Trial</Button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-dark-900 dark:text-white mb-2">Browse All Content</h1>
          <p className="text-dark-600 dark:text-dark-400">Discover anime series and movies</p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-4 mb-8 p-4 bg-white dark:bg-dark-900 rounded-xl border border-dark-200 dark:border-dark-800">
          <Select
            options={genres.map((g) => ({ value: g.toLowerCase(), label: g }))}
            value="all"
            placeholder="All Genres"
            className="w-40"
          />
          <Select
            options={types.map((t) => ({ value: t.toLowerCase(), label: t }))}
            value="all"
            placeholder="Type"
            className="w-36"
          />
          <Select
            options={years.map((y) => ({ value: y.toLowerCase(), label: y }))}
            value="all"
            placeholder="Year"
            className="w-36"
          />
          <Select
            options={sorts.map((s) => ({ value: s.toLowerCase(), label: s }))}
            value="popular"
            placeholder="Sort"
            className="w-36"
          />
          <div className="flex-1" />
          <div className="flex items-center gap-2 text-sm text-dark-500 dark:text-dark-400">
            <span>{allItems.length} titles</span>
          </div>
        </div>

        {/* Content Grid */}
        <SectionRow
          title=""
          items={allItems}
          showViewAll={false}
        />

        {/* Pagination */}
        <div className="flex items-center justify-center gap-2 mt-12">
          <Button variant="outline" size="icon" disabled><ChevronLeft className="h-5 w-5" /></Button>
          <Button variant="default" size="icon" className="w-10 h-10">1</Button>
          <Button variant="outline" size="icon" className="w-10 h-10">2</Button>
          <Button variant="outline" size="icon" className="w-10 h-10">3</Button>
          <span className="text-dark-400 px-2">...</span>
          <Button variant="outline" size="icon" className="w-10 h-10">12</Button>
          <Button variant="outline" size="icon"><ChevronRight className="h-5 w-5" /></Button>
        </div>
      </main>

      <footer className="border-t border-dark-200 dark:border-dark-800 py-8 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-sm text-dark-500 dark:text-dark-400">
          &copy; 2024 AnimeStream. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
