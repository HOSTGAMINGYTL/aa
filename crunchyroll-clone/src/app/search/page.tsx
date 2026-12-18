import { Metadata } from 'next';
import { Search, X } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { ContentGrid } from '@/components/content/ContentGrid';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';

export const metadata: Metadata = {
  title: 'Search - AnimeStream',
  description: 'Search for anime series and movies on AnimeStream',
};

const mockResults = [
  { id: '1', slug: 'attack-on-titan', title: 'Attack on Titan', type: 'ANIME', maturityRating: 'TV-MA', releaseYear: 2013, posterUrl: 'https://picsum.photos/seed/aot/300/450', averageRating: 9.5, totalViews: 12500000, episodeCount: 87 },
  { id: '2', slug: 'demon-slayer', title: 'Demon Slayer', type: 'ANIME', maturityRating: 'TV-14', releaseYear: 2019, posterUrl: 'https://picsum.photos/seed/ds/300/450', averageRating: 9.2, totalViews: 9800000, episodeCount: 44 },
  { id: '3', slug: 'your-name', title: 'Your Name', type: 'MOVIE', maturityRating: 'PG-13', releaseYear: 2016, posterUrl: 'https://picsum.photos/seed/yn/300/450', averageRating: 9.4, totalViews: 5200000 },
];

export default function SearchPage() {
  const searchParams = useSearchParams();
  const query = searchParams.get('q') || '';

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
              <Link href="/browse" className="text-sm font-medium text-dark-600 dark:text-dark-400 hover:text-primary-600 dark:hover:text-primary-400">Browse</Link>
              <Link href="/search" className="text-sm font-medium text-primary-600 dark:text-primary-400">Search</Link>
              <Link href="/schedule" className="text-sm font-medium text-dark-600 dark:text-dark-400 hover:text-primary-600 dark:hover:text-primary-400">Schedule</Link>
            </nav>
            <div className="flex items-center gap-4">
              <Button variant="ghost">Sign In</Button>
              <Button>Start Free Trial</Button>
            </div>
          </div>
        </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-dark-900 dark:text-white mb-4">Search</h1>

          <form className="relative max-w-2xl" action="/search" method="GET">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-dark-400" />
              <input
                type="search"
                name="q"
                value={query}
                placeholder="Search for anime, movies, characters..."
                className="w-full pl-12 pr-16 py-4 rounded-xl bg-white dark:bg-dark-900 border border-dark-200 dark:border-dark-700 text-lg text-dark-900 dark:text-white placeholder-dark-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
              {query && (
                <Button type="button" variant="ghost" size="icon" className="absolute right-2 top-1/2 -translate-y-1/2 text-dark-400 hover:text-dark-600">
                  <X className="h-5 w-5" />
                </Button>
              )}
              <Button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2" disabled={!query}>
                Search
              </Button>
            </div>
          </form>
        </div>

        {query && (
          <>
            <p className="text-dark-600 dark:text-dark-400 mb-6">
              Showing results for <span className="font-medium text-dark-900 dark:text-white">"{query}"</span>
            </p>

            {mockResults.length > 0 ? (
              <ContentGrid items={mockResults} />
            ) : (
              <div className="text-center py-16">
                <Search className="mx-auto h-16 w-16 text-dark-300 dark:text-dark-600 mb-4" />
                <h2 className="text-xl font-semibold text-dark-900 dark:text-white mb-2">No results found</h2>
                <p className="text-dark-500 dark:text-dark-400">Try adjusting your search terms</p>
              </div>
            )}
          </>
        )}

        {!query && (
          <div className="space-y-8">
            <section>
              <h2 className="text-xl font-bold text-dark-900 dark:text-white mb-4">Popular Searches</h2>
              <div className="flex flex-wrap gap-2">
                ['Attack on Titan', 'Demon Slayer', 'Jujutsu Kaisen', 'One Piece', 'Naruto', 'Spy x Family', 'Chainsaw Man', 'Frieren'].map((term) => (
                  <Button key={term} variant="outline" asChild className="h-10">
                    <Link href={`/search?q=${encodeURIComponent(term)}`}>{term}</Link>
                  </Button>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-xl font-bold text-dark-900 dark:text-white mb-4">Browse by Genre</h2>
              <div className="flex flex-wrap gap-2">
                ['Action', 'Adventure', 'Comedy', 'Drama', 'Fantasy', 'Horror', 'Mystery', 'Romance', 'Sci-Fi', 'Slice of Life', 'Sports', 'Supernatural'].map((genre) => (
                  <Button key={genre} variant="outline" asChild className="h-10">
                    <Link href={`/browse?genre=${genre.toLowerCase()}`}>{genre}</Link>
                  </Button>
                ))}
              </div>
            </section>
          </div>
        )}
      </main>

      <footer className="border-t border-dark-200 dark:border-dark-800 py-8 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-sm text-dark-500 dark:text-dark-400">
          &copy; 2024 AnimeStream. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
