"use client"

import { useRef, useState } from "react"
import {
  Upload,
  X,
  Sparkles,
  Pencil,
  Loader2,
  AlertCircle,
  FolderOpen,
} from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { WizardStepper } from "@/components/features/wizard/wizard-stepper"
import { WizardActions } from "@/components/features/wizard/wizard-actions"
import { useWizardStore } from "@/stores/wizard-store"
import { AssetPickerModal } from "@/components/features/wizard/asset-picker-modal"

function base64ToBlob(base64: string, mimeType: string): Blob {
  const bytes = atob(base64)
  const arr = new Uint8Array(bytes.length)
  for (let i = 0; i < bytes.length; i++) arr[i] = bytes.charCodeAt(i)
  return new Blob([arr], { type: mimeType })
}

interface UploadedImage {
  id: string
  name: string
  file: File
  previewUrl: string
}

export default function ProductUploadPage() {
  const [images, setImages] = useState<UploadedImage[]>([])
  const [analyzing, setAnalyzing] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [showAssetPicker, setShowAssetPicker] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const { analyzed, productCategory, productName, sellingPoints, targetAudience, setProduct } = useWizardStore()

  async function saveToAssetLibrary(base64: string, mimeType: string, name: string) {
    try {
      await fetch("/api/assets", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, type: "PRODUCT_IMAGE", data: base64, mimeType }),
      })
    } catch { /* silent */ }
  }

  function handleAssetsSelected(assets: Array<{ id: string; data: string; mimeType: string; name: string }>) {
    const newB64 = assets.map(a => ({ base64: a.data, mimeType: a.mimeType }))
    const currentImages = useWizardStore.getState().productImages
    setProduct({ productImages: [...currentImages, ...newB64] })
    // Also add to local preview
    for (const asset of assets) {
      // Create a blob URL from base64 for preview
      const blob = base64ToBlob(asset.data, asset.mimeType)
      const url = URL.createObjectURL(blob)
      setImages(prev => [...prev, { id: String(Date.now() + Math.random()), name: asset.name, previewUrl: url, file: new File([blob], asset.name) }])
    }
  }

  function openFilePicker() {
    fileInputRef.current?.click()
  }

  async function handleFilesSelected(e: React.ChangeEvent<HTMLInputElement>) {
    const files = e.target.files
    if (!files || files.length === 0) return

    setError(null)

    const newImages: UploadedImage[] = []
    const remaining = 5 - images.length

    for (let i = 0; i < Math.min(files.length, remaining); i++) {
      const file = files[i]
      newImages.push({
        id: `${Date.now()}-${i}`,
        name: file.name,
        file,
        previewUrl: URL.createObjectURL(file),
      })
    }

    const updatedImages = [...images, ...newImages]
    setImages(updatedImages)

    // Reset file input so the same file can be selected again
    e.target.value = ""

    // Trigger AI analysis on first upload
    if (!analyzed && !analyzing && newImages.length > 0) {
      setAnalyzing(true)
      try {
        const formData = new FormData()
        formData.append("image", newImages[0].file)

        const res = await fetch("/api/ai/analyze-product", {
          method: "POST",
          body: formData,
        })

        if (!res.ok) {
          throw new Error(`分析失败 (${res.status})`)
        }

        const { data } = await res.json()

        // Convert ALL product images to base64 for reference in shot generation
        const productImagesB64: Array<{ base64: string; mimeType: string }> = []
        for (const img of newImages) {
          const b64 = await new Promise<{ base64: string; mimeType: string }>((resolve) => {
            const r = new FileReader()
            r.onload = () => {
              const result = r.result as string
              resolve({ base64: result.split(",")[1], mimeType: img.file.type || "image/jpeg" })
            }
            r.readAsDataURL(img.file)
          })
          productImagesB64.push(b64)
          saveToAssetLibrary(b64.base64, b64.mimeType, img.name)
        }

        setProduct({
          productCategory: data.category,
          productName: data.productName,
          sellingPoints: data.sellingPoints,
          targetAudience: data.targetAudience,
          analyzed: true,
          productImages: productImagesB64,
        })
      } catch (err) {
        const message = err instanceof Error ? err.message : "AI 分析失败，请手动填写产品信息"
        setError(message)
      } finally {
        setAnalyzing(false)
      }
    }
  }

  function removeImage(id: string) {
    const removed = images.find((img) => img.id === id)
    if (removed) {
      URL.revokeObjectURL(removed.previewUrl)
    }

    const remaining = images.filter((img) => img.id !== id)
    setImages(remaining)
    if (remaining.length === 0) {
      setProduct({ analyzed: false })
      setError(null)
    }
  }

  return (
    <div className="mx-auto max-w-3xl">
      <WizardStepper currentStep="product" />

      <h1 className="text-2xl font-bold">上传产品图片</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        上传 1-5 张产品照片。不用担心画质，手机随手拍也可以。
      </p>

      {/* Hidden file input */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        multiple
        className="hidden"
        onChange={handleFilesSelected}
      />

      <div className="mt-4 flex gap-2">
        <Button variant="outline" size="sm" onClick={() => setShowAssetPicker(true)}>
          <FolderOpen className="mr-1.5 h-4 w-4" />
          从素材库选择
        </Button>
      </div>

      {/* Upload area */}
      <div
        onClick={openFilePicker}
        className="mt-6 flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-zinc-700 bg-card py-12 transition-colors hover:border-zinc-500"
      >
        <Upload className="h-12 w-12 text-zinc-500" />
        <p className="mt-3 text-sm text-zinc-300">
          拖拽产品照片到这里
        </p>
        <p className="mt-1 text-xs text-zinc-500">或</p>
        <Button variant="default" size="sm" className="mt-2" type="button">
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
              <img
                src={img.previewUrl}
                alt={img.name}
                className="h-24 w-24 rounded-lg object-cover"
              />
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
              onClick={openFilePicker}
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

      {/* Error message */}
      {error && (
        <Card className="mt-6 border-red-500/50">
          <CardContent className="flex items-center gap-3 p-5">
            <AlertCircle className="h-5 w-5 shrink-0 text-red-500" />
            <div>
              <p className="font-medium text-red-500">分析失败</p>
              <p className="mt-0.5 text-sm text-muted-foreground">
                {error}。请手动填写产品信息或重新上传图片重试。
              </p>
            </div>
          </CardContent>
        </Card>
      )}

      {/* AI Analysis - loading */}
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

      {/* AI Analysis - results */}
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
                <div className="flex-1">
                  <p className="text-xs text-muted-foreground">产品名称</p>
                  <Input
                    value={productName}
                    onChange={(e) => setProduct({ productName: e.target.value })}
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
                  {sellingPoints.map((point, idx) => (
                    <Badge
                      key={point}
                      variant="secondary"
                      className="bg-primary/10 text-primary"
                    >
                      {point}
                      <X
                        className="ml-1 h-3 w-3 cursor-pointer"
                        onClick={() => {
                          const updated = sellingPoints.filter((_, i) => i !== idx)
                          setProduct({ sellingPoints: updated })
                        }}
                      />
                    </Badge>
                  ))}
                  <Badge
                    variant="outline"
                    className="cursor-pointer border-dashed text-muted-foreground hover:text-foreground"
                    onClick={() => {
                      const newPoint = prompt("输入新的卖点")
                      if (newPoint?.trim()) {
                        setProduct({ sellingPoints: [...sellingPoints, newPoint.trim()] })
                      }
                    }}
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

      <AssetPickerModal
        open={showAssetPicker}
        onClose={() => setShowAssetPicker(false)}
        assetType="PRODUCT_IMAGE"
        onSelect={handleAssetsSelected}
        multiple={true}
        title="选择产品素材"
      />
    </div>
  )
}
