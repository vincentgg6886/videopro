import Link from "next/link"
import { Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { auth } from "@/lib/auth"
import { db } from "@/lib/db"
import { StatsCards } from "@/components/features/dashboard/stats-cards"
import { ProjectGrid } from "@/components/features/dashboard/project-grid"

export default async function DashboardPage() {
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
          adScene: true,
          createdAt: true,
          updatedAt: true,
        },
        orderBy: { createdAt: "desc" },
      })
    : []

  const totalProjects = projects.length
  const completedProjects = projects.filter((p) => p.status === "COMPLETED").length

  return (
    <>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">工作台</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            欢迎回来，{session?.user?.name || "用户"}
          </p>
        </div>
        <Button className="bg-gradient-to-r from-indigo-500 to-violet-500 hover:from-indigo-600 hover:to-violet-600" asChild>
          <Link href="/projects/new/step/product">
            <Plus className="mr-2 h-4 w-4" />
            新建项目
          </Link>
        </Button>
      </div>

      <StatsCards totalProjects={totalProjects} completedProjects={completedProjects} />

      <ProjectGrid projects={JSON.parse(JSON.stringify(projects))} />
    </>
  )
}
