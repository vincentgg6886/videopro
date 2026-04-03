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
import { useWizardStore } from "@/stores/wizard-store"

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

  const { analyzed, productCategory, productName, sellingPoints, targetAudience, setProduct } = useWizardStore()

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
        setProduct({
          productCategory: MOCK_ANALYSIS.category,
          productName: MOCK_ANALYSIS.productName,
          sellingPoints: MOCK_ANALYSIS.sellingPoints,
          targetAudience: MOCK_ANALYSIS.targetAudience,
          analyzed: true,
        })
      }, 2000)
    }
  }

  function removeImage(id: string) {
    const remaining = images.filter((img) => img.id !== id)
    setImages(remaining)
    if (remaining.length === 0) {
      setProduct({ analyzed: false })
    }
  }

  return (
    <div className="mx-auto max-w-3xl">
      <WizardStepper currentStep="product" />

      <h1 className="text-2xl font-bold">上传产品图片</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        上传 1-5 张产品照片。不用担心画质，手机随手拍也可以。
      </p>

      {/* Upload area */}
      <div
        onClick={handleUpload}
        className="mt-6 flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-zinc-700 bg-card py-12 transition-colors hover:border-zinc-500"
      >
        <Upload className="h-12 w-12 text-zinc-500" />
        <p className="mt-3 text-sm text-zinc-300">
          拖拽产品照片到这里
        </p>
        <p className="mt-1 text-xs text-zinc-500">或</p>
        <Button variant="default" size="sm" className="mt-2">
          选择文件
        </Button>
        <p className="mt-3 text-xs text-zinc-500">
          支持 JPG、PNG、WEBP &middot; 每张最大 10MB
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
            {images.length}/5 张照片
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
                <span className="font-medium">AI 分析</span>
                <Badge className="bg-gradient-to-r from-indigo-500 to-violet-500 text-xs">
                  分析中...
                </Badge>
              </div>
              <p className="mt-0.5 text-sm text-muted-foreground">
                正在识别产品类别、名称和卖点...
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
              <span className="font-semibold">AI 分析</span>
              <Badge
                variant="secondary"
                className="bg-emerald-500/10 text-emerald-500"
              >
                完成
              </Badge>
            </div>

            <p className="text-xs text-muted-foreground">
              AI 识别的信息。点击任何字段可编辑。
            </p>

            <div className="space-y-3">
              {/* Category */}
              <div className="flex items-center justify-between rounded-lg bg-zinc-900/50 px-4 py-3">
                <div>
                  <p className="text-xs text-muted-foreground">
                    产品类别
                  </p>
                  <p className="mt-0.5 text-sm font-medium">
                    {productCategory}
                  </p>
                </div>
                <Pencil className="h-3.5 w-3.5 text-zinc-500" />
              </div>

              {/* Product Name */}
              <div className="flex items-center justify-between rounded-lg bg-zinc-900/50 px-4 py-3">
                <div>
                  <p className="text-xs text-muted-foreground">产品名称</p>
                  <Input
                    defaultValue={productName}
                    className="mt-0.5 h-7 border-none bg-transparent p-0 text-sm font-medium shadow-none focus-visible:ring-0"
                  />
                </div>
                <Pencil className="h-3.5 w-3.5 text-zinc-500" />
              </div>

              {/* Selling Points */}
              <div className="rounded-lg bg-zinc-900/50 px-4 py-3">
                <p className="text-xs text-muted-foreground">
                  核心卖点
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {sellingPoints.map((point) => (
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
                    + 添加卖点
                  </Badge>
                </div>
              </div>

              {/* Target Audience */}
              <div className="flex items-center justify-between rounded-lg bg-zinc-900/50 px-4 py-3">
                <div>
                  <p className="text-xs text-muted-foreground">
                    目标受众
                  </p>
                  <p className="mt-0.5 text-sm font-medium">
                    {targetAudience}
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
        nextLabel="下一步：广告设置"
        nextDisabled={!analyzed}
      />
    </div>
  )
}
