import { Link } from 'react-router-dom'
import {
  FolderOpen,
  PenSquare,
  Calendar,
  Search,
  Zap,
  ArrowRight,
  Check,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const features = [
  {
    icon: FolderOpen,
    title: 'File Library',
    description:
      'Centralized asset management with tagged uploads, versioning, and usage tracking.',
  },
  {
    icon: PenSquare,
    title: 'Content Studio',
    description:
      'Draft, collaborate, and publish with channel-aware templates and briefs.',
  },
  {
    icon: Calendar,
    title: 'Editorial Calendar',
    description:
      'Plan and schedule Instagram, X, and YouTube with drag-and-drop workflows.',
  },
  {
    icon: Search,
    title: 'OpenClaw Research',
    description:
      'AI-powered research with citations, confidence scores, and traceability.',
  },
]

const useCases = [
  'Solo creators managing multi-platform content',
  'Small teams coordinating editorial workflows',
  'Agencies managing creator accounts',
  'Social strategists with research-first workflows',
]

export function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-accent/5" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent" />
        <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
          <div className="text-center animate-in fade-in-up">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Creator Ops Hub
              </span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
              The single-pane workspace for creators and teams. Centralize assets,
              research, planning, and AI-driven execution—from idea to published
              content.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button
                size="lg"
                className="min-w-[200px] bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary"
                asChild
              >
                <Link to="/signup">
                  Get Started
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link to="/login">Sign In</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Highlights */}
      <section className="relative py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-3xl font-bold tracking-tight">
            Everything you need in one workspace
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-muted-foreground">
            Strategy, research, files, and multi-platform execution—come together
            with auditability and traceability.
          </p>
          <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature, i) => {
              const Icon = feature.icon
              return (
                <div
                  key={feature.title}
                  className={cn(
                    'group rounded-2xl border bg-card p-6 transition-all duration-300 hover:shadow-card-hover hover:-translate-y-1',
                    'animate-fade-in-up'
                  )}
                  style={{ animationDelay: `${i * 0.1}s`, animationFillMode: 'both' } as React.CSSProperties}
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary/20">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 text-lg font-semibold">{feature.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {feature.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* OpenClaw CTA */}
      <section className="relative py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-3xl bg-gradient-to-r from-primary to-accent p-12 text-white shadow-xl">
            <div className="flex flex-col items-center gap-6 md:flex-row md:justify-between">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/20">
                  <Zap className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold">OpenClaw Research Agent</h3>
                  <p className="mt-1 text-white/90">
                    Research the web, summarize sources, and generate
                    platform-optimized content—all with traceability.
                  </p>
                </div>
              </div>
              <Button
                size="lg"
                variant="secondary"
                className="bg-white text-primary hover:bg-white/90"
                asChild
              >
                <Link to="/signup">Try it free</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-3xl font-bold tracking-tight">
            Built for creators and teams
          </h2>
          <div className="mt-12 flex flex-wrap justify-center gap-4">
            {useCases.map((useCase) => (
              <div
                key={useCase}
                className="flex items-center gap-2 rounded-full border bg-card px-6 py-3"
              >
                <Check className="h-5 w-5 text-primary" />
                <span>{useCase}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="border-t py-16">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold">Ready to streamline your workflow?</h2>
          <p className="mt-2 text-muted-foreground">
            Join creators and teams who ship content faster with Creator Ops Hub.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Button size="lg" asChild>
              <Link to="/signup">Get Started Free</Link>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <Link to="/login">Sign In</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} Creator Ops Hub. All rights reserved.
            </p>
            <div className="flex gap-6">
              <Link
                to="/privacy"
                className="text-sm text-muted-foreground hover:text-foreground"
              >
                Privacy
              </Link>
              <Link
                to="/terms"
                className="text-sm text-muted-foreground hover:text-foreground"
              >
                Terms
              </Link>
              <Link
                to="/help"
                className="text-sm text-muted-foreground hover:text-foreground"
              >
                Help
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
