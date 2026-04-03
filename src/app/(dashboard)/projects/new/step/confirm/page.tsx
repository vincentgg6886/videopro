import {
  ImageIcon,
  User,
  Settings2,
  Palette,
  Sparkles,
  Film,
} from "lucide-react"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { WizardStepper } from "@/components/features/wizard/wizard-stepper"
import Link from "next/link"

export default function ConfirmPage() {
  return (
    <div className="mx-auto max-w-3xl">
      <WizardStepper currentStep="confirm" />

      <h1 className="text-2xl font-bold">Review & Generate</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Review your settings before generating. You can go back to any step to
        make changes.
      </p>

      <div className="mt-6 space-y-3">
        {/* Product */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-3">
            <div className="flex items-center gap-2 text-sm font-semibold">
              <ImageIcon className="h-4 w-4 text-primary" />
              Product
            </div>
            <Link
              href="/projects/new/step/product"
              className="text-sm text-primary hover:underline"
            >
              Edit
            </Link>
          </CardHeader>
          <CardContent className="flex items-center gap-4 pt-0">
            <div className="flex h-16 w-16 items-center justify-center rounded-lg bg-gradient-to-br from-violet-800/50 to-indigo-900/50">
              <Film className="h-6 w-6 text-white/30" />
            </div>
            <div>
              <p className="font-semibold">XX Brightening Serum</p>
              <Badge
                variant="secondary"
                className="mt-1 bg-zinc-800 text-xs text-zinc-300"
              >
                Skincare / Serum
              </Badge>
              <div className="mt-1.5 flex gap-1.5">
                <Badge
                  variant="secondary"
                  className="bg-zinc-800 text-xs text-zinc-400"
                >
                  Niacinamide + Vitamin C
                </Badge>
                <Badge
                  variant="secondary"
                  className="bg-zinc-800 text-xs text-zinc-400"
                >
                  28-Day Brightening
                </Badge>
              </div>
              <p className="mt-1 text-xs text-muted-foreground">
                Target: Women 25-35
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Ad Settings */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-3">
            <div className="flex items-center gap-2 text-sm font-semibold">
              <Settings2 className="h-4 w-4 text-primary" />
              Ad Settings
            </div>
            <Link
              href="/projects/new/step/settings"
              className="text-sm text-primary hover:underline"
            >
              Edit
            </Link>
          </CardHeader>
          <CardContent className="grid grid-cols-4 gap-4 pt-0">
            <div>
              <p className="text-xs text-muted-foreground">Scene</p>
              <p className="mt-0.5 text-sm font-medium">Elevator Ad</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Duration</p>
              <p className="mt-0.5 text-sm font-medium">15 seconds</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Aspect Ratio</p>
              <p className="mt-0.5 text-sm font-medium">9:16 Portrait</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Style</p>
              <p className="mt-0.5 text-sm font-medium">Premium</p>
            </div>
          </CardContent>
        </Card>

        {/* Character */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-3">
            <div className="flex items-center gap-2 text-sm font-semibold">
              <User className="h-4 w-4 text-primary" />
              Character
            </div>
            <Link
              href="/projects/new/step/character"
              className="text-sm text-primary hover:underline"
            >
              Edit
            </Link>
          </CardHeader>
          <CardContent className="flex items-center gap-3 pt-0">
            <div className="flex h-14 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-violet-800/50 to-indigo-900/50">
              <User className="h-5 w-5 text-white/30" />
            </div>
            <p className="text-sm">
              Young Professional Female, 25-30, confident and natural
            </p>
          </CardContent>
        </Card>

        {/* Brand Elements */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-3">
            <div className="flex items-center gap-2 text-sm font-semibold">
              <Palette className="h-4 w-4 text-primary" />
              Brand Elements
            </div>
            <Link
              href="/projects/new/step/branding"
              className="text-sm text-primary hover:underline"
            >
              Edit
            </Link>
          </CardHeader>
          <CardContent className="grid grid-cols-4 gap-4 pt-0">
            <div>
              <p className="text-xs text-muted-foreground">Logo</p>
              <p className="mt-0.5 text-sm font-medium">Uploaded</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Colors</p>
              <div className="mt-1 flex gap-1">
                <div className="h-5 w-5 rounded-full bg-indigo-500" />
                <div className="h-5 w-5 rounded-full bg-violet-500" />
              </div>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Slogan</p>
              <p className="mt-0.5 text-sm text-zinc-500 italic">
                Not provided
              </p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Promo</p>
              <p className="mt-0.5 text-sm text-zinc-500 italic">
                Not provided
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Generation info */}
      <div className="mt-4 rounded-xl border-l-[3px] border-primary bg-primary/5 px-5 py-4">
        <div className="flex items-start gap-3">
          <Sparkles className="mt-0.5 h-5 w-5 text-primary" />
          <div>
            <p className="font-semibold">
              Estimated generation time: ~4 minutes
            </p>
            <p className="mt-0.5 text-sm text-muted-foreground">
              This will use 1 credit from your plan (38 remaining)
            </p>
            <p className="mt-0.5 text-sm text-muted-foreground">
              AI will generate a complete 15-second TVC ad with 5 shots,
              character consistency, voiceover, and background music.
            </p>
          </div>
        </div>
      </div>

      {/* Action bar */}
      <div className="sticky bottom-0 mt-8 flex items-center justify-between border-t border-border bg-background py-4">
        <Button variant="ghost" asChild>
          <Link href="/projects/new/step/branding">← Back</Link>
        </Button>
        <Button
          size="lg"
          className="bg-gradient-to-r from-indigo-500 to-violet-500 px-8 text-base hover:from-indigo-600 hover:to-violet-600"
        >
          <Sparkles className="mr-2 h-4 w-4" />
          Generate Video
        </Button>
      </div>
    </div>
  )
}
