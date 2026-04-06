"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import {
  Package,
  User,
  Settings2,
  Palette,
  Sparkles,
  Film,
  Loader2,
} from "lucide-react"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { WizardStepper } from "@/components/features/wizard/wizard-stepper"
import Link from "next/link"
import { useWizardStore, useWizardReset } from "@/stores/wizard-store"

const SCENE_LABELS: Record<string, string> = {
  elevator: "电梯广告",
  social: "信息流广告",
  preroll: "贴片广告",
}

const STYLE_LABELS: Record<string, string> = {
  premium: "高端品质",
  warm: "温暖亲和",
  impact: "强视觉冲击",
  tech: "科技现代",
}

const CHARACTER_LABELS: Record<string, string> = {
  "1": "年轻职场女性，25-30 岁，自信自然",
  "2": "优雅成熟女性，35-40 岁，精致温暖",
  "3": "清新大学生，20-24 岁，活力青春",
  "4": "美妆博主，28-32 岁，时尚表现力强",
}

export default function ConfirmPage() {
  const router = useRouter()
  const resetWizard = useWizardReset()
  const [generating, setGenerating] = useState(false)
  const [error, setError] = useState("")

  const {
    productCategory,
    productName,
    sellingPoints,
    targetAudience,
    productImages,
    adScene,
    duration,
    aspectRatio,
    style,
    characterMode,
    selectedCharId,
    characterDesc,
    characterRefBase64,
    characterRefMimeType,
    logoUploaded,
    primaryColor,
    secondaryColor,
    slogan,
    promoText,
  } = useWizardStore()
  return (
    <div className="mx-auto max-w-3xl">
      <WizardStepper currentStep="confirm" />

      <h1 className="text-2xl font-bold">确认 & 生成</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        生成前请确认你的设置。你可以返回任何步骤进行修改。
      </p>

      <div className="mt-6 space-y-3">
        {/* Product */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-3">
            <div className="flex items-center gap-2 text-sm font-semibold">
              <Package className="h-4 w-4 text-primary" />
              产品
            </div>
            <Link
              href="/projects/new/step/product"
              className="text-sm text-primary hover:underline"
            >
              编辑
            </Link>
          </CardHeader>
          <CardContent className="flex items-center gap-4 pt-0">
            <div className="flex h-16 w-16 items-center justify-center rounded-lg bg-gradient-to-br from-violet-800/50 to-indigo-900/50">
              <Film className="h-6 w-6 text-white/30" />
            </div>
            <div>
              <p className="font-semibold">{productName || "未设置"}</p>
              <Badge
                variant="secondary"
                className="mt-1 bg-zinc-800 text-xs text-zinc-300"
              >
                {productCategory || "未设置"}
              </Badge>
              <div className="mt-1.5 flex gap-1.5">
                {sellingPoints.length > 0 ? (
                  sellingPoints.map((point) => (
                    <Badge
                      key={point}
                      variant="secondary"
                      className="bg-zinc-800 text-xs text-zinc-400"
                    >
                      {point}
                    </Badge>
                  ))
                ) : (
                  <span className="text-xs text-zinc-500 italic">未设置</span>
                )}
              </div>
              <p className="mt-1 text-xs text-muted-foreground">
                Target: {targetAudience || "未设置"}
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Ad Settings */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-3">
            <div className="flex items-center gap-2 text-sm font-semibold">
              <Settings2 className="h-4 w-4 text-primary" />
              广告设置
            </div>
            <Link
              href="/projects/new/step/settings"
              className="text-sm text-primary hover:underline"
            >
              编辑
            </Link>
          </CardHeader>
          <CardContent className="grid grid-cols-4 gap-4 pt-0">
            <div>
              <p className="text-xs text-muted-foreground">场景</p>
              <p className="mt-0.5 text-sm font-medium">{SCENE_LABELS[adScene] || adScene}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">时长</p>
              <p className="mt-0.5 text-sm font-medium">{duration} 秒</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">画面比例</p>
              <p className="mt-0.5 text-sm font-medium">{aspectRatio} {aspectRatio === "9:16" ? "竖屏" : "横屏"}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">风格</p>
              <p className="mt-0.5 text-sm font-medium">{STYLE_LABELS[style] || style}</p>
            </div>
          </CardContent>
        </Card>

        {/* Character */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-3">
            <div className="flex items-center gap-2 text-sm font-semibold">
              <User className="h-4 w-4 text-primary" />
              人物
            </div>
            <Link
              href="/projects/new/step/character"
              className="text-sm text-primary hover:underline"
            >
              编辑
            </Link>
          </CardHeader>
          <CardContent className="flex items-center gap-3 pt-0">
            <div className="flex h-14 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-violet-800/50 to-indigo-900/50">
              <User className="h-5 w-5 text-white/30" />
            </div>
            <p className="text-sm">
              {characterMode === "ai"
                ? (selectedCharId ? CHARACTER_LABELS[selectedCharId] || "AI 推荐角色" : "未选择")
                : (characterDesc || "自定义角色")}
            </p>
          </CardContent>
        </Card>

        {/* Brand Elements */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-3">
            <div className="flex items-center gap-2 text-sm font-semibold">
              <Palette className="h-4 w-4 text-primary" />
              品牌元素
            </div>
            <Link
              href="/projects/new/step/branding"
              className="text-sm text-primary hover:underline"
            >
              编辑
            </Link>
          </CardHeader>
          <CardContent className="grid grid-cols-4 gap-4 pt-0">
            <div>
              <p className="text-xs text-muted-foreground">Logo</p>
              <p className="mt-0.5 text-sm font-medium">{logoUploaded ? "已上传" : "未上传"}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">颜色</p>
              <div className="mt-1 flex gap-1">
                <div className="h-5 w-5 rounded-full" style={{ backgroundColor: primaryColor }} />
                <div className="h-5 w-5 rounded-full" style={{ backgroundColor: secondaryColor }} />
              </div>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">标语</p>
              <p className="mt-0.5 text-sm text-zinc-500 italic">
                {slogan || "未提供"}
              </p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">促销</p>
              <p className="mt-0.5 text-sm text-zinc-500 italic">
                {promoText || "未提供"}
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
              预计生成时间：约 4 分钟
            </p>
            <p className="mt-0.5 text-sm text-muted-foreground">
              将消耗 1 个额度（剩余 38 个）
            </p>
            <p className="mt-0.5 text-sm text-muted-foreground">
              AI 将生成一条完整的 {duration} 秒 TVC 广告，包含 5 个镜头、一致性人物、配音和背景音乐。
            </p>
          </div>
        </div>
      </div>

      {error && (
        <div className="mt-4 rounded-lg bg-red-500/10 px-4 py-2 text-sm text-red-400">
          {error}
        </div>
      )}

      {/* Action bar */}
      <div className="sticky bottom-0 mt-8 flex items-center justify-between border-t border-border bg-background py-4">
        <Button variant="ghost" asChild>
          <Link href="/projects/new/step/branding">← 返回</Link>
        </Button>
        <Button
          size="lg"
          disabled={generating}
          onClick={async () => {
            setGenerating(true)
            setError("")
            try {
              const res = await fetch("/api/projects/create", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                  productCategory,
                  productName,
                  sellingPoints,
                  targetAudience,
                  productImages,
                  adScene,
                  duration,
                  aspectRatio,
                  style,
                  characterMode,
                  selectedCharId,
                  characterDesc,
                  characterRefBase64,
                  characterRefMimeType,
                  logoUploaded,
                  primaryColor,
                  secondaryColor,
                  slogan,
                  promoText,
                }),
              })
              if (!res.ok) {
                let errMsg = "创建失败"
                try { const d = await res.json(); errMsg = d.error || errMsg } catch {}
                throw new Error(errMsg)
              }
              const { data } = await res.json()

              // Store refs in sessionStorage for generate page to use
              sessionStorage.setItem(`project-refs-${data.projectId}`, JSON.stringify(data.refs))

              resetWizard()
              // Redirect immediately — AI generation happens on the generate page
              router.push(`/projects/${data.projectId}/generate`)
            } catch (err) {
              setError(err instanceof Error ? err.message : "创建失败，请重试")
              setGenerating(false)
            }
          }}
          className="bg-gradient-to-r from-indigo-500 to-violet-500 px-8 text-base hover:from-indigo-600 hover:to-violet-600"
        >
          {generating ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <Sparkles className="mr-2 h-4 w-4" />
          )}
          {generating ? "AI 生成中..." : "生成视频"}
        </Button>
      </div>
    </div>
  )
}
