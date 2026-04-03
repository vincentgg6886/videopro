"use client"

import { useState } from "react"
import Link from "next/link"
import {
  ArrowLeft,
  Play,
  SkipBack,
  SkipForward,
  MoreHorizontal,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  ShotListPanel,
  MOCK_SHOTS,
} from "@/components/features/editor/shot-list-panel"
import { VideoPreviewPanel } from "@/components/features/editor/video-preview-panel"
import { ShotPropertiesPanel } from "@/components/features/editor/shot-properties-panel"
import { TimelineBar } from "@/components/features/editor/timeline-bar"

export default function EditorPage() {
  const [selectedShotId, setSelectedShotId] = useState(3)
  const selectedShot =
    MOCK_SHOTS.find((s) => s.id === selectedShotId) ?? MOCK_SHOTS[0]

  return (
    <div className="-mx-8 -my-8 flex h-screen flex-col">
      {/* Top toolbar */}
      <div className="flex h-16 shrink-0 items-center justify-between border-b border-border bg-card px-4">
        <div className="flex items-center gap-3">
          <Link href="/dashboard">
            <ArrowLeft className="h-5 w-5 text-muted-foreground hover:text-foreground" />
          </Link>
          <span className="text-sm font-medium">
            XX Brightening Serum — Elevator Ad
          </span>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="h-8 w-8">
            <SkipBack className="h-4 w-4" />
          </Button>
          <Button
            size="icon"
            className="h-10 w-10 rounded-full bg-primary hover:bg-primary/90"
          >
            <Play className="h-5 w-5 fill-white" />
          </Button>
          <Button variant="ghost" size="icon" className="h-8 w-8">
            <SkipForward className="h-4 w-4" />
          </Button>
          <span className="ml-2 font-mono text-xs text-muted-foreground">
            00:05.0 / 00:15.0
          </span>
        </div>

        <div className="flex items-center gap-2">
          <Button
            className="bg-gradient-to-r from-indigo-500 to-violet-500 text-sm"
            asChild
          >
            <Link href="/projects/demo/export">Export</Link>
          </Button>
          <Button variant="ghost" size="icon" className="h-8 w-8">
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Three-panel layout */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left: Shot list */}
        <ShotListPanel
          shots={MOCK_SHOTS}
          selectedId={selectedShotId}
          onSelect={setSelectedShotId}
        />

        {/* Center: Video preview */}
        <VideoPreviewPanel shot={selectedShot} />

        {/* Right: Properties */}
        <ShotPropertiesPanel shot={selectedShot} />
      </div>

      {/* Bottom: Timeline */}
      <TimelineBar
        shots={MOCK_SHOTS}
        selectedId={selectedShotId}
        onSelect={setSelectedShotId}
      />
    </div>
  )
}
