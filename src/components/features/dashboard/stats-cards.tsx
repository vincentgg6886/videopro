import { FolderOpen, Film, Coins, Clock } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

type StatsCardsProps = {
  totalProjects: number
  completedProjects: number
}

export function StatsCards({ totalProjects, completedProjects }: StatsCardsProps) {
  const stats = [
    {
      label: "总项目数",
      value: String(totalProjects),
      change: "",
      icon: FolderOpen,
    },
    {
      label: "已生成视频",
      value: String(completedProjects),
      change: "",
      icon: Film,
    },
    {
      label: "剩余额度",
      value: String(Math.max(50 - completedProjects, 0)),
      change: "/ 50",
      icon: Coins,
    },
    {
      label: "平均生成时间",
      value: "~4 min",
      change: "",
      icon: Clock,
    },
  ]

  return (
    <div className="mt-6 grid grid-cols-4 gap-4">
      {stats.map((stat) => (
        <Card key={stat.label}>
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <p className="text-sm text-muted-foreground">{stat.label}</p>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </div>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-2xl font-bold">{stat.value}</span>
              {stat.change && (
                <span className="text-xs text-muted-foreground">{stat.change}</span>
              )}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
