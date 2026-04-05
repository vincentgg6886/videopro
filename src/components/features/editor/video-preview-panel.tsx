"use client"

import { Play } from "lucide-react"
import type { Shot } from "./shot-list-panel"
import { cn } from "@/lib/utils"

interface VideoPreviewPanelProps {
  shot: Shot
  totalShots?: number
}

export function VideoPreviewPanel({ shot, totalShots = 5 }: VideoPreviewPanelProps) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center bg-background p-6">
      <div className="relative w-full max-w-[320px]">
        {shot.clipData ? (
          <div className="overflow-hidden rounded-xl border border-zinc-800">
            <video
              src={shot.clipData}
              className="aspect-[9/16] w-full object-cover"
              controls
              autoPlay
              loop
              muted
            />
          </div>
        ) : shot.imageData ? (
          <div className="relative overflow-hidden rounded-xl border border-zinc-800">
            <img
              src={shot.imageData}
              alt={`镜头 ${shot.id}`}
              className="aspect-[9/16] w-full object-cover"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-black/30 backdrop-blur">
                <Play className="h-7 w-7 text-white" />
              </div>
            </div>
            <div className="absolute bottom-2 left-2 rounded bg-black/60 px-2 py-0.5 text-[10px] text-zinc-300">
              视频生成中...
            </div>
          </div>
        ) : (
          <div
            className={cn(
              "flex aspect-[9/16] items-center justify-center overflow-hidden rounded-xl border border-zinc-800 bg-gradient-to-br",
              shot.thumbnailGradient
            )}
          >
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/10 backdrop-blur">
              <Play className="h-7 w-7 text-white" />
            </div>
          </div>
        )}
      </div>

      <div className="mt-3 flex items-center gap-3 text-xs text-muted-foreground">
        <span>第 {shot.id} 个镜头，共 {totalShots} 个</span>
        <span className="text-zinc-700">|</span>
        <span>{shot.type}</span>
        <span className="text-zinc-700">|</span>
        <span>{shot.duration}</span>
        {shot.clipData && (
          <>
            <span className="text-zinc-700">|</span>
            <span className="text-emerald-500">已生成视频</span>
          </>
        )}
      </div>
    </div>
  )
}
