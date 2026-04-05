"use client"

import { useRef, useState } from "react"
import { Upload, X, Eye, Loader2, Palette } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { WizardStepper } from "@/components/features/wizard/wizard-stepper"
import { WizardActions } from "@/components/features/wizard/wizard-actions"
import { useWizardStore } from "@/stores/wizard-store"

function isValidHexColor(value: string): boolean {
  return /^#([0-9A-Fa-f]{3}|[0-9A-Fa-f]{6})$/.test(value)
}

function safeColor(value: string, fallback: string): string {
  return isValidHexColor(value) ? value : fallback
}

export default function BrandingPage() {
  const store = useWizardStore()

  const [logoUploaded, setLogoUploaded] = useState(store.logoUploaded)
  const [logoPreview, setLogoPreview] = useState<string | null>(null)
  const [logoFile, setLogoFile] = useState<File | null>(null)
  const logoInputRef = useRef<HTMLInputElement>(null)

  const [primaryColor, setPrimaryColor] = useState(store.primaryColor)
  const [secondaryColor, setSecondaryColor] = useState(store.secondaryColor)
  const [slogan, setSlogan] = useState(store.slogan)
  const [promo, setPromo] = useState(store.promoText)

  const [extracting, setExtracting] = useState(false)
  const [autoExtracted, setAutoExtracted] = useState(false)

  function updateColors(primary: string, secondary: string) {
    setPrimaryColor(primary)
    setSecondaryColor(secondary)
    store.setBranding({ primaryColor: primary, secondaryColor: secondary })
  }

  function updateSlogan(value: string) {
    setSlogan(value)
    store.setBranding({ slogan: value })
  }

  function updatePromo(value: string) {
    setPromo(value)
    store.setBranding({ promoText: value })
  }

  async function extractColors(file: File) {
    setExtracting(true)
    try {
      const formData = new FormData()
      formData.append("image", file)
      if (store.productName) {
        formData.append("productInfo", `${store.productCategory} - ${store.productName}`)
      }

      const res = await fetch("/api/ai/extract-colors", {
        method: "POST",
        body: formData,
      })

      if (!res.ok) throw new Error("提取失败")

      const { data } = await res.json()
      updateColors(data.primaryColor, data.secondaryColor)
      setAutoExtracted(true)
    } catch {
      // Silently fail — user can manually pick colors
    } finally {
      setExtracting(false)
    }
  }

  async function handleLogoUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return

    const url = URL.createObjectURL(file)
    setLogoPreview(url)
    setLogoFile(file)
    setLogoUploaded(true)
    store.setBranding({ logoUploaded: true })
    e.target.value = ""

    // Auto-extract brand colors from logo
    await extractColors(file)
  }

  function removeLogo() {
    if (logoPreview) URL.revokeObjectURL(logoPreview)
    setLogoPreview(null)
    setLogoFile(null)
    setLogoUploaded(false)
    setAutoExtracted(false)
    store.setBranding({ logoUploaded: false })
  }

  const safePrimary = safeColor(primaryColor, "#6366F1")
  const safeSecondary = safeColor(secondaryColor, "#8B5CF6")

  return (
    <div className="mx-auto max-w-3xl">
      <WizardStepper currentStep="branding" />

      <h1 className="text-2xl font-bold">品牌元素</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        为视频添加品牌标识。上传 Logo 后 AI 会自动提取品牌色。
      </p>

      <div className="mt-6 grid grid-cols-5 gap-6">
        {/* Left: Form */}
        <div className="col-span-3 space-y-5">
          {/* Logo */}
          <div>
            <Label className="text-sm font-semibold text-zinc-300">
              品牌 Logo{" "}
              <span className="font-normal text-zinc-500">（选填）</span>
            </Label>
            <input
              ref={logoInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleLogoUpload}
            />
            {!logoUploaded ? (
              <div
                onClick={() => logoInputRef.current?.click()}
                className="mt-2 flex cursor-pointer items-center gap-4 rounded-lg border border-dashed border-zinc-700 px-4 py-3 transition-colors hover:border-zinc-500"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-lg border border-dashed border-zinc-600">
                  <Upload className="h-5 w-5 text-zinc-500" />
                </div>
                <div>
                  <p className="text-sm text-zinc-300">上传品牌 Logo</p>
                  <p className="text-xs text-zinc-500">
                    上传后 AI 自动提取品牌色
                  </p>
                </div>
              </div>
            ) : (
              <div className="mt-2 flex items-center gap-3">
                {logoPreview ? (
                  <img src={logoPreview} alt="Logo" className="h-16 w-16 rounded-lg bg-white/10 object-contain p-1" />
                ) : (
                  <div className="flex h-16 w-16 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-600 to-violet-600">
                    <Upload className="h-6 w-6 text-white/70" />
                  </div>
                )}
                <button onClick={removeLogo} className="text-xs text-red-400 hover:text-red-300">
                  <X className="mr-0.5 inline h-3 w-3" /> 移除
                </button>
                <button onClick={() => logoInputRef.current?.click()} className="text-xs text-primary hover:underline">
                  更换
                </button>
              </div>
            )}
            <p className="mt-1 text-xs text-zinc-500">
              Logo 将出现在片头和片尾画面中
            </p>
          </div>

          {/* Colors */}
          <div>
            <div className="flex items-center gap-2">
              <Label className="text-sm font-semibold text-zinc-300">
                品牌色
              </Label>
              {extracting && (
                <Badge className="bg-primary/10 text-xs text-primary">
                  <Loader2 className="mr-1 h-3 w-3 animate-spin" />
                  AI 提取中...
                </Badge>
              )}
              {autoExtracted && !extracting && (
                <Badge className="bg-emerald-500/10 text-xs text-emerald-500">
                  <Palette className="mr-1 h-3 w-3" />
                  AI 已自动提取
                </Badge>
              )}
            </div>
            <div className="mt-2 flex gap-4">
              <div className="flex items-center gap-2">
                <label className="text-xs text-zinc-400">主色</label>
                <div
                  className="h-8 w-8 cursor-pointer rounded-full border-2 border-zinc-600"
                  style={{ backgroundColor: safePrimary }}
                />
                <Input
                  value={primaryColor}
                  onChange={(e) => {
                    setPrimaryColor(e.target.value)
                    store.setBranding({ primaryColor: e.target.value })
                  }}
                  className="h-8 w-24 text-xs"
                />
              </div>
              <div className="flex items-center gap-2">
                <label className="text-xs text-zinc-400">辅色</label>
                <div
                  className="h-8 w-8 cursor-pointer rounded-full border-2 border-zinc-600"
                  style={{ backgroundColor: safeSecondary }}
                />
                <Input
                  value={secondaryColor}
                  onChange={(e) => {
                    setSecondaryColor(e.target.value)
                    store.setBranding({ secondaryColor: e.target.value })
                  }}
                  className="h-8 w-24 text-xs"
                />
              </div>
            </div>
            <div
              className="mt-2 h-2 rounded-full"
              style={{
                background: `linear-gradient(to right, ${safePrimary}, ${safeSecondary})`,
              }}
            />
            {!autoExtracted && !extracting && (
              <p className="mt-1 text-xs text-zinc-500">
                上传 Logo 后会自动提取，也可以手动修改
              </p>
            )}
          </div>

          {/* Slogan */}
          <div>
            <Label className="text-sm font-semibold text-zinc-300">
              品牌标语{" "}
              <span className="font-normal text-zinc-500">（选填）</span>
            </Label>
            <Input
              className="mt-2"
              placeholder='例如："美，由内而生"'
              value={slogan}
              onChange={(e) => updateSlogan(e.target.value)}
              maxLength={50}
            />
            <p className="mt-1 text-right text-xs text-zinc-500">
              {slogan.length}/50
            </p>
          </div>

          {/* Promo */}
          <div>
            <Label className="text-sm font-semibold text-zinc-300">
              促销信息{" "}
              <span className="font-normal text-zinc-500">（选填）</span>
            </Label>
            <Input
              className="mt-2"
              placeholder='例如："限时 8 折" 或 "天猫搜索 XX"'
              value={promo}
              onChange={(e) => updatePromo(e.target.value)}
            />
            <p className="mt-1 text-xs text-zinc-500">
              将出现在片尾行动号召画面中
            </p>
          </div>
        </div>

        {/* Right: Preview */}
        <div className="col-span-2">
          <div className="flex items-center gap-1.5 text-sm text-zinc-400">
            <Eye className="h-4 w-4" />
            片尾画面预览
          </div>
          <Card className="mt-2 overflow-hidden">
            <CardContent className="flex aspect-[9/16] flex-col items-center justify-center p-6 text-center">
              {logoUploaded && logoPreview && (
                <img src={logoPreview} alt="Logo" className="mb-4 h-12 w-12 rounded-lg object-contain" />
              )}

              <div className="flex h-24 w-24 items-center justify-center rounded-xl bg-zinc-800">
                <Upload className="h-10 w-10 text-zinc-600" />
              </div>

              {slogan && (
                <p className="mt-4 text-sm font-semibold" style={{ color: safePrimary }}>
                  {slogan}
                </p>
              )}

              {promo && (
                <p className="mt-2 rounded-md bg-zinc-800 px-3 py-1 text-xs text-zinc-300">
                  {promo}
                </p>
              )}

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
        backLabel="返回"
        nextHref="/projects/new/step/confirm"
        nextLabel="下一步：确认"
      />
    </div>
  )
}
