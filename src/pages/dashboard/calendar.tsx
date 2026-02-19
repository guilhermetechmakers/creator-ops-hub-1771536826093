import { useState } from 'react'
import { ChevronLeft, ChevronRight, Instagram, Twitter, Youtube } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

const channels = [
  { id: 'instagram', name: 'Instagram', color: 'bg-pink-500', icon: Instagram },
  { id: 'x', name: 'X', color: 'bg-gray-900', icon: Twitter },
  { id: 'youtube', name: 'YouTube', color: 'bg-red-600', icon: Youtube },
]

const mockEvents = [
  { id: '1', title: 'Product Launch Reel', channel: 'instagram', date: '2025-02-19', time: '14:00' },
  { id: '2', title: 'Announcement Thread', channel: 'x', date: '2025-02-20', time: '10:00' },
  { id: '3', title: 'Tutorial Video', channel: 'youtube', date: '2025-02-22', time: '12:00' },
]

const daysInMonth = 28
const startDay = 3 // Wednesday

export function EditorialCalendarPage() {
  const [view, setView] = useState<'month' | 'week' | 'day'>('month')
  const [currentDate, setCurrentDate] = useState(new Date(2025, 1))

  const monthName = currentDate.toLocaleString('default', { month: 'long' })
  const year = currentDate.getFullYear()

  return (
    <div className="space-y-6 animate-fade-in-up">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold">Editorial Calendar</h1>
          <p className="mt-1 text-muted-foreground">
            Plan and schedule posts across Instagram, X, and YouTube
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            variant={view === 'month' ? 'secondary' : 'outline'}
            size="sm"
            onClick={() => setView('month')}
          >
            Month
          </Button>
          <Button
            variant={view === 'week' ? 'secondary' : 'outline'}
            size="sm"
            onClick={() => setView('week')}
          >
            Week
          </Button>
          <Button
            variant={view === 'day' ? 'secondary' : 'outline'}
            size="sm"
            onClick={() => setView('day')}
          >
            Day
          </Button>
        </div>
      </div>

      {/* Channel legend */}
      <div className="flex flex-wrap gap-4">
        {channels.map((ch) => {
          const Icon = ch.icon
          return (
            <div key={ch.id} className="flex items-center gap-2">
              <div className={cn('h-3 w-3 rounded-full', ch.color)} />
              <Icon className="h-4 w-4" />
              <span className="text-sm">{ch.name}</span>
            </div>
          )
        })}
      </div>

      {/* Calendar header */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>
            {monthName} {year}
          </CardTitle>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="icon"
              onClick={() =>
                setCurrentDate(
                  new Date(currentDate.getFullYear(), currentDate.getMonth() - 1)
                )
              }
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={() =>
                setCurrentDate(
                  new Date(currentDate.getFullYear(), currentDate.getMonth() + 1)
                )
              }
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-7 gap-2">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => (
              <div
                key={d}
                className="py-2 text-center text-sm font-medium text-muted-foreground"
              >
                {d}
              </div>
            ))}
            {Array.from({ length: startDay }).map((_, i) => (
              <div key={`empty-${i}`} />
            ))}
            {Array.from({ length: daysInMonth }).map((_, i) => {
              const day = i + 1
              const dayEvents = mockEvents.filter(
                (e) => e.date === `2025-02-${String(day).padStart(2, '0')}`
              )
              return (
                <div
                  key={day}
                  className="min-h-[80px] rounded-lg border p-2 transition-colors hover:bg-muted/50"
                >
                  <span className="text-sm font-medium">{day}</span>
                  <div className="mt-1 space-y-1">
                    {dayEvents.map((ev) => (
                      <div
                        key={ev.id}
                        className={cn(
                          'rounded px-2 py-1 text-xs',
                          channels.find((c) => c.id === ev.channel)?.color,
                          'text-white'
                        )}
                      >
                        {ev.title}
                      </div>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {/* Upcoming */}
      <Card>
        <CardHeader>
          <CardTitle>Upcoming</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
              {mockEvents.map((ev) => (
                <div
                  key={ev.id}
                  className="flex items-center justify-between rounded-lg border p-3"
                >
                  <div>
                    <p className="font-medium">{ev.title}</p>
                    <p className="text-sm text-muted-foreground">
                      {ev.date} at {ev.time}
                    </p>
                  </div>
                  <Badge>{ev.channel}</Badge>
                </div>
              ))}
            </div>
        </CardContent>
      </Card>
    </div>
  )
}
