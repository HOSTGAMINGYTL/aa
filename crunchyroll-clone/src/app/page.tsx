import { Metadata } from 'next';
import { HeroCarousel } from '@/components/content/HeroCarousel';
import { SectionRow } from '@/components/content/SectionRow';
import { ContentCard } from '@/components/content/ContentCard';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';

export const metadata: Metadata = {
  title: 'AnimeStream - Watch Anime & Movies Online',
  description: 'Stream your favorite anime series and movies in HD. Watch subbed and dubbed content with multiple audio tracks and subtitles.',
};

// Mock data for demonstration
const heroItems = [
  {
    id: '1',
    slug: 'attack-on-titan',
    title: 'Attack on Titan',
    synopsis: 'Humanity fights for survival against giant humanoid Titans in this epic dark fantasy.',
    type: 'ANIME',
    maturityRating: 'TV-MA',
    releaseYear: 2013,
    bannerUrl: 'https://picsum.photos/seed/aot-banner/1920/1080',
    posterUrl: 'https://picsum.photos/seed/aot-poster/300/450',
    averageRating: 9.5,
    totalViews: 12500000,
  },
  {
    id: '2',
    slug: 'demon-slayer',
    title: 'Demon Slayer: Kimetsu no Yaiba',
    synopsis: 'A young boy becomes a demon slayer to save his sister and avenge his family.',
    type: 'ANIME',
    maturityRating: 'TV-14',
    releaseYear: 2019,
    bannerUrl: 'https://picsum.photos/seed/ds-banner/1920/1080',
    posterUrl: 'https://picsum.photos/seed/ds-poster/300/450',
    averageRating: 9.2,
    totalViews: 9800000,
  },
  {
    id: '3',
    slug: 'your-name',
    title: 'Your Name',
    synopsis: 'Two strangers find themselves linked in a bizarre way. A beautiful tale of fate and connection.',
    type: 'MOVIE',
    maturityRating: 'PG-13',
    releaseYear: 2016,
    bannerUrl: 'https://picsum.photos/seed/yn-banner/1920/1080',
    posterUrl: 'https://picsum.photos/seed/yn-poster/300/450',
    averageRating: 9.4,
    totalViews: 5200000,
  },
];

const trendingItems = [
  { id: '4', slug: 'jujutsu-kaisen', title: 'Jujutsu Kaisen', type: 'ANIME', maturityRating: 'TV-14', releaseYear: 2020, posterUrl: 'https://picsum.photos/seed/jjk/300/450', averageRating: 9.1, totalViews: 8500000, episodeCount: 24 },
  { id: '5', slug: 'spy-x-family', title: 'SPY×FAMILY', type: 'ANIME', maturityRating: 'TV-14', releaseYear: 2022, posterUrl: 'https://picsum.photos/seed/spy/300/450', averageRating: 9.0, totalViews: 7200000, episodeCount: 25 },
  { id: '6', slug: 'chainsaw-man', title: 'Chainsaw Man', type: 'ANIME', maturityRating: 'TV-MA', releaseYear: 2022, posterUrl: 'https://picsum.photos/seed/csm/300/450', averageRating: 8.9, totalViews: 6800000, episodeCount: 12 },
  { id: '7', slug: 'one-piece', title: 'One Piece', type: 'ANIME', maturityRating: 'TV-14', releaseYear: 1999, posterUrl: 'https://picsum.photos/seed/op/300/450', averageRating: 9.3, totalViews: 15000000, episodeCount: 1100 },
  { id: '8', slug: 'naruto', title: 'Naruto', type: 'ANIME', maturityRating: 'TV-14', releaseYear: 2002, posterUrl: 'https://picsum.photos/seed/naruto/300/450', averageRating: 9.0, totalViews: 11000000, episodeCount: 220 },
  { id: '9', slug: 'death-note', title: 'Death Note', type: 'ANIME', maturityRating: 'TV-14', releaseYear: 2006, posterUrl: 'https://picsum.photos/seed/dn/300/450', averageRating: 9.2, totalViews: 9500000, episodeCount: 37 },
  { id: '10', slug: 'my-hero-academia', title: 'My Hero Academia', type: 'ANIME', maturityRating: 'TV-14', releaseYear: 2016, posterUrl: 'https://picsum.photos/seed/mha/300/450', averageRating: 8.7, totalViews: 7800000, episodeCount: 138 },
  { id: '11', slug: 'fullmetal-alchemist', title: 'Fullmetal Alchemist: Brotherhood', type: 'ANIME', maturityRating: 'TV-14', releaseYear: 2009, posterUrl: 'https://picsum.photos/seed/fma/300/450', averageRating: 9.6, totalViews: 8900000, episodeCount: 64 },
  { id: '12', slug: 'hunter-x-hunter', title: 'Hunter x Hunter', type: 'ANIME', maturityRating: 'TV-14', releaseYear: 2011, posterUrl: 'https://picsum.photos/seed/hxh/300/450', averageRating: 9.5, totalViews: 7600000, episodeCount: 148 },
];

const newReleases = [
  { id: '13', slug: 'frieren', title: 'Frieren: Beyond Journey\'s End', type: 'ANIME', maturityRating: 'TV-14', releaseYear: 2023, posterUrl: 'https://picsum.photos/seed/frieren/300/450', averageRating: 9.3, totalViews: 3200000, episodeCount: 28 },
  { id: '14', slug: 'suzume', title: 'Suzume', type: 'MOVIE', maturityRating: 'PG-13', releaseYear: 2022, posterUrl: 'https://picsum.photos/seed/suzume/300/450', averageRating: 8.8, totalViews: 2800000 },
  { id: '15', slug: 'ocyberpunk', title: 'Cyberpunk: Edgerunners', type: 'ANIME', maturityRating: 'TV-MA', releaseYear: 2022, posterUrl: 'https://picsum.photos/seed/edgerunners/300/450', averageRating: 9.0, totalViews: 4100000, episodeCount: 10 },
  { id: '16', slug: 'bleach-tybw', title: 'Bleach: Thousand-Year Blood War', type: 'ANIME', maturityRating: 'TV-14', releaseYear: 2022, posterUrl: 'https://picsum.photos/seed/bleach/300/450', averageRating: 9.2, totalViews: 3500000, episodeCount: 26 },
  { id: '17', slug: 'mushoku-tensei', title: 'Mushoku Tensei', type: 'ANIME', maturityRating: 'TV-MA', releaseYear: 2021, posterUrl: 'https://picsum.photos/seed/mushoku/300/450', averageRating: 8.9, totalViews: 2900000, episodeCount: 23 },
  { id: '18', slug: 'ranking-of-kings', title: 'Ranking of Kings', type: 'ANIME', maturityRating: 'TV-14', releaseYear: 2021, posterUrl: 'https://picsum.photos/seed/rok/300/450', averageRating: 9.1, totalViews: 2400000, episodeCount: 23 },
];

const actionItems = [
  { id: '19', slug: 'one-punch-man', title: 'One Punch Man', type: 'ANIME', maturityRating: 'TV-14', releaseYear: 2015, posterUrl: 'https://picsum.photos/seed/opm/300/450', averageRating: 9.0, totalViews: 6500000, episodeCount: 24 },
  { id: '20', slug: 'mob-psycho', title: 'Mob Psycho 100', type: 'ANIME', maturityRating: 'TV-14', releaseYear: 2016, posterUrl: 'https://picsum.photos/seed/mp100/300/450', averageRating: 9.1, totalViews: 4200000, episodeCount: 37 },
  { id: '21', slug: 'fire-force', title: 'Fire Force', type: 'ANIME', maturityRating: 'TV-14', releaseYear: 2019, posterUrl: 'https://picsum.photos/seed/ff/300/450', averageRating: 8.3, totalViews: 2100000, episodeCount: 48 },
  { id: '22', slug: 'black-clover', title: 'Black Clover', type: 'ANIME', maturityRating: 'TV-14', releaseYear: 2017, posterUrl: 'https://picsum.photos/seed/bc/300/450', averageRating: 8.5, totalViews: 3800000, episodeCount: 170 },
  { id: '23', slug: 'fairy-tail', title: 'Fairy Tail', type: 'ANIME', maturityRating: 'TV-14', releaseYear: 2009, posterUrl: 'https://picsum.photos/seed/ft/300/450', averageRating: 8.4, totalViews: 3200000, episodeCount: 328 },
  { id: '24', slug: 'soul-eater', title: 'Soul Eater', type: 'ANIME', maturityRating: 'TV-14', releaseYear: 2008, posterUrl: 'https://picsum.photos/seed/se/300/450', averageRating: 8.6, totalViews: 1900000, episodeCount: 51 },
];

const romanceItems = [
  { id: '25', slug: 'horimiya', title: 'Horimiya', type: 'ANIME', maturityRating: 'TV-14', releaseYear: 2021, posterUrl: 'https://picsum.photos/seed/horimiya/300/450', averageRating: 8.8, totalViews: 2600000, episodeCount: 13 },
  { id: '26', slug: 'kaguya-sama', title: 'Kaguya-sama: Love is War', type: 'ANIME', maturityRating: 'TV-14', releaseYear: 2019, posterUrl: 'https://picsum.photos/seed/kaguya/300/450', averageRating: 9.0, totalViews: 3400000, episodeCount: 37 },
  { id: '27', slug: 'your-lie-in-april', title: 'Your Lie in April', type: 'ANIME', maturityRating: 'TV-14', releaseYear: 2014, posterUrl: 'https://picsum.photos/seed/ylia/300/450', averageRating: 9.1, totalViews: 2800000, episodeCount: 22 },
  { id: '28', slug: 'rascal-does-not-dream', title: 'Rascal Does Not Dream', type: 'ANIME', maturityRating: 'TV-14', releaseYear: 2018, posterUrl: 'https://picsum.photos/seed/rascal/300/450', averageRating: 8.9, totalViews: 2100000, episodeCount: 13 },
  { id: '29', slug: 'toradora', title: 'Toradora!', type: 'ANIME', maturityRating: 'TV-14', releaseYear: 2008, posterUrl: 'https://picsum.photos/seed/toradora/300/450', averageRating: 8.8, totalViews: 2300000, episodeCount: 25 },
  { id: '30', slug: 'kimi-no-na-wa', title: 'Kimi no Na wa', type: 'MOVIE', maturityRating: 'PG-13', releaseYear: 2016, posterUrl: 'https://picsum.photos/seed/knnw/300/450', averageRating: 9.4, totalViews: 5200000 },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-dark-50 dark:bg-dark-950">
      {/* Header */}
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
              <Link href="/search" className="text-sm font-medium text-dark-600 dark:text-dark-400 hover:text-primary-600 dark:hover:text-primary-400">Search</Link>
              <Link href="/schedule" className="text-sm font-medium text-dark-600 dark:text-dark-400 hover:text-primary-600 dark:hover:text-primary-400">Schedule</Link>
              <Link href="/news" className="text-sm font-medium text-dark-600 dark:text-dark-400 hover:text-primary-600 dark:hover:text-primary-400">News</Link>
            </nav>

            <div className="flex items-center gap-4">
              <div className="relative hidden sm:block">
                <input
                  type="search"
                  placeholder="Search anime, movies..."
                  className="w-64 pl-10 pr-4 py-2 rounded-full bg-dark-100 dark:bg-dark-800 border-0 text-sm text-dark-900 dark:text-white placeholder-dark-500 focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
                <svg className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-dark-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>

              <Button variant="ghost" size="icon" className="text-dark-600 dark:text-dark-400">
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>
              </Button>
              <Button variant="ghost" size="icon" className="text-dark-600 dark:text-dark-400">
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
              </Button>
              <Button variant="ghost" className="hidden sm:block">Sign In</Button>
              <Button className="hidden sm:block">Start Free Trial</Button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
        {/* Hero Carousel */}
        <HeroCarousel items={heroItems} />

        {/* Continue Watching - would be populated from user history */}
        {/* <SectionRow title="Continue Watching" items={continueWatching} variant="compact" /> */}

        {/* Trending Now */}
        <SectionRow
          title="Trending Now"
          items={trendingItems}
          href="/browse?sort=trending"
          onBookmark={(id) => console.log('Bookmark:', id)}
        />

        {/* New Releases */}
        <SectionRow
          title="New Releases"
          items={newReleases}
          href="/browse?sort=newest"
        />

        {/* Action */}
        <SectionRow
          title="Action & Adventure"
          items={actionItems}
          href="/browse?genre=action"
        />

        {/* Romance */}
        <SectionRow
          title="Romance & Drama"
          items={romanceItems}
          href="/browse?genre=romance"
        />

        {/* Movies */}
        <SectionRow
          title="Popular Movies"
          items={[
            { id: '31', slug: 'spirited-away', title: 'Spirited Away', type: 'MOVIE', maturityRating: 'PG', releaseYear: 2001, posterUrl: 'https://picsum.photos/seed/spirited/300/450', averageRating: 9.6, totalViews: 4500000 },
            { id: '32', slug: 'princess-mononoke', title: 'Princess Mononoke', type: 'MOVIE', maturityRating: 'PG-13', releaseYear: 1997, posterUrl: 'https://picsum.photos/seed/mononoke/300/450', averageRating: 9.4, totalViews: 3800000 },
            { id: '33', slug: 'howl-moving-castle', title: 'Howl\'s Moving Castle', type: 'MOVIE', maturityRating: 'PG', releaseYear: 2004, posterUrl: 'https://picsum.photos/seed/howl/300/450', averageRating: 9.3, totalViews: 3200000 },
            { id: '34', slug: 'weathering-with-you', title: 'Weathering with You', type: 'MOVIE', maturityRating: 'PG-13', releaseYear: 2019, posterUrl: 'https://picsum.photos/seed/wwy/300/450', averageRating: 8.7, totalViews: 2100000 },
            { id: '35', slug: 'a-silent-voice', title: 'A Silent Voice', type: 'MOVIE', maturityRating: 'PG-13', releaseYear: 2016, posterUrl: 'https://picsum.photos/seed/silent/300/450', averageRating: 9.2, totalViews: 2900000 },
            { id: '36', slug: 'the-boy-and-the-heron', title: 'The Boy and the Heron', type: 'MOVIE', maturityRating: 'PG-13', releaseYear: 2023, posterUrl: 'https://picsum.photos/seed/bah/300/450', averageRating: 8.9, totalViews: 1800000 },
          ]}
          variant="banner"
          href="/browse?type=movie"
        />

        {/* CTA Section */}
        <div className="relative rounded-2xl overflow-hidden bg-gradient-to-r from-primary-600 to-primary-700 p-8 md:p-12 text-center">
          <div className="relative z-10 max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Ready to start watching?</h2>
            <p className="text-white/80 text-lg mb-8">Join millions of fans streaming their favorite anime and movies in HD.</p>
            <Button size="lg" className="gap-2 bg-white text-primary-600 hover:bg-white/90 text-lg px-8 py-3">
              <ArrowRight className="h-5 w-5" />
              Start Free Trial
            </Button>
          </div>
          <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg viewBox=%220 0 100 100%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cpath d=%22M0 0h100v100H0z%22 fill=%22%23ffffff%22 fill-opacity=%220.03%22/%3E%3C/svg%3E')] opacity-50" />
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-dark-200 dark:border-dark-800 py-12 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="font-semibold text-dark-900 dark:text-white mb-4">Discover</h3>
              <ul className="space-y-2 text-sm text-dark-600 dark:text-dark-400">
                <li><Link href="/browse" className="hover:text-primary-600 dark:hover:text-primary-400">Browse All</Link></li>
                <li><Link href="/schedule" className="hover:text-primary-600 dark:hover:text-primary-400">Simulcast Schedule</Link></li>
                <li><Link href="/news" className="hover:text-primary-600 dark:hover:text-primary-400">News</Link></li>
                <li><Link href="/genres" className="hover:text-primary-600 dark:hover:text-primary-400">Genres</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-dark-900 dark:text-white mb-4">Support</h3>
              <ul className="space-y-2 text-sm text-dark-600 dark:text-dark-400">
                <li><Link href="/help" className="hover:text-primary-600 dark:hover:text-primary-400">Help Center</Link></li>
                <li><Link href="/contact" className="hover:text-primary-600 dark:hover:text-primary-400">Contact Us</Link></li>
                <li><Link href="/faq" className="hover:text-primary-600 dark:hover:text-primary-400">FAQ</Link></li>
                <li><Link href="/status" className="hover:text-primary-600 dark:hover:text-primary-400">System Status</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-dark-900 dark:text-white mb-4">Legal</h3>
              <ul className="space-y-2 text-sm text-dark-600 dark:text-dark-400">
                <li><Link href="/terms" className="hover:text-primary-600 dark:hover:text-primary-400">Terms of Use</Link></li>
                <li><Link href="/privacy" className="hover:text-primary-600 dark:hover:text-primary-400">Privacy Policy</Link></li>
                <li><Link href="/cookies" className="hover:text-primary-600 dark:hover:text-primary-400">Cookie Policy</Link></li>
                <li><Link href="/dmca" className="hover:text-primary-600 dark:hover:text-primary-400">DMCA</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-dark-900 dark:text-white mb-4">Company</h3>
              <ul className="space-y-2 text-sm text-dark-600 dark:text-dark-400">
                <li><Link href="/about" className="hover:text-primary-600 dark:hover:text-primary-400">About Us</Link></li>
                <li><Link href="/careers" className="hover:text-primary-600 dark:hover:text-primary-400">Careers</Link></li>
                <li><Link href="/press" className="hover:text-primary-600 dark:hover:text-primary-400">Press</Link></li>
                <li><Link href="/investors" className="hover:text-primary-600 dark:hover:text-primary-400">Investors</Link></li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-dark-200 dark:border-dark-800 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-dark-500 dark:text-dark-400">&copy; 2024 AnimeStream. All rights reserved.</p>
            <div className="flex items-center gap-4">
              <a href="#" className="text-dark-500 hover:text-primary-600 dark:hover:text-primary-400" aria-label="Twitter"><svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"/></svg></a>
              <a href="#" className="text-dark-500 hover:text-primary-600 dark:hover:text-primary-400" aria-label="Facebook"><svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/></svg></a>
              <a href="#" className="text-dark-500 hover:text-primary-600 dark:hover:text-primary-400" aria-label="Instagram"><svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg></a>
              <a href="#" className="text-dark-500 hover:text-primary-600 dark:hover:text-primary-400" aria-label="YouTube"><svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M23 4.5a2.5 2.5 0 00-4.88-.59c-.74-.27-1.43-.41-2.16-.41s-1.42.14-2.16.41A2.5 2.5 0 001 4.5v15a2.5 2.5 0 004.88.59c.74.27 1.43.41 2.16.41s1.42-.14 2.16-.41A2.5 2.5 0 0023 19.5v-15z"/><path d="M8 11l7 3.5-7 3.5z"/></svg></a>
              <a href="#" className="text-dark-500 hover:text-primary-600 dark:hover:text-primary-400" aria-label="Discord"><svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.317 4.37a19.791 19.791 0 00-4.885-1.515.074.074 0 00-.079.037c-.21.38-.444.864-.608 1.25a18.27 18.27 0 00-5.48 0 12.64 12.64 0 00-.617-1.25.077.077 0 00-.079-.037A19.736 19.736 0 003.675 4.37a.07.07 0 00-.032.027C.533 9.046-.32 13.58.099 18.057a.083.083 0 00.031.057 19.9 19.9 0 005.992 3.03.078.078 0 00.085-.028 14.09 14.09 0 00.714-1.178.076.076 0 01.085-.028 13.107 13.107 0 002.874 0 .077.077 0 01.085.028c.201.31.42.6.675.865a.075.075 0 00.084.028 19.839 19.839 0 006.007-3.03.077.077 0 00.032-.054c.418-4.535-.427-9.024-1.507-13.66a.061.061 0 00-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.419-2.157 2.419zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.419-2.157 2.419z"/></svg></a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
