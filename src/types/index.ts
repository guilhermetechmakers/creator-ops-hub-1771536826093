export interface User {
  id: string
  email: string
  name?: string
  avatarUrl?: string
  emailVerified?: boolean
}

export interface Workspace {
  id: string
  name: string
  slug: string
  plan?: string
}

export interface ContentItem {
  id: string
  title: string
  status: 'draft' | 'review' | 'scheduled' | 'published'
  channel?: string
  assigneeId?: string
  dueDate?: string
  updatedAt: string
}

export interface Asset {
  id: string
  name: string
  type: string
  url: string
  thumbnailUrl?: string
  size?: number
  updatedAt: string
}

export interface ResearchItem {
  id: string
  query: string
  summary?: string
  confidence?: number
  sourcesCount: number
  createdAt: string
}

export interface ScheduledPost {
  id: string
  contentId: string
  title: string
  channel: string
  scheduledAt: string
  status: string
}
