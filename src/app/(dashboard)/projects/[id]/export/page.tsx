"use client"

import { useEffect, useRef, useState } from "react"
import { useParams } from "next/navigation"
import Link from "next/link"
import {
  Download,
  Film,
  Loader2,
  ArrowLeft,
  Play,
  Pause,
  SkipForward,
  SkipBack,
  FileText,
  ImageIcon,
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
  project: { id: string; name: string; duration: number; aspectRatio: string; style: string }
  shots: ShotExport[]
  videoCount: number
  totalShots: number
}

export default function ExportPage() {
  const params = useParams()
  const projectId = params.id as string

  const [data, setData] = useState<ExportData | null>(null)
  const [loading, setLoading] = useState(true)

  // Preview player state
  const videoRef = useRef<HTMLVideoElement>(null)
  const [currentShotIdx, setCurrentShotIdx] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)

  // Export state
  const [merging, setMerging] = useState(false)
  const [mergeProgress, setMergeProgress] = useState("")
  const [mergedUrl, setMergedUrl] = useState<string | null>(null)

  useEffect(() => {
    fetch(`/api/projects/${projectId}/export`)
      .then((r) => r.json())
      .then(({ data }) => setData(data))
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [projectId])

  const videoShots = data?.shots.filter((s) => s.hasVideo && s.videoUrl) || []
  const currentShot = videoShots[currentShotIdx]
  const isLandscape = data?.project.aspectRatio === "16:9"

  function proxyUrl(url: string | null): string {
    if (!url) return ""
    if (url.includes("volces.com") || url.includes("volcengine.com")) {
      return `/api/proxy-download?url=${encodeURIComponent(url)}`
    }
    return url
  }

  function playPause() {
    if (!videoRef.current) return
    if (isPlaying) {
      videoRef.current.pause()
      setIsPlaying(false)
    } else {
      videoRef.current.play()
      setIsPlaying(true)
    }
  }

  function nextShot() {
    if (currentShotIdx < videoShots.length - 1) {
      setCurrentShotIdx(currentShotIdx + 1)
      setIsPlaying(true)
    }
  }

  function prevShot() {
    if (currentShotIdx > 0) {
      setCurrentShotIdx(currentShotIdx - 1)
      setIsPlaying(true)
    }
  }

  function handleVideoEnded() {
    if (currentShotIdx < videoShots.length - 1) {
      setCurrentShotIdx(currentShotIdx + 1)
      // Auto-play next
    } else {
      setIsPlaying(false)
    }
  }

  useEffect(() => {
    if (videoRef.current && isPlaying) {
      videoRef.current.play().catch(() => {})
    }
  }, [currentShotIdx, isPlaying])

  async function mergeAndDownload() {
    if (videoShots.length === 0) return

    setMerging(true)
    setMergeProgress("正在下载视频片段...")

    try {
      // Download all video blobs via proxy (avoid CORS)
      const videoBlobs: Blob[] = []
      for (let i = 0; i < videoShots.length; i++) {
        setMergeProgress(`下载镜头 ${i + 1}/${videoShots.length}...`)
        const proxyUrl = `/api/proxy-download?url=${encodeURIComponent(videoShots[i].videoUrl!)}`
        const res = await fetch(proxyUrl)
        if (!res.ok) throw new Error(`下载镜头 ${i + 1} 失败`)
        const blob = await res.blob()
        videoBlobs.push(blob)
      }

      if (videoBlobs.length === 1) {
        // Single video, just download directly
        const url = URL.createObjectURL(videoBlobs[0])
        downloadFile(url, `${data!.project.name}_完整广告.mp4`)
        URL.revokeObjectURL(url)
        setMerging(false)
        setMergeProgress("")
        return
      }

      // Try ffmpeg.wasm merge
      setMergeProgress("正在合并视频（加载 FFmpeg）...")

      try {
        const { FFmpeg } = await import("@ffmpeg/ffmpeg")
        const { fetchFile } = await import("@ffmpeg/util")

        const ffmpeg = new FFmpeg()
        await ffmpeg.load()

        setMergeProgress("正在合并视频...")

        // Write each video to ffmpeg filesystem
        const fileList: string[] = []
        for (let i = 0; i < videoBlobs.length; i++) {
          const filename = `input${i}.mp4`
          const data = await fetchFile(videoBlobs[i])
          await ffmpeg.writeFile(filename, data)
          fileList.push(`file '${filename}'`)
        }

        // Write concat file list
        await ffmpeg.writeFile("list.txt", fileList.join("\n"))

        // Merge using concat demuxer
        await ffmpeg.exec(["-f", "concat", "-safe", "0", "-i", "list.txt", "-c", "copy", "output.mp4"])

        // Read output
        const outputData = await ffmpeg.readFile("output.mp4")
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const outputBlob = new Blob([outputData as any], { type: "video/mp4" })
        const url = URL.createObjectURL(outputBlob)

        setMergedUrl(url)
        downloadFile(url, `${data!.project.name}_完整广告.mp4`)
      } catch (ffmpegErr) {
        console.error("FFmpeg merge failed, downloading separately:", ffmpegErr)
        setMergeProgress("合并失败，正在分别下载各镜头...")

        // Fallback: download each video separately
        for (let i = 0; i < videoBlobs.length; i++) {
          const url = URL.createObjectURL(videoBlobs[i])
          downloadFile(url, `${data!.project.name}_镜头${videoShots[i].order}.mp4`)
          URL.revokeObjectURL(url)
          await new Promise((r) => setTimeout(r, 500))
        }
      }
    } catch (err) {
      alert("导出失败，请重试")
      console.error(err)
    } finally {
      setMerging(false)
      setMergeProgress("")
    }
  }

  function downloadFile(url: string, filename: string) {
    const a = document.createElement("a")
    a.href = url
    a.download = filename
    a.click()
  }

  function downloadScript() {
    if (!data) return
    let text = `${data.project.name} — 分镜头脚本\n`
    text += `时长: ${data.project.duration}s | 比例: ${data.project.aspectRatio}\n`
    text += `${"=".repeat(50)}\n\n`
    for (const shot of data.shots) {
      text += `【镜头 ${shot.order}】${shot.shotType} | ${shot.duration}s\n`
      text += `画面: ${shot.description}\n`
      if (shot.voiceover) text += `配音: ${shot.voiceover}\n`
      text += `\n`
    }
    const blob = new Blob([text], { type: "text/plain;charset=utf-8" })
    downloadFile(URL.createObjectURL(blob), `${data.project.name}_脚本.txt`)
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
        <Button asChild variant="ghost"><Link href="/dashboard">返回工作台</Link></Button>
      </div>
    )
  }

  return (
    <>
      <div className="flex items-center gap-3">
        <Link href={`/projects/${projectId}/edit`}>
          <ArrowLeft className="h-5 w-5 text-muted-foreground hover:text-foreground" />
        </Link>
        <div>
          <h1 className="text-2xl font-bold">导出视频</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {data.project.name} — {data.project.duration}s · {data.project.aspectRatio}
          </p>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-6">
        {/* Left: Video Preview */}
        <div>
          <h2 className="mb-3 font-semibold">视频预览</h2>
          {videoShots.length > 0 ? (
            <Card className="overflow-hidden">
              <div className="bg-black">
                <video
                  ref={videoRef}
                  key={`preview-${currentShotIdx}`}
                  src={proxyUrl(currentShot?.videoUrl || null)}
                  className={`w-full ${isLandscape ? "aspect-video" : "aspect-[9/16] max-h-[500px] mx-auto"} object-contain`}
                  onEnded={handleVideoEnded}
                  onPlay={() => setIsPlaying(true)}
                  onPause={() => setIsPlaying(false)}
                  muted
                />
              </div>
              {/* Player controls */}
              <CardContent className="p-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    <Button variant="ghost" size="icon" className="h-8 w-8" onClick={prevShot} disabled={currentShotIdx === 0}>
                      <SkipBack className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-9 w-9" onClick={playPause}>
                      {isPlaying ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
                    </Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8" onClick={nextShot} disabled={currentShotIdx >= videoShots.length - 1}>
                      <SkipForward className="h-4 w-4" />
                    </Button>
                  </div>
                  <div className="text-xs text-muted-foreground">
                    镜头 {currentShotIdx + 1} / {videoShots.length}
                  </div>
                </div>
                {/* Shot timeline */}
                <div className="mt-2 flex gap-1">
                  {videoShots.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => { setCurrentShotIdx(i); setIsPlaying(true) }}
                      className={`h-1.5 flex-1 rounded-full transition-colors ${
                        i === currentShotIdx ? "bg-primary" : i < currentShotIdx ? "bg-primary/40" : "bg-zinc-700"
                      }`}
                    />
                  ))}
                </div>
              </CardContent>
            </Card>
          ) : (
            <Card>
              <CardContent className="flex h-64 items-center justify-center p-6">
                <p className="text-sm text-zinc-500">暂无已生成的视频</p>
              </CardContent>
            </Card>
          )}

          {/* Merged preview */}
          {mergedUrl && (
            <Card className="mt-4">
              <CardContent className="p-3">
                <p className="mb-2 text-sm font-medium">合并后的完整视频</p>
                <video
                  src={mergedUrl}
                  className={`w-full ${isLandscape ? "aspect-video" : "aspect-[9/16] max-h-[400px] mx-auto"} rounded-lg object-contain bg-black`}
                  controls
                />
              </CardContent>
            </Card>
          )}
        </div>

        {/* Right: Export options */}
        <div className="space-y-4">
          <h2 className="font-semibold">导出选项</h2>

          {/* Main export */}
          <Card>
            <CardContent className="p-5">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-500">
                  <Film className="h-6 w-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold">导出完整视频</h3>
                  <p className="text-xs text-muted-foreground">
                    合并 {videoShots.length} 个镜头为一条完整广告 · 1080p · {data.project.aspectRatio}
                  </p>
                </div>
              </div>
              <Button
                className="mt-4 w-full bg-gradient-to-r from-indigo-500 to-violet-500"
                onClick={mergeAndDownload}
                disabled={merging || videoShots.length === 0}
              >
                {merging ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <Download className="mr-2 h-4 w-4" />
                )}
                {merging ? mergeProgress : "导出 MP4"}
              </Button>
              {merging && <Progress value={50} className="mt-2 h-1 animate-pulse" />}
            </CardContent>
          </Card>

          {/* Per-shot */}
          <Card>
            <CardContent className="p-5">
              <h3 className="font-semibold">逐镜头下载</h3>
              <div className="mt-3 space-y-2">
                {data.shots.map((shot) => (
                  <div key={shot.order} className="flex items-center justify-between rounded-lg bg-zinc-900/50 px-3 py-2">
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary" className="bg-primary/10 text-[10px] text-primary">
                        镜头 {shot.order}
                      </Badge>
                      <span className="text-xs text-zinc-400">{shot.duration}s</span>
                    </div>
                    <div className="flex gap-1">
                      {shot.hasVideo && shot.videoUrl && (
                        <Button size="sm" variant="ghost" className="h-7 text-xs"
                          onClick={() => {
                            const proxyUrl = `/api/proxy-download?url=${encodeURIComponent(shot.videoUrl!)}`
                            fetch(proxyUrl).then(r => r.blob()).then(b => {
                              downloadFile(URL.createObjectURL(b), `${data.project.name}_镜头${shot.order}.mp4`)
                            })
                          }}>
                          <Film className="mr-1 h-3 w-3" />视频
                        </Button>
                      )}
                      {shot.hasImage && shot.imageData && (
                        <Button size="sm" variant="ghost" className="h-7 text-xs"
                          onClick={() => downloadFile(shot.imageData!, `${data.project.name}_分镜${shot.order}.png`)}>
                          <ImageIcon className="mr-1 h-3 w-3" />图片
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Script */}
          <Card className="cursor-pointer transition-colors hover:border-zinc-600" onClick={downloadScript}>
            <CardContent className="flex items-center gap-3 p-4">
              <FileText className="h-5 w-5 text-primary" />
              <div className="flex-1">
                <p className="text-sm font-medium">分镜头脚本</p>
                <p className="text-xs text-muted-foreground">TXT 格式</p>
              </div>
              <Download className="h-4 w-4 text-zinc-500" />
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="mt-8 flex justify-between border-t border-border pt-4">
        <Button variant="ghost" asChild><Link href={`/projects/${projectId}/edit`}>← 返回编辑器</Link></Button>
        <Button variant="ghost" asChild><Link href="/dashboard">返回工作台</Link></Button>
      </div>
    </>
  )
}
