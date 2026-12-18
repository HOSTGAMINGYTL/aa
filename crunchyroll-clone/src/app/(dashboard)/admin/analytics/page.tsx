import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, BarChart, Bar } from 'recharts';
import { Users, Eye, Clock, TrendingUp } from 'lucide-react';

const userGrowth = [
  { month: 'Jan', users: 1200 },
  { month: 'Feb', users: 1900 },
  { month: 'Mar', users: 3200 },
  { month: 'Apr', users: 4800 },
  { month: 'May', users: 6500 },
  { month: 'Jun', users: 8200 },
  { month: 'Jul', users: 9800 },
  { month: 'Aug', users: 11200 },
  { month: 'Sep', users: 12800 },
  { month: 'Oct', users: 14200 },
  { month: 'Nov', users: 15500 },
  { month: 'Dec', users: 16800 },
];

const viewsData = [
  { day: 'Mon', views: 45000 },
  { day: 'Tue', views: 52000 },
  { day: 'Wed', views: 48000 },
  { day: 'Thu', views: 55000 },
  { day: 'Fri', views: 78000 },
  { day: 'Sat', views: 95000 },
  { day: 'Sun', views: 88000 },
];

const topContent = [
  { title: 'Attack on Titan', views: 1250000, type: 'ANIME' },
  { title: 'Demon Slayer', views: 9800000, type: 'ANIME' },
  { title: 'One Piece', views: 15000000, type: 'ANIME' },
  { title: 'Your Name', views: 5200000, type: 'MOVIE' },
  { title: 'Jujutsu Kaisen', views: 8500000, type: 'ANIME' },
  { title: 'Spy x Family', views: 7200000, type: 'ANIME' },
  { title: 'Spirited Away', views: 4500000, type: 'MOVIE' },
  { title: 'Chainsaw Man', views: 6800000, type: 'ANIME' },
];

const deviceData = [
  { name: 'Desktop', value: 45 },
  { name: 'Mobile', value: 38 },
  { name: 'TV', value: 12 },
  { name: 'Tablet', value: 5 },
];

export default function AdminAnalyticsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-dark-900 dark:text-white">Analytics</h1>
        <p className="text-dark-600 dark:text-dark-400">Platform performance and insights</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-dark-500 dark:text-dark-400">Total Users</p>
                <p className="text-3xl font-bold text-dark-900 dark:text-white">16,842</p>
                <p className="text-sm text-green-600 dark:text-green-400 mt-1">+12% from last month</p>
              </div>
              <div className="p-3 rounded-xl bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400">
                <Users className="h-6 w-6" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-dark-500 dark:text-dark-400">Total Views</p>
                <p className="text-3xl font-bold text-dark-900 dark:text-white">2.4M</p>
                <p className="text-sm text-green-600 dark:text-green-400 mt-1">+23% from last month</p>
              </div>
              <div className="p-3 rounded-xl bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400">
                <Eye className="h-6 w-6" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-dark-500 dark:text-dark-400">Avg. Watch Time</p>
                  <p className="text-3xl font-bold text-dark-900 dark:text-white">42m</p>
                  <p className="text-sm text-green-600 dark:text-green-400 mt-1">+5% from last month</p>
                </div>
                <div className="p-3 rounded-xl bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400">
                  <Clock className="h-6 w-6" />
                </div>
              </div>
            </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-dark-500 dark:text-dark-400">Completion Rate</p>
                <p className="text-3xl font-bold text-dark-900 dark:text-white">68%</p>
                <p className="text-sm text-green-600 dark:text-green-400 mt-1">+3% from last month</p>
              </div>
              <div className="p-3 rounded-xl bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400">
                <TrendingUp className="h-6 w-6" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>User Growth</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={userGrowth}>
                <defs>
                  <linearGradient id="colorUsers" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f97316" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#f97316" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" className="stroke-dark-200 dark:stroke-dark-700" />
                <XAxis dataKey="month" className="text-dark-500 dark:text-dark-400" />
                <YAxis className="text-dark-500 dark:text-dark-400" />
                <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px' }} />
                <Area type="monotone" dataKey="users" stroke="#f97316" strokeWidth={2} fillOpacity={1} fill="url(#colorUsers)" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Weekly Views</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={viewsData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-dark-200 dark:stroke-dark-700" />
                <XAxis dataKey="day" className="text-dark-500 dark:text-dark-400" />
                <YAxis className="text-dark-500 dark:text-dark-400" />
                <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px' }} />
                <Bar dataKey="views" fill="#f97316" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Top Content</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={topContent} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" className="stroke-dark-200 dark:stroke-dark-700" />
                <YAxis type="category" dataKey="title" width={140} className="text-dark-500 dark:text-dark-400" />
                <XAxis className="text-dark-500 dark:text-dark-400" />
                <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px' }} />
                <Bar dataKey="views" fill="#f97316" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Device Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <div className="flex items-center justify-center h-full">
                <div className="w-64">
                  {/* Pie chart would go here - simplified for now */}
                  <div className="space-y-3">
                    {deviceData.map((device) => (
                      <div key={device.name} className="flex items-center gap-3">
                        <div className="w-3 h-3 rounded-full bg-primary-500" style={{ opacity: device.value / 50 }} />
                        <span className="text-sm text-dark-600 dark:text-dark-400 w-24">{device.name}</span>
                        <span className="font-medium text-dark-900 dark:text-white">{device.value}%</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
