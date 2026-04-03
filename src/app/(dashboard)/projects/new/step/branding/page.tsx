"use client"

import { useState } from "react"
import { Upload, X, Eye, ImageIcon } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { WizardStepper } from "@/components/features/wizard/wizard-stepper"
import { WizardActions } from "@/components/features/wizard/wizard-actions"

function isValidHexColor(value: string): boolean {
  return /^#[0-9A-Fa-f]{3,8}$/.test(value)
}

function safeColor(value: string, fallback: string): string {
  return isValidHexColor(value) ? value : fallback
}

export default function BrandingPage() {
  const [logoUploaded, setLogoUploaded] = useState(false)
  const [primaryColor, setPrimaryColor] = useState("#6366F1")
  const [secondaryColor, setSecondaryColor] = useState("#8B5CF6")
  const [slogan, setSlogan] = useState("")
  const [promo, setPromo] = useState("")

  const safePrimary = safeColor(primaryColor, "#6366F1")
  const safeSecondary = safeColor(secondaryColor, "#8B5CF6")

  return (
    <div className="mx-auto max-w-3xl">
      <WizardStepper currentStep="branding" />

      <h1 className="text-2xl font-bold">Brand Elements</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Add your brand identity to the video. All fields are optional.
      </p>

      <div className="mt-6 grid grid-cols-5 gap-6">
        {/* Left: Form */}
        <div className="col-span-3 space-y-5">
          {/* Logo */}
          <div>
            <Label className="text-sm font-semibold text-zinc-300">
              Brand Logo{" "}
              <span className="font-normal text-zinc-500">(Optional)</span>
            </Label>
            {!logoUploaded ? (
              <div
                onClick={() => setLogoUploaded(true)}
                className="mt-2 flex cursor-pointer items-center gap-4 rounded-lg border border-dashed border-zinc-700 px-4 py-3 transition-colors hover:border-zinc-500"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-lg border border-dashed border-zinc-600">
                  <Upload className="h-5 w-5 text-zinc-500" />
                </div>
                <div>
                  <p className="text-sm text-zinc-300">Upload your logo</p>
                  <p className="text-xs text-zinc-500">
                    PNG or SVG with transparent background recommended
                  </p>
                </div>
              </div>
            ) : (
              <div className="mt-2 flex items-center gap-3">
                <div className="flex h-16 w-16 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-600 to-violet-600">
                  <ImageIcon className="h-6 w-6 text-white/70" />
                </div>
                <button
                  onClick={() => setLogoUploaded(false)}
                  className="text-xs text-red-400 hover:text-red-300"
                >
                  <X className="mr-0.5 inline h-3 w-3" /> Remove
                </button>
              </div>
            )}
            <p className="mt-1 text-xs text-zinc-500">
              Logo will appear in the opening and closing frames
            </p>
          </div>

          {/* Colors */}
          <div>
            <Label className="text-sm font-semibold text-zinc-300">
              Brand Colors{" "}
              <span className="font-normal text-zinc-500">(Optional)</span>
            </Label>
            <div className="mt-2 flex gap-4">
              <div className="flex items-center gap-2">
                <label className="text-xs text-zinc-400">Primary</label>
                <div
                  className="h-8 w-8 cursor-pointer rounded-full border-2 border-zinc-600"
                  style={{ backgroundColor: safePrimary }}
                />
                <Input
                  value={primaryColor}
                  onChange={(e) => setPrimaryColor(e.target.value)}
                  className="h-8 w-24 text-xs"
                />
              </div>
              <div className="flex items-center gap-2">
                <label className="text-xs text-zinc-400">Secondary</label>
                <div
                  className="h-8 w-8 cursor-pointer rounded-full border-2 border-zinc-600"
                  style={{ backgroundColor: safeSecondary }}
                />
                <Input
                  value={secondaryColor}
                  onChange={(e) => setSecondaryColor(e.target.value)}
                  className="h-8 w-24 text-xs"
                />
              </div>
            </div>
            {/* Preview gradient strip */}
            <div
              className="mt-2 h-2 rounded-full"
              style={{
                background: `linear-gradient(to right, ${safePrimary}, ${safeSecondary})`,
              }}
            />
          </div>

          {/* Slogan */}
          <div>
            <Label className="text-sm font-semibold text-zinc-300">
              Brand Slogan{" "}
              <span className="font-normal text-zinc-500">(Optional)</span>
            </Label>
            <Input
              className="mt-2"
              placeholder='e.g. "Beauty Starts from Within"'
              value={slogan}
              onChange={(e) => setSlogan(e.target.value)}
              maxLength={50}
            />
            <p className="mt-1 text-right text-xs text-zinc-500">
              {slogan.length}/50
            </p>
          </div>

          {/* Promo */}
          <div>
            <Label className="text-sm font-semibold text-zinc-300">
              Promotional Message{" "}
              <span className="font-normal text-zinc-500">(Optional)</span>
            </Label>
            <Input
              className="mt-2"
              placeholder='e.g. "Limited Time 20% Off" or "Search XX on Tmall"'
              value={promo}
              onChange={(e) => setPromo(e.target.value)}
            />
            <p className="mt-1 text-xs text-zinc-500">
              This will appear in the closing CTA frame
            </p>
          </div>
        </div>

        {/* Right: Preview */}
        <div className="col-span-2">
          <div className="flex items-center gap-1.5 text-sm text-zinc-400">
            <Eye className="h-4 w-4" />
            End Frame Preview
          </div>
          <Card className="mt-2 overflow-hidden">
            <CardContent className="flex aspect-[9/16] flex-col items-center justify-center p-6 text-center">
              {/* Logo preview */}
              {logoUploaded && (
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-600 to-violet-600">
                  <ImageIcon className="h-5 w-5 text-white/70" />
                </div>
              )}

              {/* Product placeholder */}
              <div className="flex h-24 w-24 items-center justify-center rounded-xl bg-zinc-800">
                <ImageIcon className="h-10 w-10 text-zinc-600" />
              </div>

              {/* Slogan */}
              {slogan && (
                <p
                  className="mt-4 text-sm font-semibold"
                  style={{ color: safePrimary }}
                >
                  {slogan}
                </p>
              )}

              {/* Promo */}
              {promo && (
                <p className="mt-2 rounded-md bg-zinc-800 px-3 py-1 text-xs text-zinc-300">
                  {promo}
                </p>
              )}

              {/* Brand color accent */}
              <div
                className="mt-auto h-1 w-full rounded-full"
                style={{
                  background: `linear-gradient(to right, ${safePrimary}, ${safeSecondary})`,
                }}
              />
            </CardContent>
          </Card>
        </div>
      </div>

      <WizardActions
        backHref="/projects/new/step/character"
        backLabel="Back"
        nextHref="/projects/new/step/confirm"
        nextLabel="Next: Confirm"
      />
    </div>
  )
}
