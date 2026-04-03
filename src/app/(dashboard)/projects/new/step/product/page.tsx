"use client"

import { useState } from "react"
import {
  Upload,
  X,
  Sparkles,
  Pencil,
  ImageIcon,
  Loader2,
} from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { WizardStepper } from "@/components/features/wizard/wizard-stepper"
import { WizardActions } from "@/components/features/wizard/wizard-actions"
import { cn } from "@/lib/utils"

interface UploadedImage {
  id: string
  name: string
  color: string
}

const MOCK_ANALYSIS = {
  category: "Skincare / Serum",
  productName: "XX Brightening Serum",
  sellingPoints: [
    "Niacinamide + Vitamin C",
    "28-Day Visible Brightening",
    "Dermatologist Tested",
  ],
  targetAudience: "Women 25-35, concerned about dull skin",
}

export default function ProductUploadPage() {
  const [images, setImages] = useState<UploadedImage[]>([])
  const [analyzing, setAnalyzing] = useState(false)
  const [analyzed, setAnalyzed] = useState(false)

  function handleUpload() {
    const newImage: UploadedImage = {
      id: String(Date.now()),
      name: `product-${images.length + 1}.jpg`,
      color: ["from-violet-800", "from-rose-800", "from-amber-800"][
        images.length % 3
      ],
    }
    setImages((prev) => [...prev, newImage])

    if (!analyzed) {
      setAnalyzing(true)
      setTimeout(() => {
        setAnalyzing(false)
        setAnalyzed(true)
      }, 2000)
    }
  }

  function removeImage(id: string) {
    const remaining = images.filter((img) => img.id !== id)
    setImages(remaining)
    if (remaining.length === 0) {
      setAnalyzed(false)
    }
  }

  return (
    <div className="mx-auto max-w-3xl">
      <WizardStepper currentStep="product" />

      <h1 className="text-2xl font-bold">Upload Your Product</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Upload 1-5 product photos. Don&apos;t worry about quality — even phone
        snapshots work.
      </p>

      {/* Upload area */}
      <div
        onClick={handleUpload}
        className="mt-6 flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-zinc-700 bg-card py-12 transition-colors hover:border-zinc-500"
      >
        <Upload className="h-12 w-12 text-zinc-500" />
        <p className="mt-3 text-sm text-zinc-300">
          Drag & drop your product photos here
        </p>
        <p className="mt-1 text-xs text-zinc-500">or</p>
        <Button variant="default" size="sm" className="mt-2">
          Browse Files
        </Button>
        <p className="mt-3 text-xs text-zinc-500">
          Supports JPG, PNG, WEBP &middot; Max 10MB each
        </p>
      </div>

      {/* Uploaded images */}
      {images.length > 0 && (
        <div className="mt-4 flex items-center gap-3">
          {images.map((img) => (
            <div key={img.id} className="group relative">
              <div
                className={cn(
                  "flex h-24 w-24 items-center justify-center rounded-lg bg-gradient-to-br to-zinc-900",
                  img.color
                )}
              >
                <ImageIcon className="h-8 w-8 text-white/30" />
              </div>
              <button
                onClick={() => removeImage(img.id)}
                className="absolute -right-1.5 -top-1.5 hidden h-5 w-5 items-center justify-center rounded-full bg-red-500 text-white group-hover:flex"
              >
                <X className="h-3 w-3" />
              </button>
            </div>
          ))}
          {images.length < 5 && (
            <button
              onClick={handleUpload}
              className="flex h-24 w-24 items-center justify-center rounded-lg border border-dashed border-zinc-700 text-zinc-500 transition-colors hover:border-zinc-500 hover:text-zinc-300"
            >
              <Upload className="h-6 w-6" />
            </button>
          )}
          <span className="ml-2 text-xs text-zinc-500">
            {images.length}/5 photos
          </span>
        </div>
      )}

      {/* AI Analysis */}
      {analyzing && (
        <Card className="mt-6">
          <CardContent className="flex items-center gap-3 p-5">
            <Loader2 className="h-5 w-5 animate-spin text-primary" />
            <div>
              <div className="flex items-center gap-2">
                <span className="font-medium">AI Analysis</span>
                <Badge className="bg-gradient-to-r from-indigo-500 to-violet-500 text-xs">
                  Analyzing...
                </Badge>
              </div>
              <p className="mt-0.5 text-sm text-muted-foreground">
                Identifying product category, name, and selling points...
              </p>
            </div>
          </CardContent>
        </Card>
      )}

      {analyzed && (
        <Card className="mt-6">
          <CardContent className="space-y-4 p-6">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-primary" />
              <span className="font-semibold">AI Analysis</span>
              <Badge
                variant="secondary"
                className="bg-emerald-500/10 text-emerald-500"
              >
                Complete
              </Badge>
            </div>

            <p className="text-xs text-muted-foreground">
              AI-detected information. Click any field to edit.
            </p>

            <div className="space-y-3">
              {/* Category */}
              <div className="flex items-center justify-between rounded-lg bg-zinc-900/50 px-4 py-3">
                <div>
                  <p className="text-xs text-muted-foreground">
                    Product Category
                  </p>
                  <p className="mt-0.5 text-sm font-medium">
                    {MOCK_ANALYSIS.category}
                  </p>
                </div>
                <Pencil className="h-3.5 w-3.5 text-zinc-500" />
              </div>

              {/* Product Name */}
              <div className="flex items-center justify-between rounded-lg bg-zinc-900/50 px-4 py-3">
                <div>
                  <p className="text-xs text-muted-foreground">Product Name</p>
                  <Input
                    defaultValue={MOCK_ANALYSIS.productName}
                    className="mt-0.5 h-7 border-none bg-transparent p-0 text-sm font-medium shadow-none focus-visible:ring-0"
                  />
                </div>
                <Pencil className="h-3.5 w-3.5 text-zinc-500" />
              </div>

              {/* Selling Points */}
              <div className="rounded-lg bg-zinc-900/50 px-4 py-3">
                <p className="text-xs text-muted-foreground">
                  Key Selling Points
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {MOCK_ANALYSIS.sellingPoints.map((point) => (
                    <Badge
                      key={point}
                      variant="secondary"
                      className="bg-primary/10 text-primary"
                    >
                      {point}
                      <X className="ml-1 h-3 w-3 cursor-pointer" />
                    </Badge>
                  ))}
                  <Badge
                    variant="outline"
                    className="cursor-pointer border-dashed text-muted-foreground hover:text-foreground"
                  >
                    + Add point
                  </Badge>
                </div>
              </div>

              {/* Target Audience */}
              <div className="flex items-center justify-between rounded-lg bg-zinc-900/50 px-4 py-3">
                <div>
                  <p className="text-xs text-muted-foreground">
                    Target Audience
                  </p>
                  <p className="mt-0.5 text-sm font-medium">
                    {MOCK_ANALYSIS.targetAudience}
                  </p>
                </div>
                <Pencil className="h-3.5 w-3.5 text-zinc-500" />
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <WizardActions
        nextHref="/projects/new/step/settings"
        nextLabel="Next: Ad Settings"
        nextDisabled={!analyzed}
      />
    </div>
  )
}
