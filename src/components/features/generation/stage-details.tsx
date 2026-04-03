"use client"

import {
  Check,
  ChevronDown,
  ChevronRight,
  User,
  ImageIcon,
  Loader2,
  Film,
} from "lucide-react"
import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

const SHOT_LIST = [
  {
    number: 1,
    type: "Close-up",
    duration: "3s",
    description:
      "Young woman examining her skin in the mirror, touching her face with concern, natural light, shallow depth of field",
    voiceover: '"皮肤暗沉没光泽？"',
  },
  {
    number: 2,
    type: "Product",
    duration: "2s",
    description:
      "Serum bottle at 45° angle, liquid drop falling from dropper, soft light reflection, macro shot",
    voiceover: '"XX 精华，双重焕亮"',
  },
  {
    number: 3,
    type: "Medium",
    duration: "5s",
    description:
      "Woman at vanity table applying serum, gentle patting motions, expression transitions from focused to satisfied smile",
    voiceover:
      '"烟酰胺+VC 双效配方，28 天肉眼可见提亮"',
  },
  {
    number: 4,
    type: "Split-screen",
    duration: "3s",
    description:
      "Split screen: left side dull skin vs right side radiant glowing skin after use",
    voiceover: '"一瓶开启素颜自信"',
  },
  {
    number: 5,
    type: "End-frame",
    duration: "2s",
    description:
      "Product centered, logo above, promo text below, brand color background",
    voiceover: '"搜索 XX 精华，限时 8 折"',
  },
]

export function StageDetails() {
  const [expandedStages, setExpandedStages] = useState<Record<string, boolean>>(
    {
      analysis: false,
      script: true,
      assets: true,
    }
  )

  function toggleStage(id: string) {
    setExpandedStages((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  return (
    <div className="space-y-3">
      {/* Stage 1 — Analysis (collapsed) */}
      <Card>
        <button
          onClick={() => toggleStage("analysis")}
          className="flex w-full items-center justify-between p-4"
        >
          <div className="flex items-center gap-2">
            <Check className="h-4 w-4 text-emerald-500" />
            <span className="text-sm font-semibold">产品分析</span>
            <span className="text-xs text-muted-foreground">
              — 护肤精华，已识别 4 个卖点
            </span>
          </div>
          {expandedStages.analysis ? (
            <ChevronDown className="h-4 w-4 text-zinc-500" />
          ) : (
            <ChevronRight className="h-4 w-4 text-zinc-500" />
          )}
        </button>
      </Card>

      {/* Stage 2 — Script (expanded) */}
      <Card>
        <button
          onClick={() => toggleStage("script")}
          className="flex w-full items-center justify-between p-4 pb-0"
        >
          <div className="flex items-center gap-2">
            <Check className="h-4 w-4 text-emerald-500" />
            <span className="text-sm font-semibold">创意脚本</span>
          </div>
          {expandedStages.script ? (
            <ChevronDown className="h-4 w-4 text-zinc-500" />
          ) : (
            <ChevronRight className="h-4 w-4 text-zinc-500" />
          )}
        </button>
        {expandedStages.script && (
          <CardContent className="space-y-2 px-4 pb-4 pt-3">
            {SHOT_LIST.map((shot) => (
              <div
                key={shot.number}
                className="rounded-lg bg-zinc-900/60 p-3"
              >
                <div className="flex items-center gap-2">
                  <Badge
                    variant="secondary"
                    className="bg-primary/10 text-xs text-primary"
                  >
                    Shot {shot.number}
                  </Badge>
                  <Badge
                    variant="secondary"
                    className="bg-zinc-800 text-xs text-zinc-400"
                  >
                    {shot.type}
                  </Badge>
                  <span className="text-xs text-zinc-500">{shot.duration}</span>
                </div>
                <p className="mt-1.5 text-xs text-zinc-300">
                  {shot.description}
                </p>
                <p className="mt-1 text-xs italic text-zinc-500">
                  {shot.voiceover}
                </p>
              </div>
            ))}
          </CardContent>
        )}
      </Card>

      {/* Stage 3 — Assets (in progress) */}
      <Card className="border-primary/30">
        <button
          onClick={() => toggleStage("assets")}
          className="flex w-full items-center justify-between p-4 pb-0"
        >
          <div className="flex items-center gap-2">
            <Loader2 className="h-4 w-4 animate-spin text-primary" />
            <span className="text-sm font-semibold">素材生成</span>
            <Badge className="bg-primary/10 text-xs text-primary">
              进行中
            </Badge>
          </div>
          {expandedStages.assets ? (
            <ChevronDown className="h-4 w-4 text-zinc-500" />
          ) : (
            <ChevronRight className="h-4 w-4 text-zinc-500" />
          )}
        </button>
        {expandedStages.assets && (
          <CardContent className="space-y-4 px-4 pb-4 pt-3">
            {/* Character */}
            <div>
              <p className="mb-2 text-xs font-medium text-zinc-400">
                人物生成
              </p>
              <div className="grid grid-cols-4 gap-2">
                {["正面", "3/4 侧面", "全身正面", "全身侧面"].map(
                  (label, i) => (
                    <div key={label} className="text-center">
                      <div
                        className={cn(
                          "flex h-20 items-center justify-center rounded-lg",
                          i < 2
                            ? "bg-gradient-to-br from-violet-900/30 to-indigo-900/30"
                            : "animate-pulse bg-zinc-800"
                        )}
                      >
                        {i < 2 ? (
                          <User className="h-6 w-6 text-white/20" />
                        ) : (
                          <Loader2 className="h-4 w-4 animate-spin text-zinc-600" />
                        )}
                      </div>
                      <p className="mt-1 text-[10px] text-zinc-500">{label}</p>
                    </div>
                  )
                )}
              </div>
            </div>

            {/* Product */}
            <div>
              <p className="mb-2 text-xs font-medium text-zinc-400">
                产品素材
              </p>
              <div className="grid grid-cols-3 gap-2">
                {["原图", "抠图", "增强"].map((label, i) => (
                  <div key={label} className="text-center">
                    <div
                      className={cn(
                        "flex h-20 items-center justify-center rounded-lg",
                        i < 2
                          ? "bg-gradient-to-br from-amber-900/20 to-zinc-900"
                          : "animate-pulse bg-zinc-800"
                      )}
                    >
                      {i < 2 ? (
                        <ImageIcon className="h-6 w-6 text-white/20" />
                      ) : (
                        <Loader2 className="h-4 w-4 animate-spin text-zinc-600" />
                      )}
                    </div>
                    <p className="mt-1 text-[10px] text-zinc-500">{label}</p>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        )}
      </Card>
    </div>
  )
}
