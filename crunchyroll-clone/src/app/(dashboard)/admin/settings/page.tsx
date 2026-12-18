import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Switch } from '@/components/ui/Switch';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/Tabs';
import { Save, Database, Video, Users, Shield, Globe } from 'lucide-react';
import toast from 'react-hot-toast';

export default function AdminSettingsPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-dark-900 dark:text-white">Settings</h1>
        <p className="text-dark-600 dark:text-dark-400">Configure platform settings</p>
      </div>

      <Tabs defaultValue="general" className="space-y-6">
        <TabsList>
          <TabsTrigger value="general">General</TabsTrigger>
          <TabsTrigger value="video">Video</TabsTrigger>
          <TabsTrigger value="auth">Authentication</TabsTrigger>
          <TabsTrigger value="security">Security</TabsTrigger>
          <TabsTrigger value="integrations">Integrations</TabsTrigger>
        </TabsList>

        <TabsContent value="general">
          <Card>
            <CardHeader>
              <CardTitle>General Settings</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-4 md:grid-cols-2">
                <Input label="Site Name" defaultValue="AnimeStream" />
                <Input label="Site URL" defaultValue="https://animestream.example.com" />
              </div>
              <Input label="Support Email" defaultValue="support@animestream.example.com" type="email" />
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-dark-900 dark:text-white">Maintenance Mode</p>
                  <p className="text-sm text-dark-500 dark:text-dark-400">Prevent non-admin users from accessing the site</p>
                </div>
                <Switch defaultChecked={false} />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-dark-900 dark:text-white">Allow Registrations</p>
                  <p className="text-sm text-dark-500 dark:text-dark-400">Enable new user signups</p>
                </div>
                <Switch defaultChecked={true} />
              </div>
              <Button><Save className="h-4 w-4 mr-2" /> Save Changes</Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="video">
          <Card>
            <CardHeader>
              <CardTitle>Video Settings</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-4 md:grid-cols-2">
                <Input label="Mux Token ID" type="password" placeholder="••••••••" />
                <Input label="Mux Token Secret" type="password" placeholder="••••••••" />
              </div>
              <Input label="Mux Webhook Secret" type="password" placeholder="••••••••" />
              <div className="grid gap-4 md:grid-cols-2">
                <Select
                  label="Default Encoding Tier"
                  options={[{ value: 'smart', label: 'Smart' }, { value: 'baseline', label: 'Baseline' }]}
                  defaultValue="smart"
                />
                <Select
                  label="Default Playback Policy"
                  options={[{ value: 'public', label: 'Public' }, { value: 'signed', label: 'Signed' }]}
                  defaultValue="public"
                />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-dark-900 dark:text-white">Enable DRM</p>
                  <p className="text-sm text-dark-500 dark:text-dark-400">Require Widevine/FairPlay for playback</p>
                </div>
                <Switch defaultChecked={false} />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-dark-900 dark:text-white">Auto-generate Thumbnails</p>
                  <p className="text-sm text-dark-500 dark:text-dark-400">Create sprite sheets for preview scrubbing</p>
                </div>
                <Switch defaultChecked={true} />
              </div>
              <Button><Save className="h-4 w-4 mr-2" /> Save Changes</Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="auth">
          <Card>
            <CardHeader>
              <CardTitle>Authentication</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <Input label="NextAuth Secret" type="password" placeholder="••••••••" />
              <Input label="NextAuth URL" defaultValue="https://animestream.example.com" />
              <div className="grid gap-4 md:grid-cols-2">
                <Input label="Google Client ID" placeholder="your-client-id" />
                <Input label="Google Client Secret" type="password" placeholder="••••••••" />
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <Input label="GitHub Client ID" placeholder="your-client-id" />
                <Input label="GitHub Client Secret" type="password" placeholder="••••••••" />
              </div>
              <Button><Save className="h-4 w-4 mr-2" /> Save Changes</Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="security">
          <Card>
            <CardHeader>
              <CardTitle>Security</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-dark-900 dark:text-white">Two-Factor Authentication</p>
                  <p className="text-sm text-dark-500 dark:text-dark-400">Require 2FA for admin accounts</p>
                </div>
                <Switch defaultChecked={true} />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-dark-900 dark:text-white">Session Timeout</p>
                  <p className="text-sm text-dark-500 dark:text-dark-400">Auto-logout after inactivity (minutes)</p>
                </div>
                <Input type="number" defaultValue="60" className="w-24" />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-dark-900 dark:text-white">Rate Limiting</p>
                  <p className="text-sm text-dark-500 dark:text-dark-400">Enable API rate limiting</p>
                </div>
                <Switch defaultChecked={true} />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-dark-900 dark:text-white">CORS Origins</p>
                  <p className="text-sm text-dark-500 dark:text-dark-400">Allowed origins for API requests</p>
                </div>
              </div>
              <Input placeholder="https://example.com" className="mb-2" />
              <Input placeholder="https://another.example.com" />
              <Button><Save className="h-4 w-4 mr-2" /> Save Changes</Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="integrations">
          <Card>
            <CardHeader>
              <CardTitle>Integrations</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-4 md:grid-cols-2">
                <Input label="S3 Endpoint" placeholder="https://bucket.s3.region.amazonaws.com" />
                <Input label="S3 Region" placeholder="us-east-1" />
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <Input label="S3 Access Key ID" placeholder="••••••••" />
                <Input label="S3 Secret Access Key" type="password" placeholder="••••••••" />
              </div>
              <Input label="S3 Bucket Name" placeholder="animestream-media" />
              <div className="grid gap-4 md:grid-cols-2">
                <Input label="Redis URL" placeholder="redis://localhost:6379" />
                <Input label="Algolia App ID" placeholder="your-app-id" />
              </div>
              <Input label="Algolia Admin Key" type="password" placeholder="••••••••" />
              <Input label="Algolia Search Key" type="password" placeholder="••••••••" />
              <Button><Save className="h-4 w-4 mr-2" /> Save Changes</Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
