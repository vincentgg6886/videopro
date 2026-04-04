"use client"

import { useState } from "react"
import Link from "next/link"
import {
  Search,
  MoreHorizontal,
  Sparkles,
  Film,
} from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import { cn } from "@/lib/utils"

type ProjectStatus = "DRAFT" | "GENERATING" | "COMPLETED" | "FAILED"

type Project = {
  id: string
  name: string
  status: ProjectStatus
  productCategory: string | null
  duration: number
  aspectRatio: string
  adScene: string
  createdAt: string
  updatedAt: string
}

const STATUS_CONFIG: Record<
  ProjectStatus,
  { label: string; className: string }
> = {
  DRAFT: {
    label: "草稿",
    className: "bg-zinc-700/50 text-zinc-300",
  },
  GENERATING: {
    label: "生成中",
    className: "bg-amber-500/10 text-amber-500",
  },
  COMPLETED: {
    label: "已完成",
    className: "bg-emerald-500/10 text-emerald-500",
  },
  FAILED: {
    label: "失败",
    className: "bg-red-500/10 text-red-500",
  },
}

const GRADIENT_COLORS = [
  "from-violet-900/50 to-indigo-900/50",
  "from-orange-900/50 to-amber-900/50",
  "from-blue-900/50 to-cyan-900/50",
  "from-green-900/50 to-emerald-900/50",
  "from-red-900/50 to-rose-900/50",
  "from-amber-900/50 to-yellow-900/50",
  "from-pink-900/50 to-fuchsia-900/50",
  "from-teal-900/50 to-sky-900/50",
]

function formatRelativeTime(dateStr: string): string {
  const date = new Date(dateStr)
  const now = new Date()
  const diffMs = now.getTime() - date.getTime()
  const diffSec = Math.floor(diffMs / 1000)
  const diffMin = Math.floor(diffSec / 60)
  const diffHour = Math.floor(diffMin / 60)
  const diffDay = Math.floor(diffHour / 24)
  const diffWeek = Math.floor(diffDay / 7)
  const diffMonth = Math.floor(diffDay / 30)

  if (diffMin < 1) return "刚刚"
  if (diffMin < 60) return `${diffMin} 分钟前`
  if (diffHour < 24) return `${diffHour} 小时前`
  if (diffDay < 7) return `${diffDay} 天前`
  if (diffWeek < 4) return `${diffWeek} 周前`
  return `${diffMonth} 个月前`
}

type ProjectGridProps = {
  projects: Project[]
}

export function ProjectGrid({ projects }: ProjectGridProps) {
  const [search, setSearch] = useState("")

  const filtered = search
    ? projects.filter((p) =>
        p.name.toLowerCase().includes(search.toLowerCase())
      )
    : projects

  if (projects.length === 0) {
    return <EmptyState />
  }

  return (
    <div className="mt-8">
      {/* Section header */}
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">最近项目</h2>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="搜索项目..."
            className="w-60 pl-9"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* Grid */}
      <div className="mt-4 grid grid-cols-3 gap-4">
        {filtered.map((project, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            gradientColor={GRADIENT_COLORS[index % GRADIENT_COLORS.length]}
          />
        ))}
      </div>
    </div>
  )
}

function ProjectCard({
  project,
  gradientColor,
}: {
  project: Project
  gradientColor: string
}) {
  const statusConfig = STATUS_CONFIG[project.status]
  const specs = `${project.duration}s · ${project.aspectRatio} · ${project.adScene}`

  return (
    <Link href={`/projects/${project.id}/generate`}>
      <Card className="group cursor-pointer overflow-hidden transition-colors hover:border-primary/20">
        {/* Thumbnail */}
        <div
          className={cn(
            "relative aspect-video bg-gradient-to-br",
            gradientColor
          )}
        >
          <div className="absolute inset-0 flex items-center justify-center">
            <Film className="h-8 w-8 text-white/20" />
          </div>
          {/* Status badge */}
          <div className="absolute right-2 top-2">
            <Badge variant="secondary" className={statusConfig.className}>
              {project.status === "GENERATING" && (
                <span className="mr-1.5 inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-amber-500" />
              )}
              {statusConfig.label}
            </Badge>
          </div>
          {/* More menu on hover */}
          <Button
            variant="ghost"
            size="icon"
            className="absolute right-2 top-2 hidden h-7 w-7 group-hover:flex"
          >
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </div>

        {/* Info */}
        <div className="p-4">
          <h3 className="font-semibold leading-tight">{project.name}</h3>
          <div className="mt-1.5 flex items-center gap-2">
            <Badge
              variant="secondary"
              className="bg-zinc-800 text-xs text-zinc-300"
            >
              {project.productCategory || "未分类"}
            </Badge>
          </div>
          <div className="mt-2 flex items-center justify-between text-xs text-muted-foreground">
            <span>{specs}</span>
            <span>{formatRelativeTime(project.updatedAt)}</span>
          </div>
        </div>
      </Card>
    </Link>
  )
}

export function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-24">
      <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-primary/10">
        <Sparkles className="h-10 w-10 text-primary" />
      </div>
      <h3 className="mt-6 text-xl font-semibold">暂无项目</h3>
      <p className="mt-2 text-sm text-muted-foreground">
        创建你的第一个 AI 视频广告
      </p>
      <Button className="mt-6 bg-gradient-to-r from-indigo-500 to-violet-500" asChild>
        <Link href="/projects/new/step/product">创建项目</Link>
      </Button>
    </div>
  )
}
