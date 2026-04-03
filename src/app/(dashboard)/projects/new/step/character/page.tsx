"use client"

import { useState } from "react"
import { RefreshCw, User, Loader2 } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { WizardStepper } from "@/components/features/wizard/wizard-stepper"
import { WizardActions } from "@/components/features/wizard/wizard-actions"
import { cn } from "@/lib/utils"

const AI_CHARACTERS = [
  {
    id: "1",
    name: "Young Professional Female",
    details: "Age: 25-30 · Confident, natural beauty",
    bestFor: "Skincare targeting young women",
    gradient: "from-violet-800/50 to-indigo-900/50",
  },
  {
    id: "2",
    name: "Elegant Mature Woman",
    details: "Age: 35-40 · Sophisticated, warm smile",
    bestFor: "Premium skincare, anti-aging",
    gradient: "from-rose-800/50 to-pink-900/50",
  },
  {
    id: "3",
    name: "Fresh College Student",
    details: "Age: 20-24 · Energetic, youthful glow",
    bestFor: "Budget-friendly skincare, students",
    gradient: "from-cyan-800/50 to-teal-900/50",
  },
  {
    id: "4",
    name: "Beauty Influencer",
    details: "Age: 28-32 · Trendy, expressive",
    bestFor: "Social-media-style ads",
    gradient: "from-amber-800/50 to-orange-900/50",
  },
]

const QUICK_TAGS = {
  gender: ["Female", "Male"],
  age: ["20s", "30s", "40s", "50s"],
  style: ["Professional", "Casual", "Sporty", "Elegant"],
}

const PREVIEW_SLOTS = ["Front", "3/4 View", "Full Body Front", "Full Body Side"]

export default function CharacterPage() {
  const [mode, setMode] = useState<"ai" | "custom">("ai")
  const [selectedChar, setSelectedChar] = useState<string | null>("1")
  const [selectedTags, setSelectedTags] = useState<Record<string, string>>({
    gender: "Female",
    age: "20s",
  })
  const [generating, setGenerating] = useState(false)

  function toggleTag(category: string, value: string) {
    setSelectedTags((prev) => ({
      ...prev,
      [category]: prev[category] === value ? "" : value,
    }))
  }

  function handleGeneratePreview() {
    setGenerating(true)
    setTimeout(() => setGenerating(false), 2000)
  }

  return (
    <div className="mx-auto max-w-3xl">
      <WizardStepper currentStep="character" />

      <h1 className="text-2xl font-bold">Character Setup</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Define the person who will appear in your ad. AI will generate a
        consistent character.
      </p>

      {/* Mode toggle */}
      <div className="mt-6 flex rounded-lg bg-zinc-800 p-1">
        <button
          onClick={() => setMode("ai")}
          className={cn(
            "flex-1 rounded-md px-4 py-2 text-sm font-medium transition-colors",
            mode === "ai"
              ? "bg-primary text-white"
              : "text-zinc-400 hover:text-zinc-200"
          )}
        >
          AI Recommend
        </button>
        <button
          onClick={() => setMode("custom")}
          className={cn(
            "flex-1 rounded-md px-4 py-2 text-sm font-medium transition-colors",
            mode === "custom"
              ? "bg-primary text-white"
              : "text-zinc-400 hover:text-zinc-200"
          )}
        >
          Custom Description
        </button>
      </div>

      {/* AI Recommend */}
      {mode === "ai" && (
        <>
          <p className="mt-4 text-sm text-muted-foreground">
            Based on your product (Brightening Serum), we recommend these
            character profiles:
          </p>
          <div className="mt-3 grid grid-cols-2 gap-3">
            {AI_CHARACTERS.map((char) => (
              <Card
                key={char.id}
                onClick={() => setSelectedChar(char.id)}
                className={cn(
                  "cursor-pointer overflow-hidden transition-colors",
                  selectedChar === char.id
                    ? "border-primary bg-primary/5"
                    : ""
                )}
              >
                <div
                  className={cn(
                    "flex h-36 items-center justify-center bg-gradient-to-br",
                    char.gradient
                  )}
                >
                  <User className="h-16 w-16 text-white/20" />
                </div>
                <CardContent className="p-4">
                  <div className="flex items-center gap-2">
                    <div
                      className={cn(
                        "h-4 w-4 rounded-full border-2",
                        selectedChar === char.id
                          ? "border-primary bg-primary"
                          : "border-zinc-600"
                      )}
                    />
                    <p className="text-sm font-semibold">{char.name}</p>
                  </div>
                  <p className="mt-1 pl-6 text-xs text-muted-foreground">
                    {char.details}
                  </p>
                  <p className="mt-0.5 pl-6 text-xs italic text-zinc-500">
                    Best for: {char.bestFor}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
          <Button variant="ghost" className="mt-3 text-sm" size="sm">
            <RefreshCw className="mr-2 h-3.5 w-3.5" />
            Regenerate Suggestions
          </Button>
        </>
      )}

      {/* Custom Description */}
      {mode === "custom" && (
        <>
          <Textarea
            className="mt-4 h-40"
            placeholder='Describe the character you want in your ad. Example: A 28-year-old professional woman with shoulder-length black hair, warm smile, wearing a white blouse. She should look confident and approachable, like a friend recommending a product.'
          />
          <div className="mt-3 space-y-2">
            {Object.entries(QUICK_TAGS).map(([category, tags]) => (
              <div key={category} className="flex items-center gap-2">
                <span className="w-14 text-xs capitalize text-zinc-500">
                  {category}:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {tags.map((tag) => (
                    <Badge
                      key={tag}
                      variant="secondary"
                      onClick={() => toggleTag(category, tag)}
                      className={cn(
                        "cursor-pointer text-xs",
                        selectedTags[category] === tag
                          ? "bg-primary/10 text-primary"
                          : "bg-zinc-800 text-zinc-300 hover:bg-zinc-700"
                      )}
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <Button
            onClick={handleGeneratePreview}
            className="mt-4 w-full"
            disabled={generating}
          >
            {generating ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : null}
            {generating ? "Generating..." : "Generate Character Preview"}
          </Button>
        </>
      )}

      {/* Character Preview */}
      {(selectedChar || !generating) && (
        <Card className="mt-6">
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold">Character Preview</h3>
              <Button variant="ghost" size="sm">
                <RefreshCw className="mr-1.5 h-3.5 w-3.5" />
                Regenerate
              </Button>
            </div>
            <div className="mt-3 grid grid-cols-4 gap-3">
              {PREVIEW_SLOTS.map((slot, i) => (
                <div key={slot} className="text-center">
                  <div
                    className={cn(
                      "flex h-32 items-center justify-center rounded-lg",
                      i < 2
                        ? "bg-gradient-to-br from-violet-900/30 to-indigo-900/30"
                        : "animate-pulse bg-zinc-800"
                    )}
                  >
                    {i < 2 ? (
                      <User className="h-10 w-10 text-white/20" />
                    ) : (
                      <Loader2 className="h-6 w-6 animate-spin text-zinc-600" />
                    )}
                  </div>
                  <p className="mt-1.5 text-xs text-muted-foreground">
                    {slot}
                  </p>
                </div>
              ))}
            </div>
            <p className="mt-3 flex items-center gap-1.5 text-xs text-zinc-500">
              <span className="inline-block h-3 w-3 rounded-sm bg-zinc-700" />
              Character will remain consistent across all shots
            </p>
          </CardContent>
        </Card>
      )}

      <WizardActions
        backHref="/projects/new/step/settings"
        backLabel="Back"
        nextHref="/projects/new/step/branding"
        nextLabel="Next: Branding"
      />
    </div>
  )
}
