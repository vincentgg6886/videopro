"use client"

import { ArrowRight } from "lucide-react"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  PipelineStages,
  MOCK_STAGES,
} from "@/components/features/generation/pipeline-stages"
import { StageDetails } from "@/components/features/generation/stage-details"
import { LivePreview } from "@/components/features/generation/live-preview"

export default function GenerationPage() {
  return (
    <>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold">
            XX 亮白精华 — 电梯广告 15s
          </h1>
          <div className="mt-1 flex items-center gap-2">
            <Badge className="bg-amber-500/10 text-amber-500">
              <span className="mr-1.5 inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-amber-500" />
              生成中...
            </Badge>
          </div>
        </div>
        <span className="text-sm text-muted-foreground">
          预计剩余：约 2 分钟
        </span>
      </div>

      {/* Overall progress */}
      <Progress value={60} className="mt-3 h-1" />

      {/* Pipeline */}
      <div className="mt-8 rounded-xl border border-border bg-card p-6">
        <PipelineStages stages={MOCK_STAGES} />
      </div>

      {/* Main content: details + preview */}
      <div className="mt-6 grid grid-cols-5 gap-6">
        {/* Left: stage details */}
        <div className="col-span-3">
          <StageDetails />
        </div>

        {/* Right: live preview */}
        <div className="col-span-2">
          <LivePreview />
        </div>
      </div>

      {/* Bottom bar */}
      <div className="mt-8 flex items-center justify-between border-t border-border pt-4">
        <Button variant="ghost" className="text-red-400 hover:text-red-300">
          取消生成
        </Button>
        <span className="text-sm text-muted-foreground">已用时 02:34</span>
        <Button disabled className="opacity-50">
          进入编辑器
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </div>
    </>
  )
}
