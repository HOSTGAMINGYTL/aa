import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { MoreVertical, Edit, Shield, UserCheck, UserX } from 'lucide-react';
import { Dropdown, DropdownItem } from '@/components/ui/Dropdown';
import { Avatar } from '@/components/ui/Avatar';
import { formatDate } from '@/lib/utils';

const mockUsers = [
  { id: '1', name: 'John Doe', email: 'john@example.com', role: 'USER', avatar: 'https://picsum.photos/seed/john/100/100', status: 'ACTIVE', createdAt: '2023-01-15', lastLogin: '2024-01-15' },
  { id: '2', name: 'Jane Smith', email: 'jane@example.com', role: 'USER', avatar: 'https://picsum.photos/seed/jane/100/100', status: 'ACTIVE', createdAt: '2023-02-20', lastLogin: '2024-01-14' },
  { id: '3', name: 'Admin User', email: 'admin@example.com', role: 'ADMIN', avatar: null, status: 'ACTIVE', createdAt: '2023-01-01', lastLogin: '2024-01-15' },
  { id: '4', name: 'Banned User', email: 'banned@example.com', role: 'USER', avatar: 'https://picsum.photos/seed/banned/100/100', status: 'BANNED', createdAt: '2023-03-10', lastLogin: '2024-01-01' },
  { id: '5', name: 'Alice Johnson', email: 'alice@example.com', role: 'USER', avatar: 'https://picsum.photos/seed/alice/100/100', status: 'ACTIVE', createdAt: '2023-04-05', lastLogin: '2024-01-13' },
  { id: '6', name: 'Bob Wilson', email: 'bob@example.com', role: 'USER', avatar: null, status: 'ACTIVE', createdAt: '2023-05-12', lastLogin: '2024-01-12' },
];

export default function AdminUsersPage() {
  const dropdownItems = (user: any): DropdownItem[] => [
    { label: 'Edit', icon: <Edit className="h-4 w-4" />, onClick: () => {} },
    { label: user.role === 'USER' ? 'Make Admin' : 'Remove Admin', icon: <Shield className="h-4 w-4" />, onClick: () => {} },
    { label: user.status === 'ACTIVE' ? 'Ban User' : 'Unban User', icon: user.status === 'ACTIVE' ? <UserX className="h-4 w-4" /> : <UserCheck className="h-4 w-4" />, onClick: () => {}, destructive: user.status === 'ACTIVE' },
    { label: 'Delete', icon: <Trash2 className="h-4 w-4" />, onClick: () => {}, destructive: true },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-dark-900 dark:text-white">User Management</h1>
          <p className="text-dark-600 dark:text-dark-400">Manage platform users and permissions</p>
        </div>
        <div className="flex gap-2">
          <Input placeholder="Search users..." className="w-64" leftIcon={<Search className="h-4 w-4" />} />
          <Select
            options={[
              { value: 'all', label: 'All Roles' },
              { value: 'USER', label: 'Users' },
              { value: 'ADMIN', label: 'Admins' },
              { value: 'SUPERADMIN', label: 'Super Admins' },
            ]}
            value="all"
            className="w-40"
          />
          <Select
            options={[
              { value: 'all', label: 'All Status' },
              { value: 'ACTIVE', label: 'Active' },
              { value: 'BANNED', label: 'Banned' },
            ]}
            value="all"
            className="w-40"
          />
        </div>
      </div>

      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-dark-200 dark:border-dark-700">
                  <th className="px-4 py-3 text-left text-xs font-medium text-dark-500 dark:text-dark-400 uppercase tracking-wider">User</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-dark-500 dark:text-dark-400 uppercase tracking-wider hidden md:table-cell">Role</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-dark-500 dark:text-dark-400 uppercase tracking-wider">Status</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-dark-500 dark:text-dark-400 uppercase tracking-wider hidden lg:table-cell">Joined</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-dark-500 dark:text-dark-400 uppercase tracking-wider hidden lg:table-cell">Last Login</th>
                  <th className="px-4 py-3 text-right text-xs font-medium text-dark-500 dark:text-dark-400 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-dark-200 dark:divide-dark-700">
                {mockUsers.map((user) => (
                  <tr key={user.id} className="hover:bg-dark-50 dark:hover:bg-dark-800/50">
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-3">
                        <Avatar src={user.avatar} name={user.name} size="sm" />
                        <div>
                          <p className="font-medium text-dark-900 dark:text-white">{user.name}</p>
                          <p className="text-sm text-dark-500 dark:text-dark-400">{user.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-4 hidden md:table-cell">
                      <Badge variant={user.role === 'ADMIN' || user.role === 'SUPERADMIN' ? 'default' : 'secondary'}>{user.role}</Badge>
                    </td>
                    <td className="px-4 py-4">
                      <Badge variant={user.status === 'ACTIVE' ? 'success' : 'destructive'}>{user.status}</Badge>
                    </td>
                    <td className="px-4 py-4 hidden lg:table-cell text-dark-500 dark:text-dark-400">{formatDate(user.createdAt)}</td>
                    <td className="px-4 py-4 hidden lg:table-cell text-dark-500 dark:text-dark-400">{formatDate(user.lastLogin)}</td>
                    <td className="px-4 py-4 text-right">
                      <Dropdown trigger={<Button variant="ghost" size="icon"><MoreVertical className="h-4 w-4" /></Button>} items={dropdownItems(user)} align="right" />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
