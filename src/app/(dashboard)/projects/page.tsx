import Link from "next/link"
import { Plus, Film } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import { auth } from "@/lib/auth"
import { db } from "@/lib/db"

const STATUS_LABELS: Record<string, { label: string; className: string }> = {
  DRAFT: { label: "草稿", className: "bg-zinc-700/50 text-zinc-300" },
  GENERATING: { label: "生成中", className: "bg-amber-500/10 text-amber-500" },
  COMPLETED: { label: "已完成", className: "bg-emerald-500/10 text-emerald-500" },
  FAILED: { label: "失败", className: "bg-red-500/10 text-red-500" },
}

export default async function ProjectsPage() {
  const session = await auth()
  const userId = session?.user?.id

  const projects = userId
    ? await db.project.findMany({
        where: { userId },
        select: {
          id: true,
          name: true,
          status: true,
          productCategory: true,
          duration: true,
          aspectRatio: true,
          createdAt: true,
        },
        orderBy: { createdAt: "desc" },
      })
    : []

  return (
    <>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">我的项目</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            管理你的所有视频广告项目
          </p>
        </div>
        <Button
          className="bg-gradient-to-r from-indigo-500 to-violet-500"
          asChild
        >
          <Link href="/projects/new/step/product">
            <Plus className="mr-2 h-4 w-4" />
            新建项目
          </Link>
        </Button>
      </div>

      {projects.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-24 text-center">
          <Film className="h-12 w-12 text-zinc-600" />
          <h3 className="mt-4 text-lg font-semibold">暂无项目</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            创建你的第一个 AI 视频广告
          </p>
          <Button className="mt-4" asChild>
            <Link href="/projects/new/step/product">创建项目</Link>
          </Button>
        </div>
      ) : (
        <div className="mt-6 space-y-3">
          {projects.map((project) => {
            const status = STATUS_LABELS[project.status] || STATUS_LABELS.DRAFT
            return (
              <Link key={project.id} href={`/projects/${project.id}/generate`}>
                <Card className="flex items-center justify-between p-4 transition-colors hover:border-primary/20">
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-violet-900/50 to-indigo-900/50">
                      <Film className="h-5 w-5 text-white/40" />
                    </div>
                    <div>
                      <p className="font-semibold">{project.name}</p>
                      <p className="mt-0.5 text-xs text-muted-foreground">
                        {project.productCategory || "未分类"} · {project.duration}s · {project.aspectRatio}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge variant="secondary" className={status.className}>
                      {status.label}
                    </Badge>
                    <span className="text-xs text-muted-foreground">
                      {new Date(project.createdAt).toLocaleDateString("zh-CN")}
                    </span>
                  </div>
                </Card>
              </Link>
            )
          })}
        </div>
      )}
    </>
  )
}
