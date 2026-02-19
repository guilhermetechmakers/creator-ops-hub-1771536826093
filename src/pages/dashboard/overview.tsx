import { Link } from 'react-router-dom'
import {
  Calendar,
  PenSquare,
  FolderOpen,
  Search,
  TrendingUp,
  ArrowUpRight,
  Plus,
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'

const mockScheduled = [
  { id: '1', title: 'Instagram Reel - Product Launch', channel: 'instagram', time: 'Today 2pm' },
  { id: '2', title: 'X Thread - Announcement', channel: 'x', time: 'Tomorrow 10am' },
]

const mockResearch = [
  { id: '1', query: 'AI content trends 2025', confidence: 92 },
  { id: '2', query: 'Creator economy statistics', confidence: 88 },
]

const mockAssets = [
  { id: '1', name: 'hero-banner.png', type: 'image' },
  { id: '2', name: 'intro-video.mp4', type: 'video' },
]

const chartData = [
  { name: 'Mon', impressions: 1200 },
  { name: 'Tue', impressions: 1900 },
  { name: 'Wed', impressions: 1500 },
  { name: 'Thu', impressions: 2200 },
  { name: 'Fri', impressions: 1800 },
  { name: 'Sat', impressions: 2500 },
  { name: 'Sun', impressions: 2100 },
]

export function DashboardOverview() {
  return (
    <div className="space-y-8 animate-fade-in-up">
      <div>
        <h1 className="text-3xl font-bold">Overview</h1>
        <p className="mt-1 text-muted-foreground">
          Your single-pane operational view
        </p>
      </div>

      {/* Upgrade CTA */}
      <Card className="border-primary/20 bg-gradient-to-r from-primary/5 to-accent/5">
        <CardContent className="flex items-center justify-between p-6">
          <div>
            <h3 className="font-semibold">Upgrade to Pro</h3>
            <p className="text-sm text-muted-foreground">
              Unlock unlimited research credits and team collaboration
            </p>
          </div>
          <Button>Upgrade</Button>
        </CardContent>
      </Card>

      {/* Metric cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">
              Scheduled Today
            </CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-[rgb(16,185,129)]">+2</span> from yesterday
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Content Drafts</CardTitle>
            <PenSquare className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs text-muted-foreground">In progress</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Assets</CardTitle>
            <FolderOpen className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">48</div>
            <p className="text-xs text-muted-foreground">In library</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Research Jobs</CardTitle>
            <Search className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">24</div>
            <p className="text-xs text-muted-foreground">This month</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Impressions chart */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Impressions</CardTitle>
              <CardDescription>Last 7 days</CardDescription>
            </div>
            <TrendingUp className="h-5 w-5 text-[rgb(16,185,129)]" />
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={240}>
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorImpressions" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="rgb(43, 61, 255)" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="rgb(43, 61, 255)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis dataKey="name" className="text-xs" />
                <YAxis className="text-xs" />
                <Tooltip />
                <Area
                  type="monotone"
                  dataKey="impressions"
                  stroke="rgb(43, 61, 255)"
                  fillOpacity={1}
                  fill="url(#colorImpressions)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Scheduled posts */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Scheduled Posts</CardTitle>
              <CardDescription>Upcoming across channels</CardDescription>
            </div>
            <Button variant="ghost" size="sm" asChild>
              <Link to="/dashboard/calendar">
                View all
                <ArrowUpRight className="ml-1 h-4 w-4" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockScheduled.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between rounded-lg border p-3"
                >
                  <div>
                    <p className="font-medium">{item.title}</p>
                    <p className="text-sm text-muted-foreground">{item.time}</p>
                  </div>
                  <Badge variant="secondary">{item.channel}</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Recent Research */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Recent Research</CardTitle>
              <CardDescription>OpenClaw outputs</CardDescription>
            </div>
            <Button variant="ghost" size="sm" asChild>
              <Link to="/dashboard/research">
                View all
                <ArrowUpRight className="ml-1 h-4 w-4" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockResearch.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between rounded-lg border p-3"
                >
                  <p className="font-medium">{item.query}</p>
                  <Badge variant="success">{item.confidence}%</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Quick Create & Recent Assets */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Create</CardTitle>
            <CardDescription>Start a new content piece</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button className="w-full" asChild>
              <Link to="/dashboard/studio/new">
                <Plus className="mr-2 h-4 w-4" />
                New Content
              </Link>
            </Button>
            <div>
              <p className="mb-2 text-sm font-medium">Recent Assets</p>
              <div className="flex flex-wrap gap-2">
                {mockAssets.map((item) => (
                  <Link
                    key={item.id}
                    to={`/dashboard/library?asset=${item.id}`}
                    className="rounded-lg border px-3 py-2 text-sm hover:bg-muted"
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
