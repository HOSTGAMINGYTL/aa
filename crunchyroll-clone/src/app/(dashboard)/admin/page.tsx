import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Users, Film, Eye, TrendingUp, ArrowUpRight } from 'lucide-react';

const stats = [
  { label: 'Total Users', value: '12,345', change: '+12%', icon: Users, color: 'text-blue-600 bg-blue-100 dark:bg-blue-900/30' },
  { label: 'Total Content', value: '1,234', change: '+8%', icon: Film, color: 'text-purple-600 bg-purple-100 dark:bg-purple-900/30' },
  { label: 'Total Views', value: '2.4M', change: '+23%', icon: Eye, color: 'text-green-600 bg-green-100 dark:bg-green-900/30' },
  { label: 'Revenue', value: '$45,678', change: '+15%', icon: TrendingUp, color: 'text-orange-600 bg-orange-100 dark:bg-orange-900/30' },
];

const recentContent = [
  { id: '1', title: 'Attack on Titan Final Season', type: 'ANIME', status: 'PUBLISHED', views: 1250000, date: '2024-01-15' },
  { id: '2', title: 'Demon Slayer Movie', type: 'MOVIE', status: 'PUBLISHED', views: 890000, date: '2024-01-14' },
  { id: '3', title: 'Jujutsu Kaisen S2', type: 'ANIME', status: 'REVIEW', views: 0, date: '2024-01-13' },
  { id: '4', title: 'Spy x Family', type: 'ANIME', status: 'DRAFT', views: 0, date: '2024-01-12' },
  { id: '5', title: 'Your Name', type: 'MOVIE', status: 'PUBLISHED', views: 520000, date: '2024-01-11' },
];

export default function AdminDashboardPage() {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-dark-900 dark:text-white">Dashboard</h1>
          <p className="text-dark-600 dark:text-dark-400">Overview of your platform</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">Last 7 days</Button>
          <Button variant="outline">Last 30 days</Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-dark-500 dark:text-dark-400">{stat.label}</p>
                  <p className="text-3xl font-bold text-dark-900 dark:text-white mt-1">{stat.value}</p>
                  <div className="flex items-center gap-1 mt-2">
                    <span className="text-sm font-medium text-green-600 dark:text-green-400">{stat.change}</span>
                    <span className="text-sm text-dark-500 dark:text-dark-400">vs last month</span>
                    <ArrowUpRight className="h-3 w-3 text-green-600 dark:text-green-400" />
                  </div>
                </div>
                <div className={cn('p-3 rounded-xl', stat.color)}>
                  <stat.icon className="h-6 w-6" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Recent Content */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Content</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-dark-200 dark:border-dark-700">
                  <th className="px-4 py-3 text-left text-xs font-medium text-dark-500 dark:text-dark-400 uppercase tracking-wider">Content</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-dark-500 dark:text-dark-400 uppercase tracking-wider hidden md:table-cell">Type</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-dark-500 dark:text-dark-400 uppercase tracking-wider">Status</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-dark-500 dark:text-dark-400 uppercase tracking-wider hidden lg:table-cell">Views</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-dark-500 dark:text-dark-400 uppercase tracking-wider">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-dark-200 dark:divide-dark-700">
                {recentContent.map((item) => (
                  <tr key={item.id} className="hover:bg-dark-50 dark:hover:bg-dark-800/50">
                    <td className="px-4 py-4 font-medium text-dark-900 dark:text-white">{item.title}</td>
                    <td className="px-4 py-4 hidden md:table-cell">
                      <Badge variant={item.type === 'ANIME' ? 'default' : 'secondary'}>{item.type}</Badge>
                    </td>
                    <td className="px-4 py-4">
                      <Badge variant={
                        item.status === 'PUBLISHED' ? 'success' :
                        item.status === 'DRAFT' ? 'secondary' :
                        item.status === 'REVIEW' ? 'warning' : 'destructive'
                      }>{item.status}</Badge>
                    </td>
                    <td className="px-4 py-4 hidden lg:table-cell text-dark-500 dark:text-dark-400">{item.views.toLocaleString()}</td>
                    <td className="px-4 py-4 text-dark-500 dark:text-dark-400">{item.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <Button variant="outline" className="h-24 flex flex-col gap-2" asChild>
              <a href="/admin/content/new">
                <Film className="h-8 w-8 mx-auto" />
                <span>Add Content</span>
              </a>
            </Button>
            <Button variant="outline" className="h-24 flex flex-col gap-2" asChild>
              <a href="/admin/users">
                <Users className="h-8 w-8 mx-auto" />
                <span>Manage Users</span>
              </a>
            </Button>
            <Button variant="outline" className="h-24 flex flex-col gap-2" asChild>
              <a href="/admin/analytics">
                <TrendingUp className="h-8 w-8 mx-auto" />
                <span>View Analytics</span>
              </a>
            </Button>
            <Button variant="outline" className="h-24 flex flex-col gap-2" asChild>
              <a href="/admin/settings">
                <Settings className="h-8 w-8 mx-auto" />
                <span>Settings</span>
              </a>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
