"use client"

import { useEffect, useState } from "react"
import { useParams } from "next/navigation"
import Link from "next/link"
import {
  ArrowLeft,
  Play,
  SkipBack,
  SkipForward,
  MoreHorizontal,
  Loader2,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { ShotListPanel } from "@/components/features/editor/shot-list-panel"
import type { Shot } from "@/components/features/editor/shot-list-panel"
import { VideoPreviewPanel } from "@/components/features/editor/video-preview-panel"
import { ShotPropertiesPanel } from "@/components/features/editor/shot-properties-panel"
import { TimelineBar } from "@/components/features/editor/timeline-bar"

const GRADIENTS = [
  "from-rose-900/40 to-zinc-900",
  "from-violet-900/40 to-zinc-900",
  "from-indigo-900/40 to-zinc-900",
  "from-emerald-900/40 to-zinc-900",
  "from-amber-900/40 to-zinc-900",
  "from-cyan-900/40 to-zinc-900",
  "from-blue-900/40 to-zinc-900",
]

interface ShotData {
  id: string
  order: number
  shotType: string
  description: string
  voiceover: string | null
  duration: number
  transition: string
  imageData: string | null
  clipData: string | null
}

interface ProjectData {
  id: string
  name: string
  duration: number
  aspectRatio: string
  status: string
  scripts: {
    id: string
    shots: ShotData[]
  }[]
}

export default function EditorPage() {
  const params = useParams()
  const projectId = params.id as string

  const [project, setProject] = useState<ProjectData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [selectedShotId, setSelectedShotId] = useState<number>(1)

  useEffect(() => {
    async function fetchProject() {
      try {
        const res = await fetch(`/api/projects/${projectId}`)
        if (!res.ok) throw new Error("加载失败")
        const { data } = await res.json()
        setProject(data)
        // Select the first shot by default
        if (data?.scripts?.[0]?.shots?.length > 0) {
          setSelectedShotId(data.scripts[0].shots[0].order)
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : "加载失败")
      } finally {
        setLoading(false)
      }
    }
    fetchProject()
  }, [projectId])

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <span className="ml-3 text-muted-foreground">加载项目数据...</span>
      </div>
    )
  }

  if (error || !project) {
    return (
      <div className="flex h-screen flex-col items-center justify-center">
        <p className="text-red-400">{error || "项目不存在"}</p>
        <Button asChild className="mt-4" variant="ghost">
          <Link href="/dashboard">返回工作台</Link>
        </Button>
      </div>
    )
  }

  const rawShots = project.scripts?.[0]?.shots ?? []
  const [shots, setShots] = useState<Shot[]>([])
  const [regenerating, setRegenerating] = useState<number | null>(null)

  useEffect(() => {
    if (rawShots.length > 0 && shots.length === 0) {
      setShots(rawShots.map((shot, index) => ({
        id: shot.order,
        dbId: shot.id,
        type: shot.shotType,
        duration: `${shot.duration}s`,
        voiceover: shot.voiceover || "",
        thumbnailGradient: GRADIENTS[index % GRADIENTS.length],
        imageData: shot.imageData || null,
        clipData: shot.clipData || null,
        description: shot.description,
      })))
    }
  }, [rawShots.length])

  async function handleRegenerate(shot: Shot) {
    setRegenerating(shot.id)
    try {
      const res = await fetch(`/api/shots/${shot.dbId}/regenerate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "image" }),
      })
      if (!res.ok) {
        const data = await res.json()
        alert(data.error || "重新生成失败")
        return
      }
      const { data } = await res.json()
      setShots((prev) =>
        prev.map((s) =>
          s.id === shot.id
            ? { ...s, imageData: data.imageData, clipData: null }
            : s
        )
      )
    } catch {
      alert("重新生成失败，请重试")
    } finally {
      setRegenerating(null)
    }
  }

  const selectedShot = shots.find((s) => s.id === selectedShotId) ?? shots[0]
  const totalDuration = rawShots.reduce((sum, s) => sum + s.duration, 0)

  return (
    <div className="-mx-8 -my-8 flex h-screen flex-col">
      {/* Top toolbar */}
      <div className="flex h-16 shrink-0 items-center justify-between border-b border-border bg-card px-4">
        <div className="flex items-center gap-3">
          <Link href="/dashboard">
            <ArrowLeft className="h-5 w-5 text-muted-foreground hover:text-foreground" />
          </Link>
          <span className="text-sm font-medium">{project.name}</span>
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
            00:00.0 / {String(Math.floor(totalDuration / 60)).padStart(2, "0")}:
            {String(totalDuration % 60).padStart(2, "0")}.0
          </span>
        </div>

        <div className="flex items-center gap-2">
          <Button
            className="bg-gradient-to-r from-indigo-500 to-violet-500 text-sm"
            asChild
          >
            <Link href={`/projects/${projectId}/export`}>导出</Link>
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
          shots={shots}
          selectedId={selectedShotId}
          onSelect={setSelectedShotId}
          onRegenerate={handleRegenerate}
        />

        {/* Center: Video preview with sequential playback */}
        <VideoPreviewPanel
          shots={shots}
          selectedShotId={selectedShotId}
          onShotEnd={(nextId) => setSelectedShotId(nextId)}
        />

        {/* Right: Properties */}
        <ShotPropertiesPanel shot={selectedShot} />
      </div>

      {/* Bottom: Timeline */}
      <TimelineBar
        shots={shots}
        selectedId={selectedShotId}
        onSelect={setSelectedShotId}
      />
    </div>
  )
}
