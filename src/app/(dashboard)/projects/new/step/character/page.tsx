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
import { useWizardStore } from "@/stores/wizard-store"

const AI_CHARACTERS = [
  {
    id: "1",
    name: "年轻职场女性",
    details: "年龄：25-30 · 自信、自然美",
    bestFor: "面向年轻女性的护肤品",
    gradient: "from-violet-800/50 to-indigo-900/50",
  },
  {
    id: "2",
    name: "优雅成熟女性",
    details: "年龄：35-40 · 精致、温暖微笑",
    bestFor: "高端护肤、抗衰老",
    gradient: "from-rose-800/50 to-pink-900/50",
  },
  {
    id: "3",
    name: "清新大学生",
    details: "年龄：20-24 · 活力、青春光彩",
    bestFor: "平价护肤、学生群体",
    gradient: "from-cyan-800/50 to-teal-900/50",
  },
  {
    id: "4",
    name: "美妆博主",
    details: "年龄：28-32 · 时尚、表现力强",
    bestFor: "社交媒体风格广告",
    gradient: "from-amber-800/50 to-orange-900/50",
  },
]

const QUICK_TAGS = {
  gender: ["女性", "男性"],
  age: ["20s", "30s", "40s", "50s"],
  style: ["职业", "休闲", "运动", "优雅"],
}

const PREVIEW_SLOTS = ["正面", "3/4 侧面", "全身正面", "全身侧面"]

export default function CharacterPage() {
  const store = useWizardStore()

  const [mode, setMode] = useState<"ai" | "custom">(store.characterMode)
  const [selectedChar, setSelectedChar] = useState<string | null>(store.selectedCharId)
  const [selectedTags, setSelectedTags] = useState<Record<string, string>>({
    gender: "女性",
    age: "20s",
  })
  const [generating, setGenerating] = useState(false)

  function updateMode(value: "ai" | "custom") {
    setMode(value)
    store.setCharacter({ characterMode: value })
  }

  function updateSelectedChar(id: string) {
    setSelectedChar(id)
    store.setCharacter({ selectedCharId: id })
  }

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
                    适合：{char.bestFor}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
          <Button variant="ghost" className="mt-3 text-sm" size="sm">
            <RefreshCw className="mr-2 h-3.5 w-3.5" />
            重新推荐
          </Button>
        </>
      )}

      {/* Custom Description */}
      {mode === "custom" && (
        <>
          <Textarea
            className="mt-4 h-40"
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
          <Button
            onClick={handleGeneratePreview}
            className="mt-4 w-full"
            disabled={generating}
          >
            {generating ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : null}
            {generating ? "生成中..." : "生成人物预览"}
          </Button>
        </>
      )}

      {/* Character Preview */}
      {(mode === "ai" && selectedChar) && (
        <Card className="mt-6">
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold">人物预览</h3>
              <Button variant="ghost" size="sm">
                <RefreshCw className="mr-1.5 h-3.5 w-3.5" />
                重新生成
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
    </div>
  )
}
