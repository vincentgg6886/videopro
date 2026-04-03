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
    label: "Total Projects",
    value: "24",
    change: "+3 this week",
    changeType: "positive" as const,
    icon: FolderOpen,
  },
  {
    label: "Videos Generated",
    value: "156",
    change: "+12 this month",
    changeType: "positive" as const,
    icon: Film,
  },
  {
    label: "Credits Remaining",
    value: "38",
    change: "of 50",
    changeType: "neutral" as const,
    icon: Coins,
  },
  {
    label: "Avg. Generation Time",
    value: "4.2 min",
    change: "↓ 0.3 min",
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
