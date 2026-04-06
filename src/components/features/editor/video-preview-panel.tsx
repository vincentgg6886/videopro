"use client"

import { useRef, useEffect } from "react"
import { Play, Image as ImageIcon } from "lucide-react"
import type { Shot } from "./shot-list-panel"
import { cn } from "@/lib/utils"

interface VideoPreviewPanelProps {
  shots: Shot[]
  selectedShotId: number
  aspectRatio?: string
  onShotEnd?: (nextShotId: number) => void
}

export function VideoPreviewPanel({ shots, selectedShotId, aspectRatio = "9:16", onShotEnd }: VideoPreviewPanelProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const shot = shots.find((s) => s.id === selectedShotId) ?? shots[0]

  const isLandscape = aspectRatio === "16:9"
  const aspectClass = isLandscape ? "aspect-video" : "aspect-[9/16]"
  const maxWidthClass = isLandscape ? "max-w-[560px]" : "max-w-[320px]"

  useEffect(() => {
    if (videoRef.current && shot.clipData) {
      videoRef.current.play().catch(() => {})
    }
  }, [selectedShotId, shot.clipData])

  function handleVideoEnded() {
    const currentIdx = shots.findIndex((s) => s.id === selectedShotId)
    if (currentIdx < shots.length - 1 && onShotEnd) {
      onShotEnd(shots[currentIdx + 1].id)
    }
  }

  function getVideoSrc(url: string): string {
    if (url.includes("volces.com") || url.includes("volcengine.com")) {
      return `/api/proxy-download?url=${encodeURIComponent(url)}`
    }
    return url
  }

  return (
    <div className="flex flex-1 flex-col items-center justify-center bg-background p-6">
      <div className={cn("relative w-full", maxWidthClass)}>
        {shot.clipData ? (
          <div className="overflow-hidden rounded-xl border border-zinc-800">
            <video
              ref={videoRef}
              key={`video-${shot.id}`}
              src={getVideoSrc(shot.clipData)}
              className={cn(aspectClass, "w-full object-contain bg-black")}
              controls
              muted
              onEnded={handleVideoEnded}
            />
          </div>
        ) : shot.imageData ? (
          <div className="relative overflow-hidden rounded-xl border border-zinc-800">
            <img
              src={shot.imageData}
              alt={`镜头 ${shot.id}`}
              className={cn(aspectClass, "w-full object-contain bg-black")}
            />
            <div className="absolute bottom-2 left-2 flex items-center gap-1 rounded bg-amber-500/80 px-2 py-0.5 text-[10px] text-white">
              <ImageIcon className="h-3 w-3" />
              分镜图
            </div>
          </div>
        ) : (
          <div
            className={cn(
              "flex items-center justify-center overflow-hidden rounded-xl border border-zinc-800 bg-gradient-to-br",
              aspectClass,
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
        <span>第 {shot.id} 个镜头，共 {shots.length} 个</span>
        <span className="text-zinc-700">|</span>
        <span>{shot.type}</span>
        <span className="text-zinc-700">|</span>
        <span>{shot.duration}</span>
        <span className="text-zinc-700">|</span>
        <span>{aspectRatio}</span>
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
