import Link from "next/link"
import {
  Play,
  Upload,
  Settings,
  Sparkles,
  Brain,
  Wand2,
  Film,
  User,
  ImageIcon,
  PenTool,
  ArrowRight,
  Search,
  ChevronRight,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

const FEATURES = [
  {
    icon: Brain,
    title: "Industry KnowHow Built-In",
    description:
      "AI trained on proven TVC advertising structures and strategies",
  },
  {
    icon: Wand2,
    title: "One-Click Generation",
    description:
      "Upload a photo, configure settings, and let AI handle the rest",
  },
  {
    icon: Film,
    title: "Professional Storyboards",
    description:
      "AI creates shot-by-shot storyboards following TVC best practices",
  },
  {
    icon: User,
    title: "Consistent Characters",
    description:
      "AI-generated characters maintain consistency across all shots",
  },
  {
    icon: ImageIcon,
    title: "Smart Product Enhancement",
    description:
      "Auto background removal, enhancement, and multi-angle generation",
  },
  {
    icon: PenTool,
    title: "Edit & Iterate",
    description:
      "Regenerate individual shots, adjust scripts, swap music",
  },
]

const STEPS = [
  {
    number: "01",
    icon: Upload,
    title: "Upload Product Photo",
    description:
      "Snap a photo of your product — even a casual phone shot works perfectly",
  },
  {
    number: "02",
    icon: Settings,
    title: "Configure Ad Settings",
    description:
      "Choose duration, style, and character — AI recommends the best options",
  },
  {
    number: "03",
    icon: Play,
    title: "Get Your Video",
    description:
      "AI generates a complete TVC ad with storyboard, voiceover, and music",
  },
]

const PIPELINE_NODES = [
  "Product Photo",
  "AI Analysis",
  "Script & Storyboard",
  "Character Generation",
  "Video Generation",
  "Final TVC",
]

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Nav */}
      <nav className="sticky top-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-lg">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-violet-500">
              <Play className="h-4 w-4 fill-white text-white" />
            </div>
            <span className="text-lg font-bold">VideoPro</span>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="ghost" asChild>
              <Link href="/login">Login</Link>
            </Button>
            <Button
              className="bg-gradient-to-r from-indigo-500 to-violet-500"
              asChild
            >
              <Link href="/register">Get Started</Link>
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(99,102,241,0.08),transparent_70%)]" />
        <div className="mx-auto max-w-6xl px-6 pb-20 pt-24 text-center">
          <h1 className="mx-auto max-w-3xl text-5xl font-bold leading-tight tracking-tight">
            Upload a Product Photo.
            <br />
            <span className="bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent">
              Get a Professional TVC Ad.
            </span>
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-lg text-muted-foreground">
            AI-powered video ad generation with built-in advertising expertise.
            From product photo to broadcast-ready commercial in minutes.
          </p>
          <Button
            size="lg"
            className="mt-8 h-14 px-8 text-base bg-gradient-to-r from-indigo-500 to-violet-500 hover:from-indigo-600 hover:to-violet-600"
            asChild
          >
            <Link href="/register">
              <Sparkles className="mr-2 h-5 w-5" />
              Start Creating — Free
            </Link>
          </Button>
          <p className="mt-3 text-sm text-muted-foreground">
            No credit card required &middot; 3 free videos per month
          </p>

          {/* Hero mockup */}
          <div className="relative mx-auto mt-12 max-w-4xl">
            <div className="absolute -inset-4 rounded-2xl bg-gradient-to-r from-indigo-500/20 to-violet-500/20 blur-2xl" />
            <div className="relative overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900/90 shadow-2xl">
              <div className="flex items-center gap-1.5 border-b border-zinc-800 px-4 py-3">
                <div className="h-3 w-3 rounded-full bg-zinc-700" />
                <div className="h-3 w-3 rounded-full bg-zinc-700" />
                <div className="h-3 w-3 rounded-full bg-zinc-700" />
                <span className="ml-4 text-xs text-zinc-500">
                  VideoPro — Dashboard
                </span>
              </div>
              <div className="aspect-[16/9] bg-gradient-to-br from-zinc-900 via-indigo-950/30 to-violet-950/20 p-8">
                <div className="flex gap-6">
                  <div className="w-48 rounded-lg bg-zinc-800/50 p-4">
                    <div className="h-3 w-20 rounded bg-zinc-700" />
                    <div className="mt-4 space-y-2">
                      <div className="h-2 w-full rounded bg-indigo-500/30" />
                      <div className="h-2 w-full rounded bg-zinc-700/50" />
                      <div className="h-2 w-full rounded bg-zinc-700/50" />
                    </div>
                  </div>
                  <div className="flex-1 space-y-4">
                    <div className="flex gap-3">
                      {[1, 2, 3, 4].map((i) => (
                        <div
                          key={i}
                          className="flex-1 rounded-lg bg-zinc-800/50 p-3"
                        >
                          <div className="h-2 w-12 rounded bg-zinc-600" />
                          <div className="mt-2 h-5 w-8 rounded bg-zinc-500" />
                        </div>
                      ))}
                    </div>
                    <div className="grid grid-cols-3 gap-3">
                      {[1, 2, 3].map((i) => (
                        <div
                          key={i}
                          className="overflow-hidden rounded-lg bg-zinc-800/50"
                        >
                          <div
                            className={`aspect-video bg-gradient-to-br ${
                              i === 1
                                ? "from-violet-800/40"
                                : i === 2
                                  ? "from-amber-800/40"
                                  : "from-blue-800/40"
                            } to-transparent`}
                          />
                          <div className="p-2">
                            <div className="h-2 w-16 rounded bg-zinc-600" />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="border-t border-border/50 py-20">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-center text-3xl font-bold">
            Three Steps to Your TVC Ad
          </h2>
          <div className="mx-auto mt-1 h-1 w-24 rounded-full bg-gradient-to-r from-indigo-500 to-violet-500" />

          <div className="mt-12 grid grid-cols-3 gap-8">
            {STEPS.map((step, i) => (
              <div key={step.number} className="relative text-center">
                <span className="bg-gradient-to-br from-indigo-400 to-violet-400 bg-clip-text text-5xl font-bold text-transparent">
                  {step.number}
                </span>
                <div className="mx-auto mt-3 flex h-14 w-14 items-center justify-center rounded-xl bg-zinc-800">
                  <step.icon className="h-6 w-6 text-zinc-300" />
                </div>
                <h3 className="mt-4 text-lg font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {step.description}
                </p>
                {i < STEPS.length - 1 && (
                  <ChevronRight className="absolute -right-4 top-12 hidden h-5 w-5 text-zinc-600 lg:block" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Pipeline */}
      <section className="relative border-t border-border/50 py-20">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(99,102,241,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(99,102,241,0.02)_1px,transparent_1px)] bg-[size:64px_64px]" />
        <div className="relative mx-auto max-w-6xl px-6">
          <h2 className="text-center text-3xl font-bold">
            Powered by Advertising Intelligence
          </h2>
          <div className="mt-12 flex items-center justify-between">
            {PIPELINE_NODES.map((node, i) => (
              <div key={node} className="flex items-center">
                <div className="flex flex-col items-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-900">
                    <Search className="h-6 w-6 text-indigo-400" />
                  </div>
                  <p className="mt-2 max-w-[100px] text-center text-xs text-zinc-400">
                    {node}
                  </p>
                </div>
                {i < PIPELINE_NODES.length - 1 && (
                  <div className="mx-1 h-0.5 w-8 bg-gradient-to-r from-indigo-500/50 to-violet-500/50" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="border-t border-border/50 py-20">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-center text-3xl font-bold">
            Everything You Need to Create Ads
          </h2>
          <div className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-3">
            {FEATURES.map((feature) => (
              <Card key={feature.title} className="transition-colors hover:border-zinc-700">
                <CardContent className="p-6">
                  <feature.icon className="h-8 w-8 text-indigo-400" />
                  <h3 className="mt-3 font-semibold">{feature.title}</h3>
                  <p className="mt-1.5 text-sm text-muted-foreground">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-border/50">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <div className="rounded-2xl bg-gradient-to-br from-indigo-950/50 to-violet-950/50 px-12 py-16 text-center">
            <h2 className="text-3xl font-bold">
              Ready to Transform Your Ad Production?
            </h2>
            <p className="mx-auto mt-3 max-w-md text-muted-foreground">
              Start creating professional TVC ads in minutes, not weeks.
            </p>
            <Button
              size="lg"
              className="mt-8 h-14 px-10 text-base bg-gradient-to-r from-indigo-500 to-violet-500"
              asChild
            >
              <Link href="/register">
                Get Started Free
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <p className="mt-3 text-sm text-zinc-500">
              No credit card required &middot; 3 free videos per month
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/50 py-8">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 text-sm text-zinc-500">
          <div className="flex items-center gap-2">
            <div className="flex h-6 w-6 items-center justify-center rounded bg-gradient-to-br from-indigo-500 to-violet-500">
              <Play className="h-3 w-3 fill-white text-white" />
            </div>
            <span className="font-medium text-zinc-400">VideoPro</span>
          </div>
          <p>&copy; 2026 VideoPro. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="#" className="hover:text-zinc-300">
              Terms
            </Link>
            <Link href="#" className="hover:text-zinc-300">
              Privacy
            </Link>
            <Link href="#" className="hover:text-zinc-300">
              Contact
            </Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
