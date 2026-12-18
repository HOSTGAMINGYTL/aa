'use client';

import { useState } from 'react';
import { Search, Filter, MoreVertical, Edit, Trash2, Eye, Copy } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Card, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Avatar } from '@/components/ui/Avatar';
import { Dropdown, DropdownItem } from '@/components/ui/Dropdown';
import { formatDate, formatNumber } from '@/lib/utils';
import { cn } from '@/lib/utils';

interface ContentItem {
  id: string;
  title: string;
  type: string;
  status: string;
  releaseYear: number;
  totalViews: number;
  averageRating: number;
  posterUrl: string;
  createdAt: string;
  updatedAt: string;
}

interface ContentTableProps {
  data: ContentItem[];
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
  onView: (id: string) => void;
  onDuplicate: (id: string) => void;
  isLoading?: boolean;
}

export function ContentTable({ data, onEdit, onDelete, onView, onDuplicate, isLoading }: ContentTableProps) {
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');

  const filteredData = data.filter((item) => {
    const matchesSearch = item.title.toLowerCase().includes(search.toLowerCase());
    const matchesType = typeFilter === 'all' || item.type === typeFilter;
    const matchesStatus = statusFilter === 'all' || item.status === statusFilter;
    return matchesSearch && matchesType && matchesStatus;
  });

  const statusBadges: Record<string, 'default' | 'secondary' | 'destructive' | 'outline' | 'success' | 'warning'> = {
    PUBLISHED: 'success',
    DRAFT: 'secondary',
    REVIEW: 'warning',
    SCHEDULED: 'default',
    ARCHIVED: 'destructive',
  };

  const typeBadges: Record<string, 'default' | 'secondary' | 'destructive' | 'outline' | 'success' | 'warning'> = {
    ANIME: 'default',
    MOVIE: 'secondary',
    OVA: 'outline',
    SPECIAL: 'warning',
  };

  const dropdownItems = (item: ContentItem): DropdownItem[] => [
    { label: 'View', icon: <Eye className="h-4 w-4" />, onClick: () => onView(item.id) },
    { label: 'Edit', icon: <Edit className="h-4 w-4" />, onClick: () => onEdit(item.id) },
    { label: 'Duplicate', icon: <Copy className="h-4 w-4" />, onClick: () => onDuplicate(item.id) },
    { label: 'Delete', icon: <Trash2 className="h-4 w-4" />, onClick: () => onDelete(item.id), destructive: true },
  ];

  if (isLoading) {
    return (
      <Card>
        <CardContent>
          <div className="space-y-4">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="flex items-center gap-4 p-4 animate-pulse">
                <div className="h-16 w-11 bg-dark-200 dark:bg-dark-700 rounded" />
                <div className="flex-1 space-y-2">
                  <div className="h-4 w-3/4 bg-dark-200 dark:bg-dark-700 rounded" />
                  <div className="h-3 w-1/2 bg-dark-200 dark:bg-dark-700 rounded" />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardContent className="p-0">
        <div className="border-b border-dark-200 dark:border-dark-700 p-4 flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-dark-400" />
            <Input
              placeholder="Search content..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="flex gap-2">
            <Select
              options={[
                { value: 'all', label: 'All Types' },
                { value: 'ANIME', label: 'Anime' },
                { value: 'MOVIE', label: 'Movie' },
                { value: 'OVA', label: 'OVA' },
                { value: 'SPECIAL', label: 'Special' },
              ]}
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="w-40"
            />
            <Select
              options={[
                { value: 'all', label: 'All Status' },
                { value: 'PUBLISHED', label: 'Published' },
                { value: 'DRAFT', label: 'Draft' },
                { value: 'REVIEW', label: 'In Review' },
                { value: 'SCHEDULED', label: 'Scheduled' },
                { value: 'ARCHIVED', label: 'Archived' },
              ]}
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-40"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-dark-200 dark:border-dark-700">
                <th className="px-4 py-3 text-left text-xs font-medium text-dark-500 dark:text-dark-400 uppercase tracking-wider">Content</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-dark-500 dark:text-dark-400 uppercase tracking-wider hidden md:table-cell">Type</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-dark-500 dark:text-dark-400 uppercase tracking-wider hidden lg:table-cell">Status</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-dark-500 dark:text-dark-400 uppercase tracking-wider hidden lg:table-cell">Year</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-dark-500 dark:text-dark-400 uppercase tracking-wider hidden xl:table-cell">Views</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-dark-500 dark:text-dark-400 uppercase tracking-wider hidden xl:table-cell">Rating</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-dark-500 dark:text-dark-400 uppercase tracking-wider">Updated</th>
                <th className="px-4 py-3 text-right text-xs font-medium text-dark-500 dark:text-dark-400 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-dark-200 dark:divide-dark-700">
              {filteredData.length === 0 ? (
                <tr>
                  <td colSpan={8} className="px-4 py-12 text-center text-dark-500 dark:text-dark-400">
                    {search || typeFilter !== 'all' || statusFilter !== 'all'
                      ? 'No content matches your filters'
                      : 'No content yet. Create your first title!'}
                  </td>
                </tr>
              ) : (
                filteredData.map((item) => (
                  <tr key={item.id} className="hover:bg-dark-50 dark:hover:bg-dark-800/50">
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-3">
                        <Avatar src={item.posterUrl} size="sm" shape="rectangular" className="rounded" />
                        <div>
                          <p className="font-medium text-dark-900 dark:text-white truncate max-w-xs">{item.title}</p>
                          <p className="text-xs text-dark-500 dark:text-dark-400">{item.id.slice(0, 8)}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 hidden md:table-cell">
                      <Badge variant={typeBadges[item.type] || 'outline'}>{item.type}</Badge>
                    </td>
                    <td className="px-4 py-3 hidden lg:table-cell">
                      <Badge variant={statusBadges[item.status] || 'outline'}>{item.status}</Badge>
                    </td>
                    <td className="px-4 py-3 hidden lg:table-cell text-dark-500 dark:text-dark-400">{item.releaseYear}</td>
                    <td className="px-4 py-3 hidden xl:table-cell text-dark-500 dark:text-dark-400">{formatNumber(item.totalViews)}</td>
                    <td className="px-4 py-3 hidden xl:table-cell text-dark-500 dark:text-dark-400">{item.averageRating?.toFixed(1) || '—'}</td>
                    <td className="px-4 py-3 text-dark-500 dark:text-dark-400 text-sm">{formatDate(item.updatedAt)}</td>
                    <td className="px-4 py-3 text-right">
                      <Dropdown trigger={<Button variant="ghost" size="icon"><MoreVertical className="h-4 w-4" /></Button>} items={dropdownItems(item)} />
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {filteredData.length > 0 && (
          <div className="border-t border-dark-200 dark:border-dark-700 p-4 flex items-center justify-between">
            <p className="text-sm text-dark-500 dark:text-dark-400">
              Showing {filteredData.length} of {data.length} content items
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
