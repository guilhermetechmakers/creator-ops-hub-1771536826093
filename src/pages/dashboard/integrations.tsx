import { Plug, Plus, Check, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

const mockIntegrations = [
  { id: '1', name: 'Google', type: 'Gmail + Calendar', connected: true },
  { id: '2', name: 'Instagram', type: 'Publishing', connected: false },
  { id: '3', name: 'X (Twitter)', type: 'Publishing', connected: false },
  { id: '4', name: 'YouTube', type: 'Publishing', connected: false },
]

export function IntegrationsPage() {
  return (
    <div className="space-y-6 animate-fade-in-up">
      <div>
        <h1 className="text-3xl font-bold">Integrations</h1>
        <p className="mt-1 text-muted-foreground">
          Manage connected services and API keys
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {mockIntegrations.map((integration) => (
          <Card key={integration.id} className="transition-all hover:shadow-card-hover">
            <CardHeader className="flex flex-row items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-muted">
                  <Plug className="h-6 w-6 text-muted-foreground" />
                </div>
                <div>
                  <CardTitle>{integration.name}</CardTitle>
                  <CardDescription>{integration.type}</CardDescription>
                </div>
              </div>
              {integration.connected ? (
                <div className="flex items-center gap-2">
                  <Badge variant="success" className="gap-1">
                    <Check className="h-3 w-3" />
                    Connected
                  </Badge>
                  <Button variant="ghost" size="icon">
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                </div>
              ) : (
                <Button size="sm">
                  <Plus className="mr-2 h-4 w-4" />
                  Connect
                </Button>
              )}
            </CardHeader>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Developer API Keys</CardTitle>
          <CardDescription>
            Manage API keys for programmatic access
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button variant="outline">
            <Plus className="mr-2 h-4 w-4" />
            Create API Key
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
