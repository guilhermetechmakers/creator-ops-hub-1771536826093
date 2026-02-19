import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Save, History, Send, Image, Zap } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'

export function ContentEditorPage() {
  const [content, setContent] = useState('')
  const [title, setTitle] = useState('Untitled Content')
  const [status] = useState<'draft' | 'review' | 'scheduled' | 'published'>('draft')

  return (
    <div className="flex h-[calc(100vh-8rem)] gap-6 animate-fade-in-up">
      {/* Main editor */}
      <div className="flex-1 flex flex-col min-w-0">
        <div className="flex items-center justify-between gap-4 pb-4">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" asChild>
              <Link to="/dashboard/studio">← Back</Link>
            </Button>
            <Input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="text-lg font-semibold border-0 shadow-none focus-visible:ring-0 max-w-md"
            />
          </div>
          <div className="flex items-center gap-2">
            <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
              <span className="h-2 w-2 rounded-full bg-[rgb(16,185,129)]" />
              Saved
            </span>
            <Button variant="outline" size="sm">
              <History className="mr-2 h-4 w-4" />
              History
            </Button>
            <Badge>{status}</Badge>
            <Button size="sm">
              <Save className="mr-2 h-4 w-4" />
              Save
            </Button>
          </div>
        </div>

        <Card className="flex-1 flex flex-col min-h-0">
          <CardContent className="flex-1 p-6 overflow-auto">
            <textarea
              className="w-full h-full min-h-[400px] resize-none border-0 bg-transparent p-0 text-base focus:outline-none focus:ring-0"
              placeholder="Start writing..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
            />
          </CardContent>
        </Card>

        <div className="mt-4 flex gap-2">
          <Button variant="outline" size="sm">
            <Send className="mr-2 h-4 w-4" />
            Schedule
          </Button>
          <Button variant="outline" size="sm">
            Preview
          </Button>
        </div>
      </div>

      {/* Sidebar */}
      <div className="w-80 shrink-0 space-y-4">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Brief</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Add a content brief to guide your writing...
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Research</CardTitle>
          </CardHeader>
          <CardContent>
            <Button variant="outline" size="sm" className="w-full">
              <Zap className="mr-2 h-4 w-4" />
              Run OpenClaw
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Assets</CardTitle>
          </CardHeader>
          <CardContent>
            <Button variant="outline" size="sm" className="w-full">
              <Image className="mr-2 h-4 w-4" />
              Browse Library
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Templates</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Channel-specific templates
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
