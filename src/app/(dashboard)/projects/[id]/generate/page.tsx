"use client"

import { useEffect, useState, useRef } from "react"
import { useParams } from "next/navigation"
import Link from "next/link"
import { ArrowRight, Loader2, Check, AlertCircle, Film, ImageIcon, FileText } from "lucide-react"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

interface ShotData {
  id: string
  order: number
  shotType: string
  description: string
  descriptionEn: string | null
  voiceover: string | null
  duration: number
  transition: string
  imageData: string | null
  clipData: string | null
  clipStatus?: string
}

interface StageInfo {
  stage: string
  status: string
  message: string
  current?: number
  total?: number
}

export default function GenerationPage() {
  const params = useParams()
  const projectId = params.id as string

  const [projectName, setProjectName] = useState("加载中...")
  const [projectDuration, setProjectDuration] = useState(15)
  const [shots, setShots] = useState<ShotData[]>([])
  const [currentStage, setCurrentStage] = useState<StageInfo | null>(null)
  const [stageHistory, setStageHistory] = useState<StageInfo[]>([])
  const [isComplete, setIsComplete] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [generationStarted, setGenerationStarted] = useState(false)
  const startedRef = useRef(false)
  const [videoGenerating, setVideoGenerating] = useState(false)
  const [videoProgress, setVideoProgress] = useState<string | null>(null)
  const [videosComplete, setVideosComplete] = useState(false)

  // Load project info
  useEffect(() => {
    fetch(`/api/projects/${projectId}`)
      .then((r) => r.json())
      .then(({ data }) => {
        if (data) {
          setProjectName(data.name)
          setProjectDuration(data.duration)
          // If project already has scripts, it's already generated
          if (data.scripts?.[0]?.shots?.length > 0) {
            setShots(data.scripts[0].shots)
            setIsComplete(data.status === "COMPLETED")
            setGenerationStarted(true)
          }
        }
      })
      .catch(() => {})
  }, [projectId])

  async function startVideoGeneration() {
    setVideoGenerating(true)
    setVideoProgress("正在启动视频生成...")

    try {
      const res = await fetch(`/api/projects/${projectId}/generate-videos`, {
        method: "POST",
      })

      if (!res.ok || !res.body) {
        setError("视频生成请求失败")
        setVideoGenerating(false)
        return
      }

      const reader = res.body.getReader()
      const decoder = new TextDecoder()
      let buffer = ""

      while (true) {
        const { done, value } = await reader.read()
        if (done) break

        buffer += decoder.decode(value, { stream: true })
        const lines = buffer.split("\n\n")
        buffer = lines.pop() || ""

        for (const line of lines) {
          if (!line.startsWith("data: ")) continue
          try {
            const event = JSON.parse(line.slice(6))
            if (event.event === "progress") {
              setVideoProgress(event.message)
            } else if (event.event === "shotVideo") {
              setShots((prev) =>
                prev.map((s) =>
                  s.id === event.shotId ? { ...s, clipData: "generated", clipStatus: "done" } : s
                )
              )
              setVideoProgress(`已完成 ${event.current}/${event.total} 个视频`)
            } else if (event.event === "shotVideoError") {
              setShots((prev) =>
                prev.map((s) =>
                  s.id === event.shotId ? { ...s, clipStatus: "failed" } : s
                )
              )
            } else if (event.event === "complete") {
              setVideosComplete(true)
              setVideoProgress(null)
            }
          } catch {}
        }
      }
    } catch {
      setError("视频生成连接断开")
    } finally {
      setVideoGenerating(false)
    }
  }

  function startGeneration() {
    if (startedRef.current) return
    startedRef.current = true
    setGenerationStarted(true)
    setError(null)

    // Try to get refs from sessionStorage (passed from confirm page)
    const refsJson = typeof window !== "undefined"
      ? sessionStorage.getItem(`project-refs-${projectId}`)
      : null

    let refs = { productImages: [], characterRef: null }
    if (refsJson) {
      refs = JSON.parse(refsJson)
      sessionStorage.removeItem(`project-refs-${projectId}`)
    }

    fetch(`/api/projects/${projectId}/generate`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        productImages: refs.productImages,
        characterRef: refs.characterRef,
      }),
    }).then(async (res) => {
      if (!res.ok || !res.body) {
        setError("生成请求失败")
        return
      }

      const reader = res.body.getReader()
      const decoder = new TextDecoder()
      let buffer = ""

      while (true) {
        const { done, value } = await reader.read()
        if (done) break

        buffer += decoder.decode(value, { stream: true })
        const lines = buffer.split("\n\n")
        buffer = lines.pop() || ""

        for (const line of lines) {
          if (!line.startsWith("data: ")) continue
          try {
            const event = JSON.parse(line.slice(6))

            if (event.event === "progress") {
              setCurrentStage(event)
              if (event.status === "done") {
                setStageHistory((prev) => [...prev, event])
              }
            } else if (event.event === "shots") {
              setShots(event.shots)
            } else if (event.event === "shotImage") {
              setShots((prev) =>
                prev.map((s) =>
                  s.id === event.shotId ? { ...s, imageData: event.imageData } : s
                )
              )
            } else if (event.event === "shotVideo") {
              setShots((prev) =>
                prev.map((s) =>
                  s.id === event.shotId ? { ...s, clipData: "generated", clipStatus: "done" } : s
                )
              )
            } else if (event.event === "shotVideoError") {
              setShots((prev) =>
                prev.map((s) =>
                  s.id === event.shotId ? { ...s, clipStatus: "failed" } : s
                )
              )
            } else if (event.event === "complete") {
              setIsComplete(true)
              setCurrentStage(null)
            } else if (event.event === "error") {
              setError(event.message)
            }
          } catch {}
        }
      }
    }).catch((err) => {
      if (err.name !== "AbortError") {
        setError("连接断开，请刷新页面重试")
      }
    })
  }

  // Auto-start generation for new projects (from confirm page redirect)
  // or for GENERATING projects that don't have scripts yet
  useEffect(() => {
    if (generationStarted || startedRef.current) return
    if (shots.length > 0) return // Already has data

    // Check if sessionStorage has refs (from confirm page)
    const hasRefs = typeof window !== "undefined" && sessionStorage.getItem(`project-refs-${projectId}`)
    if (hasRefs) {
      startGeneration()
      return
    }

    // If project is in GENERATING state with no shots, also auto-start
    // (e.g., page was refreshed during generation)
    if (!isComplete && shots.length === 0 && generationStarted === false) {
      // Wait a moment for project data to load
      const timer = setTimeout(() => {
        if (!startedRef.current && shots.length === 0) {
          startGeneration()
        }
      }, 2000)
      return () => clearTimeout(timer)
    }
  }, [projectId, generationStarted, shots.length, isComplete])

  // Calculate progress
  const totalSteps = shots.length > 0 ? 1 + shots.length + shots.length : 3
  const completedImages = shots.filter((s) => s.imageData).length
  const completedVideos = shots.filter((s) => s.clipData).length
  const completedSteps = (stageHistory.some((s) => s.stage === "script") ? 1 : 0) + completedImages + completedVideos
  const progressPercent = totalSteps > 0 ? Math.round((completedSteps / totalSteps) * 100) : 0

  return (
    <>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold">{projectName} — 电梯广告 {projectDuration}s</h1>
          <Badge className={isComplete ? "mt-1 bg-emerald-500/10 text-emerald-500" : error ? "mt-1 bg-red-500/10 text-red-500" : "mt-1 bg-amber-500/10 text-amber-500"}>
            {isComplete ? "生成完成" : error ? "生成失败" : "生成中..."}
          </Badge>
        </div>
      </div>

      {/* Progress bar */}
      <Progress value={isComplete ? 100 : progressPercent} className="mt-3 h-2" />
      <p className="mt-1 text-xs text-muted-foreground">
        {isComplete
          ? "全部生成完成！可以进入编辑器查看。"
          : currentStage?.message || "准备中..."}
      </p>

      {error && (
        <div className="mt-3 flex items-center justify-between rounded-lg bg-red-500/10 px-4 py-2">
          <div className="flex items-center gap-2 text-sm text-red-400">
            <AlertCircle className="h-4 w-4 shrink-0" />
            {error}
          </div>
          <Button
            size="sm"
            variant="outline"
            onClick={() => {
              startedRef.current = false
              setGenerationStarted(false)
              setError(null)
              startGeneration()
            }}
          >
            重试
          </Button>
        </div>
      )}

      {/* Manual start button when generation hasn't started */}
      {!generationStarted && !isComplete && shots.length === 0 && !error && (
        <div className="mt-4 flex flex-col items-center rounded-xl border border-dashed border-zinc-700 p-8">
          <p className="text-sm text-zinc-400">AI 生成尚未开始</p>
          <Button
            className="mt-3 bg-gradient-to-r from-indigo-500 to-violet-500"
            onClick={() => startGeneration()}
          >
            开始生成
          </Button>
        </div>
      )}

      {/* Pipeline stages */}
      <div className="mt-6 grid grid-cols-3 gap-4">
        <StageCard
          icon={FileText}
          title="分镜头脚本"
          status={
            stageHistory.some((s) => s.stage === "script")
              ? "done"
              : currentStage?.stage === "script"
                ? "generating"
                : "pending"
          }
          detail={
            stageHistory.find((s) => s.stage === "script")?.message ||
            (currentStage?.stage === "script" ? currentStage.message : "等待中")
          }
        />
        <StageCard
          icon={ImageIcon}
          title="分镜头图片"
          status={
            stageHistory.some((s) => s.stage === "images")
              ? "done"
              : currentStage?.stage === "images"
                ? "generating"
                : "pending"
          }
          detail={
            stageHistory.find((s) => s.stage === "images")?.message ||
            (currentStage?.stage === "images" ? currentStage.message : "等待中")
          }
          progress={currentStage?.stage === "images" ? { current: currentStage.current || 0, total: currentStage.total || 1 } : undefined}
        />
        <StageCard
          icon={Film}
          title="视频生成"
          status={
            stageHistory.some((s) => s.stage === "videos")
              ? "done"
              : currentStage?.stage === "videos"
                ? "generating"
                : "pending"
          }
          detail={
            stageHistory.find((s) => s.stage === "videos")?.message ||
            (currentStage?.stage === "videos" ? currentStage.message : "等待中")
          }
          progress={currentStage?.stage === "videos" ? { current: currentStage.current || 0, total: currentStage.total || 1 } : undefined}
        />
      </div>

      {/* Shots list */}
      {shots.length > 0 && (
        <div className="mt-6 space-y-4">
          <h3 className="text-sm font-semibold">
            分镜头 — {shots.length} 个镜头 · 共 {shots.reduce((s, sh) => s + sh.duration, 0)} 秒
          </h3>
          {shots.map((shot) => (
            <Card key={shot.id} className="overflow-hidden">
              <CardContent className="p-0">
                <div className="flex gap-0">
                  {/* Left: storyboard image */}
                  <div className="w-1/2 shrink-0 bg-zinc-900">
                    {shot.imageData ? (
                      <img
                        src={shot.imageData}
                        alt={`镜头 ${shot.order} 分镜图`}
                        className="aspect-video w-full object-cover"
                      />
                    ) : (
                      <div className="flex aspect-video items-center justify-center">
                        <Loader2 className="h-5 w-5 animate-spin text-zinc-600" />
                      </div>
                    )}
                  </div>
                  {/* Right: info + video status */}
                  <div className="flex flex-1 flex-col p-4">
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary" className="bg-primary/10 text-xs text-primary">
                        镜头 {shot.order}
                      </Badge>
                      <Badge variant="secondary" className="bg-zinc-800 text-xs text-zinc-400">
                        {shot.shotType}
                      </Badge>
                      <span className="text-xs text-zinc-500">{shot.duration}s</span>
                      <Badge variant="secondary" className="bg-zinc-800 text-xs text-zinc-500">
                        {shot.transition}
                      </Badge>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-zinc-300">
                      {shot.description}
                    </p>
                    {shot.voiceover && (
                      <p className="mt-1 text-xs italic text-zinc-500">
                        配音：{shot.voiceover}
                      </p>
                    )}
                    <div className="mt-auto pt-2">
                      {shot.clipData ? (
                        <Badge className="bg-emerald-500/10 text-xs text-emerald-500">
                          <Check className="mr-1 h-3 w-3" />
                          视频已生成
                        </Badge>
                      ) : shot.clipStatus === "failed" ? (
                        <Badge className="bg-red-500/10 text-xs text-red-400">
                          <AlertCircle className="mr-1 h-3 w-3" />
                          视频生成失败
                        </Badge>
                      ) : shot.imageData && !isComplete ? (
                        <Badge className="bg-amber-500/10 text-xs text-amber-400">
                          <Loader2 className="mr-1 h-3 w-3 animate-spin" />
                          等待视频生成
                        </Badge>
                      ) : shot.imageData ? (
                        <Badge className="bg-zinc-700 text-xs text-zinc-400">
                          仅分镜图
                        </Badge>
                      ) : (
                        <Badge className="bg-zinc-800 text-xs text-zinc-500">
                          等待中
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Video generation section */}
      {isComplete && shots.some((s) => s.imageData) && (
        <VideoGenerationSection
          shots={shots}
          videoGenerating={videoGenerating}
          videoProgress={videoProgress}
          videosComplete={videosComplete}
          onStartVideoGeneration={() => {
            setVideosComplete(false)
            startVideoGeneration()
          }}
        />
      )}

      {/* Bottom bar */}
      <div className="mt-8 flex items-center justify-between border-t border-border pt-4">
        <Button variant="ghost" asChild>
          <Link href="/dashboard">返回工作台</Link>
        </Button>
        {isComplete ? (
          <Button asChild>
            <Link href={`/projects/${projectId}/edit`}>
              进入编辑器
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        ) : (
          <Button disabled>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            生成中...
          </Button>
        )}
      </div>
    </>
  )
}

function VideoGenerationSection({
  shots,
  videoGenerating,
  videoProgress,
  videosComplete,
  onStartVideoGeneration,
}: {
  shots: ShotData[]
  videoGenerating: boolean
  videoProgress: string | null
  videosComplete: boolean
  onStartVideoGeneration: () => void
}) {
  const failedCount = shots.filter((s) => s.clipStatus === "failed").length
  const pendingCount = shots.filter((s) => s.imageData && !s.clipData && s.clipStatus !== "failed").length
  const needsVideo = failedCount + pendingCount
  const allDone = videosComplete || (needsVideo === 0 && shots.some((s) => s.clipData))

  return (
    <div className="mt-6 rounded-xl border border-border bg-card p-5">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-semibold">
            {allDone && failedCount === 0
              ? "✅ 视频生成完成"
              : videoGenerating
                ? "🎬 正在生成视频..."
                : failedCount > 0
                  ? `⚠️ ${failedCount} 个视频生成失败`
                  : "🎬 基于分镜图生成视频"}
          </h3>
          <p className="mt-1 text-xs text-muted-foreground">
            {allDone && failedCount === 0
              ? "所有镜头视频已生成完成，进入编辑器查看"
              : videoGenerating
                ? videoProgress || "处理中..."
                : failedCount > 0
                  ? `点击重新生成，将自动重试 ${failedCount} 个失败的视频`
                  : `将基于 ${needsVideo} 张分镜图生成对应视频`}
          </p>
        </div>
        {!videoGenerating && needsVideo > 0 && (
          <Button
            onClick={onStartVideoGeneration}
            className="bg-gradient-to-r from-indigo-500 to-violet-500"
          >
            <Film className="mr-2 h-4 w-4" />
            {failedCount > 0 ? `重新生成 (${failedCount})` : "生成视频"}
          </Button>
        )}
        {videoGenerating && (
          <Button disabled>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            生成中...
          </Button>
        )}
      </div>
      {videoGenerating && (
        <Progress
          value={
            shots.length > 0
              ? (shots.filter((s) => s.clipData || s.clipStatus === "failed").length /
                  shots.filter((s) => s.imageData).length) *
                100
              : 0
          }
          className="mt-3 h-1.5"
        />
      )}
    </div>
  )
}

function StageCard({
  icon: Icon,
  title,
  status,
  detail,
  progress,
}: {
  icon: React.ElementType
  title: string
  status: "pending" | "generating" | "done"
  detail: string
  progress?: { current: number; total: number }
}) {
  return (
    <Card className={status === "generating" ? "border-primary/30" : ""}>
      <CardContent className="p-4">
        <div className="flex items-center gap-2">
          {status === "done" ? (
            <Check className="h-4 w-4 text-emerald-500" />
          ) : status === "generating" ? (
            <Loader2 className="h-4 w-4 animate-spin text-primary" />
          ) : (
            <Icon className="h-4 w-4 text-zinc-500" />
          )}
          <span className="text-sm font-semibold">{title}</span>
        </div>
        <p className="mt-1 text-xs text-muted-foreground">{detail}</p>
        {progress && (
          <Progress
            value={(progress.current / progress.total) * 100}
            className="mt-2 h-1"
          />
        )}
      </CardContent>
    </Card>
  )
}
