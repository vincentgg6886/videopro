"use client"

import { Repeat, VolumeX } from "lucide-react"
import { cn } from "@/lib/utils"
import type { Shot } from "./shot-list-panel"

interface TimelineBarProps {
  shots: Shot[]
  selectedId: number
  onSelect: (id: number) => void
}

export function TimelineBar({ shots, selectedId, onSelect }: TimelineBarProps) {
  const durations = shots.map((s) => parseInt(s.duration) || 1)
  const totalDuration = durations.reduce((sum, d) => sum + d, 0)

  return (
    <div className="border-t border-border bg-card px-4 py-3">
      {/* Time ruler */}
      <div className="mb-1 flex items-center justify-between text-[10px] text-zinc-600">
        {Array.from({ length: 16 }, (_, i) => (
          <span key={i} className={i % 5 === 0 ? "text-zinc-500" : ""}>
            {i % 5 === 0 ? `${i}s` : "|"}
          </span>
        ))}
      </div>

      {/* Shot blocks */}
      <div className="flex gap-0.5">
        {shots.map((shot, i) => (
          <div
            key={shot.id}
            onClick={() => onSelect(shot.id)}
            className={cn(
              "flex h-10 cursor-pointer items-center justify-center rounded border text-xs font-medium transition-colors",
              selectedId === shot.id
                ? "border-primary bg-primary/20 text-primary"
                : "border-zinc-800 bg-zinc-800/50 text-zinc-400 hover:bg-zinc-800"
            )}
            style={{ width: `${(durations[i] / totalDuration) * 100}%` }}
          >
            S{shot.id}
          </div>
        ))}
      </div>

      {/* Playhead indicator */}
      <div className="relative mt-1 h-0.5 bg-zinc-800">
        <div
          className="absolute top-0 h-full bg-primary transition-all"
          style={{ width: "35%" }}
        />
        <div
          className="absolute -top-1 h-2.5 w-0.5 bg-primary"
          style={{ left: "35%" }}
        />
      </div>

      {/* Controls */}
      <div className="mt-2 flex items-center justify-between text-xs text-muted-foreground">
        <span>{totalDuration}.0s 总计</span>
        <div className="flex items-center gap-3">
          <button aria-label="Toggle loop playback" className="flex items-center gap-1 hover:text-foreground">
            <Repeat className="h-3.5 w-3.5" />
            循环
          </button>
          <button aria-label="Toggle mute" className="flex items-center gap-1 hover:text-foreground">
            <VolumeX className="h-3.5 w-3.5" />
            静音
          </button>
        </div>
      </div>
    </div>
  )
}
