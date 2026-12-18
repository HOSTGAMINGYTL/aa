import { ContentTable } from '@/components/admin/ContentTable';
import { Button } from '@/components/ui/Button';
import { Plus } from 'lucide-react';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';

const mockContent = [
  { id: '1', title: 'Attack on Titan', type: 'ANIME', status: 'PUBLISHED', releaseYear: 2013, totalViews: 12500000, averageRating: 9.5, posterUrl: 'https://picsum.photos/seed/aot/100/150', createdAt: '2023-01-01', updatedAt: '2024-01-15' },
  { id: '2', title: 'Demon Slayer', type: 'ANIME', status: 'PUBLISHED', releaseYear: 2019, totalViews: 9800000, averageRating: 9.2, posterUrl: 'https://picsum.photos/seed/ds/100/150', createdAt: '2023-01-01', updatedAt: '2024-01-14' },
  { id: '3', title: 'Your Name', type: 'MOVIE', status: 'PUBLISHED', releaseYear: 2016, totalViews: 5200000, averageRating: 9.4, posterUrl: 'https://picsum.photos/seed/yn/100/150', createdAt: '2023-01-01', updatedAt: '2024-01-13' },
  { id: '4', title: 'Jujutsu Kaisen S2', type: 'ANIME', status: 'REVIEW', releaseYear: 2023, totalViews: 0, averageRating: 0, posterUrl: 'https://picsum.photos/seed/jjk/100/150', createdAt: '2024-01-10', updatedAt: '2024-01-12' },
  { id: '5', title: 'Spy x Family', type: 'ANIME', status: 'DRAFT', releaseYear: 2022, totalViews: 0, averageRating: 0, posterUrl: 'https://picsum.photos/seed/spy/100/150', createdAt: '2024-01-08', updatedAt: '2024-01-11' },
];

export default function AdminContentPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-dark-900 dark:text-white">Content Management</h1>
          <p className="text-dark-600 dark:text-dark-400">Manage all anime series and movies</p>
        </div>
        <Button asChild>
          <Link href="/admin/content/new"><Plus className="h-4 w-4 mr-2" /> Add Content</Link>
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>All Content</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <ContentTable
            data={mockContent}
            onEdit={(id) => console.log('Edit:', id)}
            onDelete={(id) => console.log('Delete:', id)}
            onView={(id) => console.log('View:', id)}
            onDuplicate={(id) => console.log('Duplicate:', id)}
          />
        </CardContent>
      </Card>
    </div>
  );
}
