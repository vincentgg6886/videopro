"use client"

import { useState } from "react"
import {
  Building2,
  Lock,
  Smartphone,
  Monitor,
  MonitorPlay,
} from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { WizardStepper } from "@/components/features/wizard/wizard-stepper"
import { WizardActions } from "@/components/features/wizard/wizard-actions"
import { cn } from "@/lib/utils"

const SCENES = [
  {
    id: "elevator",
    label: "Elevator Ad",
    description: "Best for: brand awareness, product launch",
    icon: Building2,
    available: true,
  },
  {
    id: "social",
    label: "Social Feed",
    description: "Coming Soon",
    icon: Smartphone,
    available: false,
  },
  {
    id: "preroll",
    label: "Pre-roll",
    description: "Coming Soon",
    icon: MonitorPlay,
    available: false,
  },
]

const DURATIONS = [
  { value: "15", label: "15s", subtitle: "Standard elevator ad" },
  { value: "30", label: "30s", subtitle: "Extended version" },
]

const RATIOS = [
  { value: "9:16", label: "9:16 Portrait", subtitle: "Elevator screens", icon: Smartphone },
  { value: "16:9", label: "16:9 Landscape", subtitle: "Large displays", icon: Monitor },
]

const STYLES = [
  {
    id: "premium",
    label: "Premium",
    description: "High-end, clean, sophisticated",
    gradient: "from-amber-900/40 to-zinc-900",
  },
  {
    id: "warm",
    label: "Warm & Friendly",
    description: "Approachable, lifestyle, emotional",
    gradient: "from-orange-900/40 to-zinc-900",
  },
  {
    id: "impact",
    label: "High Impact",
    description: "Strong visuals, fast-paced, promotional",
    gradient: "from-red-900/40 to-zinc-900",
  },
  {
    id: "tech",
    label: "Tech & Modern",
    description: "Futuristic, data-driven, professional",
    gradient: "from-blue-900/40 to-zinc-900",
  },
]

export default function SettingsPage() {
  const [scene, setScene] = useState("elevator")
  const [duration, setDuration] = useState("15")
  const [ratio, setRatio] = useState("9:16")
  const [style, setStyle] = useState("premium")

  return (
    <div className="mx-auto max-w-3xl">
      <WizardStepper currentStep="settings" />

      <h1 className="text-2xl font-bold">Ad Settings</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Configure your video ad specifications
      </p>

      {/* Scene */}
      <section className="mt-6">
        <h2 className="mb-3 text-sm font-semibold text-zinc-300">Ad Scene</h2>
        <div className="grid grid-cols-3 gap-3">
          {SCENES.map((s) => (
            <Card
              key={s.id}
              onClick={() => s.available && setScene(s.id)}
              className={cn(
                "cursor-pointer transition-colors",
                scene === s.id && s.available
                  ? "border-primary bg-primary/5"
                  : "",
                !s.available && "cursor-not-allowed opacity-50"
              )}
            >
              <CardContent className="flex flex-col items-center p-4 text-center">
                {s.available ? (
                  <s.icon className="h-8 w-8 text-zinc-400" />
                ) : (
                  <Lock className="h-8 w-8 text-zinc-600" />
                )}
                <p className="mt-2 text-sm font-medium">{s.label}</p>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  {s.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Duration + Ratio */}
      <div className="mt-6 grid grid-cols-2 gap-6">
        <section>
          <h2 className="mb-3 text-sm font-semibold text-zinc-300">Duration</h2>
          <div className="grid grid-cols-2 gap-3">
            {DURATIONS.map((d) => (
              <Card
                key={d.value}
                onClick={() => setDuration(d.value)}
                className={cn(
                  "cursor-pointer transition-colors",
                  duration === d.value ? "border-primary bg-primary/5" : ""
                )}
              >
                <CardContent className="p-4 text-center">
                  <p className="text-lg font-bold">{d.label}</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {d.subtitle}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section>
          <h2 className="mb-3 text-sm font-semibold text-zinc-300">
            Aspect Ratio
          </h2>
          <div className="grid grid-cols-2 gap-3">
            {RATIOS.map((r) => (
              <Card
                key={r.value}
                onClick={() => setRatio(r.value)}
                className={cn(
                  "cursor-pointer transition-colors",
                  ratio === r.value ? "border-primary bg-primary/5" : ""
                )}
              >
                <CardContent className="flex flex-col items-center p-4 text-center">
                  <r.icon className="h-6 w-6 text-zinc-400" />
                  <p className="mt-1.5 text-sm font-medium">{r.label}</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {r.subtitle}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </div>

      {/* Style */}
      <section className="mt-6">
        <h2 className="mb-1 text-sm font-semibold text-zinc-300">
          Style & Tone
        </h2>
        <p className="mb-3 text-xs text-muted-foreground">
          Choose the visual and emotional direction for your ad
        </p>
        <div className="grid grid-cols-2 gap-3">
          {STYLES.map((s) => (
            <Card
              key={s.id}
              onClick={() => setStyle(s.id)}
              className={cn(
                "cursor-pointer overflow-hidden transition-colors",
                style === s.id ? "border-primary bg-primary/5" : ""
              )}
            >
              <div
                className={cn(
                  "h-20 bg-gradient-to-br",
                  s.gradient
                )}
              />
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <div
                    className={cn(
                      "h-4 w-4 rounded-full border-2",
                      style === s.id
                        ? "border-primary bg-primary"
                        : "border-zinc-600"
                    )}
                  />
                  <p className="text-sm font-medium">{s.label}</p>
                </div>
                <p className="mt-1 pl-6 text-xs text-muted-foreground">
                  {s.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <WizardActions
        backHref="/projects/new/step/product"
        backLabel="Back"
        nextHref="/projects/new/step/character"
        nextLabel="Next: Character"
      />
    </div>
  )
}
