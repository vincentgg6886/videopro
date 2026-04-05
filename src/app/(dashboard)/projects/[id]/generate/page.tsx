"use client"

import { useEffect, useState } from "react"
import { useParams } from "next/navigation"
import { ArrowRight, Loader2 } from "lucide-react"
import Link from "next/link"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
  PipelineStages,
  MOCK_STAGES,
} from "@/components/features/generation/pipeline-stages"
import { LivePreview } from "@/components/features/generation/live-preview"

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

export default function GenerationPage() {
  const params = useParams()
  const projectId = params.id as string
  const [project, setProject] = useState<ProjectData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    async function fetchProject() {
      try {
        const res = await fetch(`/api/projects/${projectId}`)
        if (!res.ok) throw new Error("加载失败")
        const { data } = await res.json()
        setProject(data)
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
      <div className="flex items-center justify-center py-24">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <span className="ml-3 text-muted-foreground">加载项目数据...</span>
      </div>
    )
  }

  if (error || !project) {
    return (
      <div className="py-24 text-center">
        <p className="text-red-400">{error || "项目不存在"}</p>
        <Button asChild className="mt-4" variant="ghost">
          <Link href="/dashboard">返回工作台</Link>
        </Button>
      </div>
    )
  }

  const shots = project.scripts?.[0]?.shots || []
  const isCompleted = project.status === "COMPLETED"

  // Build stages based on real status
  const stages = MOCK_STAGES.map((stage) => {
    if (stage.id === "analysis" || stage.id === "script") {
      return { ...stage, status: "completed" as const, detail: "已完成" }
    }
    if (stage.id === "assets" || stage.id === "postprod") {
      return {
        ...stage,
        status: "pending" as const,
        detail: "等待视频生成 API 接入",
        subDetail: undefined,
      }
    }
    return stage
  })

  return (
    <>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold">
            {project.name} — 电梯广告 {project.duration}s
          </h1>
          <div className="mt-1 flex items-center gap-2">
            <Badge
              className={
                isCompleted
                  ? "bg-emerald-500/10 text-emerald-500"
                  : "bg-amber-500/10 text-amber-500"
              }
            >
              {isCompleted ? "脚本已生成" : "生成中..."}
            </Badge>
          </div>
        </div>
      </div>

      {/* Overall progress */}
      <Progress value={isCompleted ? 50 : 30} className="mt-3 h-1" />
      <p className="mt-1 text-xs text-muted-foreground">
        {isCompleted
          ? "Stage 1-2 已完成（产品分析 + 脚本生成），Stage 3-4 等待视频生成 API 接入"
          : "正在生成中..."}
      </p>

      {/* Pipeline */}
      <div className="mt-8 rounded-xl border border-border bg-card p-6">
        <PipelineStages stages={stages} />
      </div>

      {/* Real shot list */}
      {shots.length > 0 && (
        <div className="mt-6 grid grid-cols-5 gap-6">
          <div className="col-span-3 space-y-3">
            <Card>
              <CardContent className="p-4">
                <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold">
                  <span className="text-emerald-500">✓</span>
                  AI 生成的分镜头脚本 — {shots.length} 个镜头
                </h3>
                <div className="space-y-2">
                  {shots.map((shot) => (
                    <div
                      key={shot.id}
                      className="rounded-lg bg-zinc-900/60 p-3"
                    >
                      <div className="flex items-center gap-2">
                        <Badge
                          variant="secondary"
                          className="bg-primary/10 text-xs text-primary"
                        >
                          镜头 {shot.order}
                        </Badge>
                        <Badge
                          variant="secondary"
                          className="bg-zinc-800 text-xs text-zinc-400"
                        >
                          {shot.shotType}
                        </Badge>
                        <span className="text-xs text-zinc-500">
                          {shot.duration}s
                        </span>
                        <Badge
                          variant="secondary"
                          className="bg-zinc-800 text-xs text-zinc-500"
                        >
                          {shot.transition}
                        </Badge>
                      </div>
                      {shot.clipData ? (
                        <video
                          src={shot.clipData}
                          className="mt-2 w-full rounded-lg"
                          controls
                          muted
                          loop
                        />
                      ) : shot.imageData ? (
                        <img
                          src={shot.imageData}
                          alt={`镜头 ${shot.order}`}
                          className="mt-2 w-full rounded-lg"
                        />
                      ) : null}
                      <p className="mt-1.5 text-xs text-zinc-300">
                        {shot.description}
                      </p>
                      {shot.voiceover && (
                        <p className="mt-1 text-xs italic text-zinc-500">
                          配音：{shot.voiceover}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="col-span-2">
            <LivePreview />
          </div>
        </div>
      )}

      {/* Bottom bar */}
      <div className="mt-8 flex items-center justify-between border-t border-border pt-4">
        <Button variant="ghost" asChild>
          <Link href="/dashboard">返回工作台</Link>
        </Button>
        {isCompleted ? (
          <Button asChild>
            <Link href={`/projects/${projectId}/edit`}>
              进入编辑器
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        ) : (
          <Button disabled>
            进入编辑器
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        )}
      </div>
    </>
  )
}
