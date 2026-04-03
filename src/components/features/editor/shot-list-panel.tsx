"use client"

import { RefreshCw, Pencil, Trash2, Plus, Film } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export interface Shot {
  id: number
  type: string
  duration: string
  voiceover: string
  thumbnailGradient: string
}

export const MOCK_SHOTS: Shot[] = [
  {
    id: 1,
    type: "Close-up",
    duration: "3s",
    voiceover: '"Dull skin holding you back?"',
    thumbnailGradient: "from-rose-900/40 to-zinc-900",
  },
  {
    id: 2,
    type: "Product",
    duration: "2s",
    voiceover: '"XX Serum, dual brightening power"',
    thumbnailGradient: "from-violet-900/40 to-zinc-900",
  },
  {
    id: 3,
    type: "Medium",
    duration: "5s",
    voiceover: '"Niacinamide + VC dual formula, 28-day visible brightening"',
    thumbnailGradient: "from-indigo-900/40 to-zinc-900",
  },
  {
    id: 4,
    type: "Split-screen",
    duration: "3s",
    voiceover: '"One bottle for bare-face confidence"',
    thumbnailGradient: "from-emerald-900/40 to-zinc-900",
  },
  {
    id: 5,
    type: "End-frame",
    duration: "2s",
    voiceover: '"Search XX Serum, limited 20% off"',
    thumbnailGradient: "from-amber-900/40 to-zinc-900",
  },
]

interface ShotListPanelProps {
  shots: Shot[]
  selectedId: number
  onSelect: (id: number) => void
}

export function ShotListPanel({
  shots,
  selectedId,
  onSelect,
}: ShotListPanelProps) {
  return (
    <div className="flex h-full w-[280px] flex-col border-r border-border bg-card">
      <div className="border-b border-border px-4 py-3">
        <h3 className="text-sm font-semibold">Shots</h3>
        <p className="text-xs text-muted-foreground">
          {shots.length} shots &middot; 15s total
        </p>
      </div>

      <div className="flex-1 space-y-2 overflow-y-auto p-3">
        {shots.map((shot) => (
          <div
            key={shot.id}
            onClick={() => onSelect(shot.id)}
            className={cn(
              "cursor-pointer rounded-lg border p-3 transition-colors",
              selectedId === shot.id
                ? "border-l-[3px] border-l-primary border-t-border border-r-border border-b-border bg-zinc-800/50"
                : "border-border hover:border-zinc-700"
            )}
          >
            <div className="flex items-center gap-2">
              <Badge
                variant="secondary"
                className="bg-primary/10 text-[10px] text-primary"
              >
                Shot {shot.id}
              </Badge>
              <Badge
                variant="secondary"
                className="bg-zinc-800 text-[10px] text-zinc-400"
              >
                {shot.duration}
              </Badge>
              <Badge
                variant="secondary"
                className="bg-zinc-800 text-[10px] text-zinc-400"
              >
                {shot.type}
              </Badge>
            </div>

            {/* Thumbnail */}
            <div
              className={cn(
                "mt-2 flex aspect-video items-center justify-center rounded-md bg-gradient-to-br",
                shot.thumbnailGradient
              )}
            >
              <Film className="h-5 w-5 text-white/20" />
            </div>

            {/* Voiceover preview */}
            <p className="mt-2 line-clamp-2 text-[11px] italic text-zinc-500">
              {shot.voiceover}
            </p>

            {/* Actions */}
            <div className="mt-2 flex gap-1">
              {[
                { icon: RefreshCw, label: "Regenerate shot" },
                { icon: Pencil, label: "Edit prompt" },
                { icon: Trash2, label: "Delete shot" },
              ].map(({ icon: Icon, label }) => (
                <button
                  key={label}
                  aria-label={label}
                  className="rounded p-1 text-zinc-600 hover:bg-zinc-800 hover:text-zinc-300"
                  onClick={(e) => e.stopPropagation()}
                >
                  <Icon className="h-3.5 w-3.5" />
                </button>
              ))}
            </div>
          </div>
        ))}

        <Button variant="ghost" size="sm" className="w-full text-xs">
          <Plus className="mr-1.5 h-3.5 w-3.5" />
          Add Shot
        </Button>
      </div>
    </div>
  )
}
