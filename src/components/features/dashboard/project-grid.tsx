"use client"

import { useState } from "react"
import {
  Search,
  LayoutGrid,
  List,
  MoreHorizontal,
  Sparkles,
  Film,
} from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import { cn } from "@/lib/utils"

type ProjectStatus = "draft" | "generating" | "completed" | "failed"

interface Project {
  id: string
  name: string
  productType: string
  status: ProjectStatus
  specs: string
  thumbnailColor: string
  updatedAt: string
}

const MOCK_PROJECTS: Project[] = [
  {
    id: "1",
    name: "XX Brightening Serum",
    productType: "Skincare",
    status: "completed",
    specs: "15s · 9:16 · Elevator Ad",
    thumbnailColor: "from-violet-900/50 to-indigo-900/50",
    updatedAt: "2 hours ago",
  },
  {
    id: "2",
    name: "Fresh Juice Campaign",
    productType: "Beverage",
    status: "generating",
    specs: "30s · 16:9 · Elevator Ad",
    thumbnailColor: "from-orange-900/50 to-amber-900/50",
    updatedAt: "15 min ago",
  },
  {
    id: "3",
    name: "Smart Watch Pro",
    productType: "Electronics",
    status: "completed",
    specs: "15s · 9:16 · Elevator Ad",
    thumbnailColor: "from-blue-900/50 to-cyan-900/50",
    updatedAt: "1 day ago",
  },
  {
    id: "4",
    name: "Organic Face Cream",
    productType: "Skincare",
    status: "draft",
    specs: "15s · 9:16 · Elevator Ad",
    thumbnailColor: "from-green-900/50 to-emerald-900/50",
    updatedAt: "3 days ago",
  },
  {
    id: "5",
    name: "Energy Drink X",
    productType: "Beverage",
    status: "failed",
    specs: "15s · 9:16 · Elevator Ad",
    thumbnailColor: "from-red-900/50 to-rose-900/50",
    updatedAt: "5 days ago",
  },
  {
    id: "6",
    name: "Premium Coffee Beans",
    productType: "Food",
    status: "completed",
    specs: "30s · 16:9 · Elevator Ad",
    thumbnailColor: "from-amber-900/50 to-yellow-900/50",
    updatedAt: "1 week ago",
  },
]

const STATUS_CONFIG: Record<
  ProjectStatus,
  { label: string; className: string }
> = {
  draft: {
    label: "Draft",
    className: "bg-zinc-700/50 text-zinc-300",
  },
  generating: {
    label: "Generating",
    className: "bg-amber-500/10 text-amber-500",
  },
  completed: {
    label: "Completed",
    className: "bg-emerald-500/10 text-emerald-500",
  },
  failed: {
    label: "Failed",
    className: "bg-red-500/10 text-red-500",
  },
}

export function ProjectGrid() {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")

  return (
    <div className="mt-8">
      {/* Section header */}
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">Recent Projects</h2>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search projects..."
              className="w-60 pl-9"
            />
          </div>
          <div className="flex rounded-lg border border-border">
            <button
              aria-label="Grid view"
              aria-pressed={viewMode === "grid"}
              onClick={() => setViewMode("grid")}
              className={cn(
                "rounded-l-lg p-2 transition-colors",
                viewMode === "grid"
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <LayoutGrid className="h-4 w-4" />
            </button>
            <button
              aria-label="List view"
              aria-pressed={viewMode === "list"}
              onClick={() => setViewMode("list")}
              className={cn(
                "rounded-r-lg p-2 transition-colors",
                viewMode === "list"
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <List className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Grid */}
      <div className="mt-4 grid grid-cols-3 gap-4">
        {MOCK_PROJECTS.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  )
}

function ProjectCard({ project }: { project: Project }) {
  const statusConfig = STATUS_CONFIG[project.status]

  return (
    <Card className="group cursor-pointer overflow-hidden transition-colors hover:border-primary/20">
      {/* Thumbnail */}
      <div
        className={cn(
          "relative aspect-video bg-gradient-to-br",
          project.thumbnailColor
        )}
      >
        <div className="absolute inset-0 flex items-center justify-center">
          <Film className="h-8 w-8 text-white/20" />
        </div>
        {/* Status badge */}
        <div className="absolute right-2 top-2">
          <Badge variant="secondary" className={statusConfig.className}>
            {project.status === "generating" && (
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
            {project.productType}
          </Badge>
        </div>
        <div className="mt-2 flex items-center justify-between text-xs text-muted-foreground">
          <span>{project.specs}</span>
          <span>{project.updatedAt}</span>
        </div>
      </div>
    </Card>
  )
}

export function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-24">
      <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-primary/10">
        <Sparkles className="h-10 w-10 text-primary" />
      </div>
      <h3 className="mt-6 text-xl font-semibold">No projects yet</h3>
      <p className="mt-2 text-sm text-muted-foreground">
        Create your first AI-generated video ad
      </p>
      <Button className="mt-6 bg-gradient-to-r from-indigo-500 to-violet-500">
        Create Project
      </Button>
    </div>
  )
}
