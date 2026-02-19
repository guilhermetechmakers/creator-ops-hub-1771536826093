import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Search, Plus, Filter, MoreHorizontal } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

const mockContent = [
  { id: '1', title: 'Product Launch Announcement', status: 'draft', channel: 'instagram', updatedAt: '2 hours ago' },
  { id: '2', title: 'Weekly Thread - AI Trends', status: 'review', channel: 'x', updatedAt: '1 day ago' },
  { id: '3', title: 'YouTube Script - Tutorial', status: 'scheduled', channel: 'youtube', updatedAt: '2 days ago' },
  { id: '4', title: 'Reel Caption - Behind the Scenes', status: 'published', channel: 'instagram', updatedAt: '1 week ago' },
]

const statusVariants = {
  draft: 'secondary',
  review: 'warning',
  scheduled: 'default',
  published: 'success',
} as const

export function ContentStudioPage() {
  const [searchQuery, setSearchQuery] = useState('')

  return (
    <div className="space-y-6 animate-fade-in-up">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold">Content Studio</h1>
          <p className="mt-1 text-muted-foreground">
            Manage content items and briefs across projects
          </p>
        </div>
        <Button asChild>
          <Link to="/dashboard/studio/new">
            <Plus className="mr-2 h-4 w-4" />
            New Content
          </Link>
        </Button>
      </div>

      {/* Toolbar */}
      <Card>
        <CardContent className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search content..."
              className="pl-9"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <Button variant="outline">
            <Filter className="mr-2 h-4 w-4" />
            Filters
          </Button>
        </CardContent>
      </Card>

      {/* Content table/cards */}
      <div className="space-y-2">
        {mockContent.map((item) => (
          <Card key={item.id} className="transition-all hover:shadow-card-hover">
            <CardContent className="flex items-center justify-between p-4">
              <div className="flex flex-1 items-center gap-4">
                <div>
                  <Link
                    to={`/dashboard/studio/${item.id}`}
                    className="font-medium hover:underline"
                  >
                    {item.title}
                  </Link>
                  <p className="text-sm text-muted-foreground">
                    {item.updatedAt}
                  </p>
                </div>
                <Badge variant={statusVariants[item.status as keyof typeof statusVariants]}>{item.status}</Badge>
                <Badge variant="outline">{item.channel}</Badge>
              </div>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon">
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem>Edit</DropdownMenuItem>
                  <DropdownMenuItem>Duplicate</DropdownMenuItem>
                  <DropdownMenuItem>Schedule</DropdownMenuItem>
                  <DropdownMenuItem className="text-destructive">
                    Delete
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
