"use client"

import { useEffect, useState } from "react"
import { useParams } from "next/navigation"
import Link from "next/link"
import {
  Download,
  FileText,
  ImageIcon,
  Film,
  Users,
  Package,
  Loader2,
  Play,
  AlertCircle,
} from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { cn } from "@/lib/utils"

const ADDITIONAL_ASSETS = [
  { id: "storyboard", label: "分镜脚本 (PDF)", icon: FileText },
  { id: "cover", label: "视频封面 (PNG)", icon: ImageIcon },
  { id: "stills", label: "所有镜头静帧 (PNG)", icon: Film },
  { id: "character", label: "人物素材包 (PNG)", icon: Users },
  { id: "product", label: "产品素材 (PNG)", icon: Package },
]

interface ShotData {
  id: string
  order: number
  shotType: string
  description: string
  voiceover: string | null
  duration: number
  transition: string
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

export default function ExportPage() {
  const params = useParams()
  const projectId = params.id as string

  const [project, setProject] = useState<ProjectData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [resolution, setResolution] = useState("1080p")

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

  function handleExport() {
    alert("视频导出功能开发中，请等待视频生成 API 接入后使用")
  }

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

  const shotCount = project.scripts?.[0]?.shots?.length ?? 0
  const totalDuration = project.scripts?.[0]?.shots?.reduce(
    (sum, s) => sum + s.duration,
    0
  ) ?? project.duration

  return (
    <>
      <h1 className="text-2xl font-bold">导出视频</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        {project.name} {totalDuration}s
      </p>

      <div className="mt-6 grid grid-cols-2 gap-6">
        {/* Left: Video Preview */}
        <div>
          <Card className="overflow-hidden">
            <CardContent className="p-0">
              <div className="relative flex aspect-[9/16] max-h-[480px] items-center justify-center bg-gradient-to-br from-violet-900/30 to-indigo-900/30">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/10 backdrop-blur">
                  <Play className="h-7 w-7 text-white" />
                </div>
              </div>
              {/* Playback bar */}
              <div className="flex items-center gap-3 border-t border-border px-4 py-2">
                <Button variant="ghost" size="icon" className="h-7 w-7">
                  <Play className="h-3.5 w-3.5" />
                </Button>
                <div className="h-1 flex-1 rounded-full bg-zinc-800">
                  <div className="h-full w-1/3 rounded-full bg-primary" />
                </div>
                <span className="font-mono text-[10px] text-zinc-500">
                  00:00 / {String(Math.floor(totalDuration / 60)).padStart(2, "0")}:
                  {String(totalDuration % 60).padStart(2, "0")}
                </span>
              </div>
            </CardContent>
          </Card>
          <div className="mt-2 flex items-center justify-center gap-3 text-xs text-muted-foreground">
            <span>{shotCount} 个镜头</span>
            <span>&middot;</span>
            <span>{totalDuration}.0s</span>
            <span>&middot;</span>
            <span>{project.aspectRatio}</span>
            <span>&middot;</span>
            <span>1080p</span>
          </div>
        </div>

        {/* Right: Export Settings */}
        <div className="space-y-4">
          {/* Video Export */}
          <Card>
            <CardContent className="space-y-4 p-6">
              <h3 className="font-semibold">视频设置</h3>

              <div>
                <Label className="text-xs">分辨率</Label>
                <div className="mt-2 space-y-2">
                  <label
                    className={cn(
                      "flex cursor-pointer items-center gap-3 rounded-lg border px-4 py-3",
                      resolution === "1080p"
                        ? "border-primary bg-primary/5"
                        : "border-border"
                    )}
                  >
                    <input
                      type="radio"
                      name="resolution"
                      value="1080p"
                      checked={resolution === "1080p"}
                      onChange={() => setResolution("1080p")}
                      className="accent-indigo-500"
                    />
                    <span className="text-sm">1080p (1080x1920)</span>
                  </label>
                  <label className="flex cursor-not-allowed items-center gap-3 rounded-lg border border-border px-4 py-3 opacity-50">
                    <input type="radio" name="resolution" disabled />
                    <span className="text-sm">4K (2160x3840)</span>
                    <Badge className="ml-auto bg-violet-500/10 text-[10px] text-violet-400">
                      专业版
                    </Badge>
                  </label>
                </div>
              </div>

              <div>
                <Label className="text-xs">格式</Label>
                <Select defaultValue="mp4">
                  <SelectTrigger className="mt-1">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="mp4">MP4 (H.264)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className="text-xs">画质</Label>
                <div className="mt-2 flex items-center gap-3">
                  <span className="text-[10px] text-zinc-500">更小体积</span>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    defaultValue="80"
                    className="h-1.5 flex-1 appearance-none rounded-full bg-zinc-800 accent-indigo-500"
                  />
                  <span className="text-[10px] text-zinc-500">最佳画质</span>
                </div>
                <p className="mt-1 text-right text-xs text-muted-foreground">
                  预计文件大小：约 24 MB
                </p>
              </div>

              {/* Export button */}
              <Button
                className="w-full bg-gradient-to-r from-indigo-500 to-violet-500"
                onClick={handleExport}
              >
                <Download className="mr-2 h-4 w-4" />
                导出视频
              </Button>

              <div className="flex items-center gap-2 rounded-lg border border-amber-500/30 bg-amber-500/5 px-4 py-3">
                <AlertCircle className="h-4 w-4 shrink-0 text-amber-500" />
                <p className="text-xs text-amber-400">
                  视频导出功能开发中，请等待视频生成 API 接入后使用
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Additional Assets */}
          <Card>
            <CardContent className="space-y-3 p-6">
              <h3 className="font-semibold">附加下载</h3>

              <div className="flex items-center gap-2 rounded-lg border border-zinc-700/50 bg-zinc-800/30 px-4 py-3">
                <AlertCircle className="h-4 w-4 shrink-0 text-zinc-500" />
                <p className="text-xs text-zinc-400">
                  素材下载功能开发中，敬请期待
                </p>
              </div>

              {ADDITIONAL_ASSETS.map((asset) => (
                <label
                  key={asset.id}
                  className="flex items-center gap-3 rounded-lg px-2 py-1.5 opacity-50"
                >
                  <input
                    type="checkbox"
                    disabled
                    className="h-4 w-4 rounded accent-indigo-500"
                  />
                  <asset.icon className="h-4 w-4 text-zinc-500" />
                  <span className="flex-1 text-sm">{asset.label}</span>
                  <span className="text-xs text-zinc-500">开发中</span>
                </label>
              ))}

              <Button variant="secondary" className="mt-2 w-full text-sm" disabled>
                下载选中项
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  )
}
