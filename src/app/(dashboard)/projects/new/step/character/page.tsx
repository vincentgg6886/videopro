"use client"

import { useState } from "react"
import { RefreshCw, User, ImageOff, Loader2, FolderOpen } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { WizardStepper } from "@/components/features/wizard/wizard-stepper"
import { WizardActions } from "@/components/features/wizard/wizard-actions"
import { cn } from "@/lib/utils"
import { useWizardStore } from "@/stores/wizard-store"
import { AssetPickerModal } from "@/components/features/wizard/asset-picker-modal"

const AI_CHARACTERS = [
  {
    id: "1",
    name: "年轻职场女性",
    details: "年龄：25-30 · 自信、自然美",
    bestFor: "面向年轻女性的护肤品",
    emoji: "👩‍💼",
    desc: "A confident 25-30 year old professional Chinese woman with natural beauty, shoulder-length black hair, wearing a smart casual blouse, warm and approachable smile",
  },
  {
    id: "2",
    name: "优雅成熟女性",
    details: "年龄：35-40 · 精致、温暖微笑",
    bestFor: "高端护肤、抗衰老",
    emoji: "👩‍🦰",
    desc: "An elegant 35-40 year old sophisticated Chinese woman with a warm smile, styled hair, wearing a premium silk blouse, graceful and refined appearance",
  },
  {
    id: "3",
    name: "清新大学生",
    details: "年龄：20-24 · 活力、青春光彩",
    bestFor: "平价护肤、学生群体",
    emoji: "👧",
    desc: "A fresh-faced 20-24 year old Chinese college student girl with youthful glow, ponytail hair, wearing a casual sweater, energetic and cheerful expression",
  },
  {
    id: "4",
    name: "美妆博主",
    details: "年龄：28-32 · 时尚、表现力强",
    bestFor: "社交媒体风格广告",
    emoji: "💄",
    desc: "A trendy 28-32 year old Chinese beauty influencer with expressive features, fashionable makeup, styled hair, wearing a stylish outfit, confident and camera-ready",
  },
]

const QUICK_TAGS = {
  gender: ["女性", "男性"],
  age: ["20s", "30s", "40s", "50s"],
  style: ["职业", "休闲", "运动", "优雅"],
}

const VIEW_TYPES = ["正面", "3/4 侧面", "全身正面", "全身侧面"]

type PreviewImage = {
  base64: string
  mimeType: string
} | null

export default function CharacterPage() {
  const store = useWizardStore()

  const [mode, setMode] = useState<"ai" | "custom">(store.characterMode)
  const [selectedChar, setSelectedChar] = useState<string | null>(store.selectedCharId)
  const [selectedTags, setSelectedTags] = useState<Record<string, string>>({
    gender: "女性",
    age: "20s",
  })
  const [previews, setPreviews] = useState<PreviewImage[]>([null, null, null, null])
  const [generatingIdx, setGeneratingIdx] = useState<number | null>(null)
  const [generatingAll, setGeneratingAll] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [showAssetPicker, setShowAssetPicker] = useState(false)

  function updateMode(value: "ai" | "custom") {
    setMode(value)
    store.setCharacter({ characterMode: value })
  }

  function updateSelectedChar(id: string) {
    setSelectedChar(id)
    store.setCharacter({ selectedCharId: id })
    // Reset previews when character changes
    setPreviews([null, null, null, null])
    setError(null)
  }

  function toggleTag(category: string, value: string) {
    setSelectedTags((prev) => ({
      ...prev,
      [category]: prev[category] === value ? "" : value,
    }))
  }

  function getCharacterDescription(): string {
    if (mode === "ai" && selectedChar) {
      const char = AI_CHARACTERS.find((c) => c.id === selectedChar)
      return char?.desc || ""
    }
    return store.characterDesc || ""
  }

  async function generateSinglePreview(index: number) {
    const desc = getCharacterDescription()
    if (!desc) {
      setError("请先选择人物形象或输入描述")
      return
    }

    setGeneratingIdx(index)
    setError(null)

    try {
      const res = await fetch("/api/ai/generate-character", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          description: desc,
          viewType: VIEW_TYPES[index],
        }),
      })

      if (!res.ok) {
        const data = await res.json()
        throw new Error(data.error || "生成失败")
      }

      const { data } = await res.json()
      setPreviews((prev) => {
        const next = [...prev]
        next[index] = { base64: data.base64, mimeType: data.mimeType }
        return next
      })
    } catch (err) {
      setError(err instanceof Error ? err.message : "人物图像生成失败")
    } finally {
      setGeneratingIdx(null)
    }
  }

  async function generateAllPreviews() {
    const desc = getCharacterDescription()
    if (!desc) {
      setError("请先选择人物形象或输入描述")
      return
    }

    setGeneratingAll(true)
    setError(null)
    setPreviews([null, null, null, null])

    // Step 1: Generate front view first (no reference)
    setGeneratingIdx(0)
    let frontImage: PreviewImage = null
    try {
      const res = await fetch("/api/ai/generate-character", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          description: desc,
          viewType: VIEW_TYPES[0],
        }),
      })

      if (!res.ok) {
        const data = await res.json()
        throw new Error(data.error || "生成正面照失败")
      }

      const { data } = await res.json()
      frontImage = { base64: data.base64, mimeType: data.mimeType }
      // Save reference image to store for use in shot generation
      store.setCharacter({
        characterRefBase64: data.base64,
        characterRefMimeType: data.mimeType,
      })
      // Auto-save character to asset library
      fetch("/api/assets", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: mode === "ai" ? (AI_CHARACTERS.find((c) => c.id === selectedChar)?.name || "AI 人物") : "自定义人物",
          type: "CHARACTER_IMAGE",
          data: data.base64,
          mimeType: data.mimeType,
        }),
      }).catch(() => {})
      setPreviews((prev) => {
        const next = [...prev]
        next[0] = frontImage
        return next
      })
    } catch (err) {
      setError(err instanceof Error ? err.message : "人物图像生成失败")
      setGeneratingIdx(null)
      setGeneratingAll(false)
      return
    }

    // Step 2: Generate remaining views with front view as reference
    for (let i = 1; i < VIEW_TYPES.length; i++) {
      setGeneratingIdx(i)
      try {
        const res = await fetch("/api/ai/generate-character", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            description: desc,
            viewType: VIEW_TYPES[i],
            referenceBase64: frontImage?.base64,
            referenceMimeType: frontImage?.mimeType,
          }),
        })

        if (!res.ok) {
          const data = await res.json()
          throw new Error(data.error || `生成${VIEW_TYPES[i]}失败`)
        }

        const { data } = await res.json()
        setPreviews((prev) => {
          const next = [...prev]
          next[i] = { base64: data.base64, mimeType: data.mimeType }
          return next
        })
      } catch (err) {
        setError(err instanceof Error ? err.message : "人物图像生成失败")
        break
      }
    }

    setGeneratingIdx(null)
    setGeneratingAll(false)
  }

  function handleCharacterAssetSelected(assets: Array<{ id: string; data: string; mimeType: string }>) {
    if (assets.length > 0) {
      const asset = assets[0]
      store.setCharacter({
        characterRefBase64: asset.data,
        characterRefMimeType: asset.mimeType,
      })
      setPreviews([
        { base64: asset.data, mimeType: asset.mimeType },
        null, null, null,
      ])
    }
  }

  const selectedCharData = AI_CHARACTERS.find((c) => c.id === selectedChar)
  const showPreview = (mode === "ai" && selectedChar) || (mode === "custom" && store.characterDesc)

  return (
    <div className="mx-auto max-w-3xl">
      <WizardStepper currentStep="character" />

      <h1 className="text-2xl font-bold">人物设定</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        设定广告中出现的人物形象。AI 将生成一致性角色。
      </p>

      {/* Mode toggle */}
      <div className="mt-6 flex rounded-lg bg-zinc-800 p-1">
        <button
          onClick={() => updateMode("ai")}
          className={cn(
            "flex-1 rounded-md px-4 py-2 text-sm font-medium transition-colors",
            mode === "ai"
              ? "bg-primary text-white"
              : "text-zinc-400 hover:text-zinc-200"
          )}
        >
          AI 推荐
        </button>
        <button
          onClick={() => updateMode("custom")}
          className={cn(
            "flex-1 rounded-md px-4 py-2 text-sm font-medium transition-colors",
            mode === "custom"
              ? "bg-primary text-white"
              : "text-zinc-400 hover:text-zinc-200"
          )}
        >
          自定义描述
        </button>
      </div>

      <Button variant="outline" size="sm" className="mt-3" onClick={() => setShowAssetPicker(true)}>
        <FolderOpen className="mr-1.5 h-4 w-4" />
        从素材库选择人物
      </Button>

      {/* AI Recommend */}
      {mode === "ai" && (
        <>
          <p className="mt-4 text-sm text-muted-foreground">
            基于你的产品（{store.productName || "未设置"}），我们推荐以下人物形象：
          </p>
          <div className="mt-3 grid grid-cols-2 gap-3">
            {AI_CHARACTERS.map((char) => (
              <Card
                key={char.id}
                onClick={() => updateSelectedChar(char.id)}
                className={cn(
                  "cursor-pointer transition-colors",
                  selectedChar === char.id
                    ? "border-primary bg-primary/5"
                    : "hover:border-zinc-600"
                )}
              >
                <CardContent className="flex items-start gap-3 p-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-zinc-800 text-2xl">
                    {char.emoji}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <div
                        className={cn(
                          "h-4 w-4 shrink-0 rounded-full border-2",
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
                      适合：{char.bestFor}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </>
      )}

      {/* Custom Description */}
      {mode === "custom" && (
        <>
          <Textarea
            className="mt-4 h-32"
            placeholder='描述你想要的广告人物形象。例如：一位 28 岁的职场女性，齐肩黑发，温暖微笑，穿着白色衬衫。她应该看起来自信且亲切，像是朋友在推荐产品。'
            value={store.characterDesc}
            onChange={(e) => store.setCharacter({ characterDesc: e.target.value })}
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
        </>
      )}

      {/* Character Preview */}
      {showPreview && (
        <Card className="mt-6">
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-semibold">人物预览</h3>
                {mode === "ai" && selectedCharData && (
                  <Badge variant="secondary" className="bg-primary/10 text-primary">
                    {selectedCharData.name}
                  </Badge>
                )}
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={generateAllPreviews}
                disabled={generatingAll}
              >
                {generatingAll ? (
                  <Loader2 className="mr-1.5 h-3.5 w-3.5 animate-spin" />
                ) : (
                  <RefreshCw className="mr-1.5 h-3.5 w-3.5" />
                )}
                {generatingAll ? "生成中..." : "生成预览"}
              </Button>
            </div>

            {error && (
              <p className="mt-2 text-xs text-red-400">{error}</p>
            )}

            <div className="mt-3 grid grid-cols-4 gap-3">
              {VIEW_TYPES.map((slot, i) => (
                <div key={slot} className="text-center">
                  <div
                    className="relative flex aspect-[3/4] cursor-pointer items-center justify-center overflow-hidden rounded-lg bg-zinc-800/60 transition-colors hover:bg-zinc-800"
                    onClick={() => !generatingAll && generateSinglePreview(i)}
                  >
                    {generatingIdx === i ? (
                      <Loader2 className="h-6 w-6 animate-spin text-primary" />
                    ) : previews[i] ? (
                      <img
                        src={`data:${previews[i]!.mimeType};base64,${previews[i]!.base64}`}
                        alt={slot}
                        className="h-full w-full object-contain"
                      />
                    ) : (
                      <div className="flex flex-col items-center gap-1">
                        <ImageOff className="h-5 w-5 text-zinc-600" />
                        <span className="text-[10px] text-zinc-600">点击生成</span>
                      </div>
                    )}
                  </div>
                  <p className="mt-1.5 text-xs text-muted-foreground">{slot}</p>
                </div>
              ))}
            </div>

            <p className="mt-3 flex items-center gap-1.5 text-xs text-zinc-500">
              <User className="h-3 w-3" />
              人物形象将在所有镜头中保持一致
            </p>
          </CardContent>
        </Card>
      )}

      <WizardActions
        backHref="/projects/new/step/settings"
        backLabel="返回"
        nextHref="/projects/new/step/branding"
        nextLabel="下一步：品牌元素"
      />

      <AssetPickerModal
        open={showAssetPicker}
        onClose={() => setShowAssetPicker(false)}
        assetType="CHARACTER_IMAGE"
        onSelect={handleCharacterAssetSelected}
        multiple={false}
        title="选择人物素材"
      />
    </div>
  )
}
