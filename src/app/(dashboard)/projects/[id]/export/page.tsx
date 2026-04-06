"use client"

import { useEffect, useState } from "react"
import { useParams } from "next/navigation"
import Link from "next/link"
import {
  Download,
  Film,
  ImageIcon,
  FileText,
  Loader2,
  Check,
  ArrowLeft,
  Play,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"

interface ShotExport {
  order: number
  shotType: string
  description: string
  voiceover: string | null
  duration: number
  hasImage: boolean
  hasVideo: boolean
  videoUrl: string | null
  imageData: string | null
}

interface ExportData {
  project: {
    id: string
    name: string
    duration: number
    aspectRatio: string
    style: string
  }
  shots: ShotExport[]
  videoCount: number
  totalShots: number
}

export default function ExportPage() {
  const params = useParams()
  const projectId = params.id as string

  const [data, setData] = useState<ExportData | null>(null)
  const [loading, setLoading] = useState(true)
  const [downloading, setDownloading] = useState<number | null>(null)
  const [downloadingAll, setDownloadingAll] = useState(false)
  const [downloadedCount, setDownloadedCount] = useState(0)

  useEffect(() => {
    fetch(`/api/projects/${projectId}/export`)
      .then((r) => r.json())
      .then(({ data }) => setData(data))
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [projectId])

  async function downloadVideo(url: string, filename: string, shotOrder?: number) {
    if (shotOrder !== undefined) setDownloading(shotOrder)
    try {
      const res = await fetch(url)
      const blob = await res.blob()
      const a = document.createElement("a")
      a.href = URL.createObjectURL(blob)
      a.download = filename
      a.click()
      URL.revokeObjectURL(a.href)
    } catch {
      alert("下载失败，请重试")
    } finally {
      setDownloading(null)
    }
  }

  async function downloadAllVideos() {
    if (!data) return
    const videoShots = data.shots.filter((s) => s.hasVideo && s.videoUrl)
    if (videoShots.length === 0) return

    setDownloadingAll(true)
    setDownloadedCount(0)

    for (const shot of videoShots) {
      try {
        const res = await fetch(shot.videoUrl!)
        const blob = await res.blob()
        const a = document.createElement("a")
        a.href = URL.createObjectURL(blob)
        a.download = `${data.project.name}_镜头${shot.order}.mp4`
        a.click()
        URL.revokeObjectURL(a.href)
        setDownloadedCount((prev) => prev + 1)
        await new Promise((r) => setTimeout(r, 500))
      } catch {
        // Skip failed
      }
    }
    setDownloadingAll(false)
  }

  function downloadStoryboard(shot: ShotExport) {
    if (!shot.imageData) return
    const a = document.createElement("a")
    a.href = shot.imageData
    a.download = `${data?.project.name || "项目"}_分镜${shot.order}.png`
    a.click()
  }

  function downloadScript() {
    if (!data) return
    let text = `${data.project.name} — 分镜头脚本\n`
    text += `时长: ${data.project.duration}s | 比例: ${data.project.aspectRatio} | 风格: ${data.project.style}\n`
    text += `${"=".repeat(50)}\n\n`
    for (const shot of data.shots) {
      text += `【镜头 ${shot.order}】${shot.shotType} | ${shot.duration}s\n`
      text += `画面: ${shot.description}\n`
      if (shot.voiceover) text += `配音: ${shot.voiceover}\n`
      text += `\n`
    }
    const blob = new Blob([text], { type: "text/plain;charset=utf-8" })
    const a = document.createElement("a")
    a.href = URL.createObjectURL(blob)
    a.download = `${data.project.name}_脚本.txt`
    a.click()
    URL.revokeObjectURL(a.href)
  }

  if (loading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <Loader2 className="h-6 w-6 animate-spin text-primary" />
      </div>
    )
  }

  if (!data) {
    return (
      <div className="flex h-64 flex-col items-center justify-center">
        <p className="text-red-400">项目不存在</p>
        <Button asChild className="mt-4" variant="ghost">
          <Link href="/dashboard">返回工作台</Link>
        </Button>
      </div>
    )
  }

  const videoShots = data.shots.filter((s) => s.hasVideo)
  const imageShots = data.shots.filter((s) => s.hasImage)

  return (
    <>
      <div className="flex items-center gap-3">
        <Link href={`/projects/${projectId}/edit`}>
          <ArrowLeft className="h-5 w-5 text-muted-foreground hover:text-foreground" />
        </Link>
        <div>
          <h1 className="text-2xl font-bold">导出</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {data.project.name} — {data.project.duration}s · {data.project.aspectRatio}
          </p>
        </div>
      </div>

      {/* Stats */}
      <div className="mt-6 grid grid-cols-3 gap-4">
        <Card>
          <CardContent className="flex items-center gap-3 p-4">
            <Film className="h-5 w-5 text-primary" />
            <div>
              <p className="text-2xl font-bold">{videoShots.length}</p>
              <p className="text-xs text-muted-foreground">个视频</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-3 p-4">
            <ImageIcon className="h-5 w-5 text-primary" />
            <div>
              <p className="text-2xl font-bold">{imageShots.length}</p>
              <p className="text-xs text-muted-foreground">张分镜图</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-3 p-4">
            <Play className="h-5 w-5 text-primary" />
            <div>
              <p className="text-2xl font-bold">{data.project.duration}s</p>
              <p className="text-xs text-muted-foreground">总时长</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Download all */}
      {videoShots.length > 0 && (
        <Card className="mt-6">
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-semibold">下载全部视频</h2>
                <p className="mt-0.5 text-sm text-muted-foreground">
                  {videoShots.length} 个镜头，1080p · {data.project.aspectRatio}
                </p>
              </div>
              <Button
                onClick={downloadAllVideos}
                disabled={downloadingAll}
                className="bg-gradient-to-r from-indigo-500 to-violet-500"
              >
                {downloadingAll ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <Download className="mr-2 h-4 w-4" />
                )}
                {downloadingAll ? `${downloadedCount}/${videoShots.length}` : "下载全部"}
              </Button>
            </div>
            {downloadingAll && (
              <Progress value={(downloadedCount / videoShots.length) * 100} className="mt-3 h-1.5" />
            )}
          </CardContent>
        </Card>
      )}

      {/* Per-shot downloads */}
      <div className="mt-6">
        <h2 className="mb-3 font-semibold">逐镜头下载</h2>
        <div className="space-y-3">
          {data.shots.map((shot) => (
            <Card key={shot.order}>
              <CardContent className="flex items-center gap-4 p-4">
                <div className="h-14 w-24 shrink-0 overflow-hidden rounded-lg bg-zinc-900">
                  {shot.imageData ? (
                    <img src={shot.imageData} alt={`镜头 ${shot.order}`} className="h-full w-full object-cover" />
                  ) : (
                    <div className="flex h-full items-center justify-center">
                      <Film className="h-4 w-4 text-zinc-700" />
                    </div>
                  )}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary" className="bg-primary/10 text-xs text-primary">
                      镜头 {shot.order}
                    </Badge>
                    <span className="text-xs text-zinc-500">{shot.duration}s</span>
                    {shot.hasVideo && (
                      <Badge className="bg-emerald-500/10 text-[10px] text-emerald-500">
                        <Check className="mr-0.5 h-3 w-3" />视频
                      </Badge>
                    )}
                  </div>
                  <p className="mt-1 line-clamp-1 text-xs text-zinc-400">{shot.description}</p>
                </div>
                <div className="flex gap-2">
                  {shot.hasVideo && shot.videoUrl && (
                    <Button
                      size="sm"
                      variant="outline"
                      disabled={downloading === shot.order}
                      onClick={() => downloadVideo(shot.videoUrl!, `${data.project.name}_镜头${shot.order}.mp4`, shot.order)}
                    >
                      {downloading === shot.order ? <Loader2 className="mr-1 h-3 w-3 animate-spin" /> : <Film className="mr-1 h-3 w-3" />}
                      视频
                    </Button>
                  )}
                  {shot.hasImage && (
                    <Button size="sm" variant="ghost" onClick={() => downloadStoryboard(shot)}>
                      <ImageIcon className="mr-1 h-3 w-3" />分镜图
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Script download */}
      <div className="mt-6">
        <h2 className="mb-3 font-semibold">其他</h2>
        <Card className="cursor-pointer transition-colors hover:border-zinc-600" onClick={downloadScript}>
          <CardContent className="flex items-center gap-3 p-4">
            <FileText className="h-5 w-5 text-primary" />
            <div>
              <p className="text-sm font-medium">分镜头脚本</p>
              <p className="text-xs text-muted-foreground">TXT 格式，含画面描述和配音文案</p>
            </div>
            <Download className="ml-auto h-4 w-4 text-zinc-500" />
          </CardContent>
        </Card>
      </div>

      <div className="mt-8 flex justify-between border-t border-border pt-4">
        <Button variant="ghost" asChild>
          <Link href={`/projects/${projectId}/edit`}>← 返回编辑器</Link>
        </Button>
        <Button variant="ghost" asChild>
          <Link href="/dashboard">返回工作台</Link>
        </Button>
      </div>
    </>
  )
}
