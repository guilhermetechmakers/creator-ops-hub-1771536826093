import { useState } from 'react'
import { Search, Grid3X3, List, Upload, Image, FileText } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

const mockAssets = [
  { id: '1', name: 'hero-banner.png', type: 'image', size: '2.4 MB', updatedAt: '2 hours ago' },
  { id: '2', name: 'intro-video.mp4', type: 'video', size: '15 MB', updatedAt: '1 day ago' },
  { id: '3', name: 'brand-guide.pdf', type: 'document', size: '1.2 MB', updatedAt: '3 days ago' },
  { id: '4', name: 'thumbnail-v2.png', type: 'image', size: '890 KB', updatedAt: '1 week ago' },
]

export function FileLibraryPage() {
  const [view, setView] = useState<'grid' | 'list'>('grid')
  const [searchQuery, setSearchQuery] = useState('')

  const getIcon = (type: string) => {
    if (type === 'image') return Image
    if (type === 'document') return FileText
    return Image
  }

  return (
    <div className="space-y-6 animate-fade-in-up">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold">File Library</h1>
          <p className="mt-1 text-muted-foreground">
            Centralized asset management with versioning and usage tracking
          </p>
        </div>
        <Button>
          <Upload className="mr-2 h-4 w-4" />
          Upload
        </Button>
      </div>

      {/* Search & filters */}
      <Card>
        <CardContent className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search assets..."
              className="pl-9"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="flex gap-2">
            <Button
              variant={view === 'grid' ? 'secondary' : 'ghost'}
              size="icon"
              onClick={() => setView('grid')}
              aria-label="Grid view"
            >
              <Grid3X3 className="h-4 w-4" />
            </Button>
            <Button
              variant={view === 'list' ? 'secondary' : 'ghost'}
              size="icon"
              onClick={() => setView('list')}
              aria-label="List view"
            >
              <List className="h-4 w-4" />
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Upload area */}
      <div className="rounded-xl border-2 border-dashed border-muted-foreground/25 bg-muted/30 p-12 text-center transition-colors hover:border-primary/50 hover:bg-muted/50">
        <Upload className="mx-auto h-12 w-12 text-muted-foreground" />
        <p className="mt-2 font-medium">Drag and drop files here</p>
        <p className="text-sm text-muted-foreground">
          or click to browse. Supports images, videos, PDFs
        </p>
      </div>

      {/* Asset grid */}
      <div
        className={
          view === 'grid'
            ? 'grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4'
            : 'space-y-2'
        }
      >
        {mockAssets.map((asset) => {
          const Icon = getIcon(asset.type)
          return view === 'grid' ? (
            <Card
              key={asset.id}
              className="group cursor-pointer transition-all hover:shadow-card-hover"
            >
              <CardContent className="p-4">
                <div className="flex aspect-square items-center justify-center rounded-lg bg-muted">
                  <Icon className="h-16 w-16 text-muted-foreground" />
                </div>
                <div className="mt-3">
                  <p className="truncate font-medium">{asset.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {asset.size} · {asset.updatedAt}
                  </p>
                </div>
                <div className="mt-2 flex gap-2 opacity-0 transition-opacity group-hover:opacity-100">
                  <Button variant="ghost" size="sm">
                    Preview
                  </Button>
                  <Button variant="ghost" size="sm">
                    Attach
                  </Button>
                </div>
              </CardContent>
            </Card>
          ) : (
            <div
              key={asset.id}
              className="flex items-center justify-between rounded-lg border p-4 transition-colors hover:bg-muted/50"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-muted">
                  <Icon className="h-6 w-6 text-muted-foreground" />
                </div>
                <div>
                  <p className="font-medium">{asset.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {asset.size} · {asset.updatedAt}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant="secondary">{asset.type}</Badge>
                <Button variant="ghost" size="sm">
                  Preview
                </Button>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
