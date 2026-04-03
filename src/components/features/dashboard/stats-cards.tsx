import {
  FolderOpen,
  Film,
  Coins,
  Clock,
  TrendingUp,
} from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const STATS = [
  {
    label: "总项目数",
    value: "24",
    change: "+3 本周",
    changeType: "positive" as const,
    icon: FolderOpen,
  },
  {
    label: "已生成视频",
    value: "156",
    change: "+12 本月",
    changeType: "positive" as const,
    icon: Film,
  },
  {
    label: "剩余额度",
    value: "38",
    change: "/ 50",
    changeType: "neutral" as const,
    icon: Coins,
  },
  {
    label: "平均生成时间",
    value: "4.2 min",
    change: "↓ 0.3 分钟",
    changeType: "positive" as const,
    icon: Clock,
  },
]

export function StatsCards() {
  return (
    <div className="mt-6 grid grid-cols-4 gap-4">
      {STATS.map((stat) => (
        <Card key={stat.label}>
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <p className="text-sm text-muted-foreground">{stat.label}</p>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </div>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-2xl font-bold">{stat.value}</span>
              <span
                className={
                  stat.changeType === "positive"
                    ? "text-xs text-emerald-500"
                    : "text-xs text-muted-foreground"
                }
              >
                {stat.changeType === "positive" && (
                  <TrendingUp className="mr-0.5 inline h-3 w-3" />
                )}
                {stat.change}
              </span>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
