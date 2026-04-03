import { Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { StatsCards } from "@/components/features/dashboard/stats-cards"
import { ProjectGrid } from "@/components/features/dashboard/project-grid"

export default function DashboardPage() {
  return (
    <>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">工作台</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            欢迎回来，演示用户
          </p>
        </div>
        <Button className="bg-gradient-to-r from-indigo-500 to-violet-500 hover:from-indigo-600 hover:to-violet-600">
          <Plus className="mr-2 h-4 w-4" />
          新建项目
        </Button>
      </div>

      {/* Stats */}
      <StatsCards />

      {/* Projects */}
      <ProjectGrid />
    </>
  )
}
