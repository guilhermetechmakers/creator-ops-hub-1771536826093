import { useState } from 'react'
import { Zap, ExternalLink, Download } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Label } from '@/components/ui/label'

const mockResearch = [
  { id: '1', query: 'AI content trends 2025', confidence: 92, sources: 12, createdAt: '2 hours ago' },
  { id: '2', query: 'Creator economy statistics', confidence: 88, sources: 8, createdAt: '1 day ago' },
  { id: '3', query: 'Instagram algorithm updates', confidence: 85, sources: 6, createdAt: '2 days ago' },
]

export function ResearchHubPage() {
  const [query, setQuery] = useState('')

  return (
    <div className="space-y-6 animate-fade-in-up">
      <div>
        <h1 className="text-3xl font-bold">Research Hub</h1>
        <p className="mt-1 text-muted-foreground">
          OpenClaw research outputs with traceability and citations
        </p>
      </div>

      {/* Trigger OpenClaw form */}
      <Card className="border-primary/20 bg-gradient-to-r from-primary/5 to-accent/5">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Zap className="h-5 w-5 text-primary" />
            New Research Job
          </CardTitle>
          <CardDescription>
            Configure query, domains, and depth. Results are cached and versioned.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="query">Research query</Label>
            <div className="flex gap-2">
              <Input
                id="query"
                placeholder="e.g. AI content trends 2025"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              <Button>Run OpenClaw</Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Research list */}
      <div>
        <h2 className="mb-4 text-xl font-semibold">Recent Research</h2>
        <div className="space-y-4">
          {mockResearch.map((item) => (
            <Card key={item.id} className="transition-all hover:shadow-card-hover">
              <CardHeader className="pb-2">
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-lg">{item.query}</CardTitle>
                    <CardDescription>
                      {item.sources} sources · {item.createdAt}
                    </CardDescription>
                  </div>
                  <Badge variant="success">{item.confidence}% confidence</Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  Summary: Key findings from web research with source citations...
                </p>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">
                    <ExternalLink className="mr-2 h-4 w-4" />
                    View sources
                  </Button>
                  <Button variant="outline" size="sm">
                    <Download className="mr-2 h-4 w-4" />
                    Download snapshot
                  </Button>
                  <Button variant="outline" size="sm">
                    Inject to editor
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
