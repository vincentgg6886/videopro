"use client"

import { useState } from "react"
import { Upload, X, Eye, ImageIcon } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { WizardStepper } from "@/components/features/wizard/wizard-stepper"
import { WizardActions } from "@/components/features/wizard/wizard-actions"
import { useWizardStore } from "@/stores/wizard-store"

function isValidHexColor(value: string): boolean {
  return /^#[0-9A-Fa-f]{3,8}$/.test(value)
}

function safeColor(value: string, fallback: string): string {
  return isValidHexColor(value) ? value : fallback
}

export default function BrandingPage() {
  const store = useWizardStore()

  const [logoUploaded, setLogoUploaded] = useState(store.logoUploaded)
  const [primaryColor, setPrimaryColor] = useState(store.primaryColor)
  const [secondaryColor, setSecondaryColor] = useState(store.secondaryColor)
  const [slogan, setSlogan] = useState(store.slogan)
  const [promo, setPromo] = useState(store.promoText)

  function updateLogoUploaded(value: boolean) {
    setLogoUploaded(value)
    store.setBranding({ logoUploaded: value })
  }

  function updatePrimaryColor(value: string) {
    setPrimaryColor(value)
    store.setBranding({ primaryColor: value })
  }

  function updateSecondaryColor(value: string) {
    setSecondaryColor(value)
    store.setBranding({ secondaryColor: value })
  }

  function updateSlogan(value: string) {
    setSlogan(value)
    store.setBranding({ slogan: value })
  }

  function updatePromo(value: string) {
    setPromo(value)
    store.setBranding({ promoText: value })
  }

  const safePrimary = safeColor(primaryColor, "#6366F1")
  const safeSecondary = safeColor(secondaryColor, "#8B5CF6")

  return (
    <div className="mx-auto max-w-3xl">
      <WizardStepper currentStep="branding" />

      <h1 className="text-2xl font-bold">品牌元素</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        为视频添加品牌标识。所有字段均为选填。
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
            {!logoUploaded ? (
              <div
                onClick={() => updateLogoUploaded(true)}
                className="mt-2 flex cursor-pointer items-center gap-4 rounded-lg border border-dashed border-zinc-700 px-4 py-3 transition-colors hover:border-zinc-500"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-lg border border-dashed border-zinc-600">
                  <Upload className="h-5 w-5 text-zinc-500" />
                </div>
                <div>
                  <p className="text-sm text-zinc-300">上传品牌 Logo</p>
                  <p className="text-xs text-zinc-500">
                    推荐使用 PNG 或 SVG 透明背景格式
                  </p>
                </div>
              </div>
            ) : (
              <div className="mt-2 flex items-center gap-3">
                <div className="flex h-16 w-16 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-600 to-violet-600">
                  <ImageIcon className="h-6 w-6 text-white/70" />
                </div>
                <button
                  onClick={() => updateLogoUploaded(false)}
                  className="text-xs text-red-400 hover:text-red-300"
                >
                  <X className="mr-0.5 inline h-3 w-3" /> 移除
                </button>
              </div>
            )}
            <p className="mt-1 text-xs text-zinc-500">
              Logo 将出现在片头和片尾画面中
            </p>
          </div>

          {/* Colors */}
          <div>
            <Label className="text-sm font-semibold text-zinc-300">
              品牌色{" "}
              <span className="font-normal text-zinc-500">（选填）</span>
            </Label>
            <div className="mt-2 flex gap-4">
              <div className="flex items-center gap-2">
                <label className="text-xs text-zinc-400">主色</label>
                <div
                  className="h-8 w-8 cursor-pointer rounded-full border-2 border-zinc-600"
                  style={{ backgroundColor: safePrimary }}
                />
                <Input
                  value={primaryColor}
                  onChange={(e) => updatePrimaryColor(e.target.value)}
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
                  onChange={(e) => updateSecondaryColor(e.target.value)}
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
        backLabel="返回"
        nextHref="/projects/new/step/confirm"
        nextLabel="下一步：确认"
      />
    </div>
  )
}
