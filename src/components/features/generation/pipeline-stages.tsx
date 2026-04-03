import { Check, Search, FileText, Wand2, Film, Loader2 } from "lucide-react"
import { cn } from "@/lib/utils"

export type StageStatus = "completed" | "in_progress" | "pending"

interface Stage {
  id: string
  label: string
  icon: React.ElementType
  status: StageStatus
  detail: string
  subDetail?: string
}

export const MOCK_STAGES: Stage[] = [
  {
    id: "analysis",
    label: "Product Analysis",
    icon: Search,
    status: "completed",
    detail: "Completed in 8s",
  },
  {
    id: "script",
    label: "Creative Script",
    icon: FileText,
    status: "completed",
    detail: "Completed in 15s",
  },
  {
    id: "assets",
    label: "Asset Generation",
    icon: Wand2,
    status: "in_progress",
    detail: "Generating character and product assets...",
    subDetail: "3/5 assets complete",
  },
  {
    id: "postprod",
    label: "Post-Production",
    icon: Film,
    status: "pending",
    detail: "Waiting...",
  },
]

export function PipelineStages({ stages }: { stages: Stage[] }) {
  return (
    <div className="flex items-start justify-between">
      {stages.map((stage, index) => (
        <div key={stage.id} className="flex items-start">
          {/* Stage node */}
          <div className="flex flex-col items-center">
            <div
              className={cn(
                "flex h-12 w-12 items-center justify-center rounded-xl border-2 transition-colors",
                stage.status === "completed" &&
                  "border-emerald-500 bg-emerald-500/10",
                stage.status === "in_progress" &&
                  "border-primary bg-primary/10",
                stage.status === "pending" && "border-zinc-700 bg-zinc-800/50"
              )}
            >
              {stage.status === "completed" ? (
                <Check className="h-5 w-5 text-emerald-500" />
              ) : stage.status === "in_progress" ? (
                <Loader2 className="h-5 w-5 animate-spin text-primary" />
              ) : (
                <stage.icon className="h-5 w-5 text-zinc-500" />
              )}
            </div>
            <p
              className={cn(
                "mt-2 text-center text-xs font-medium",
                stage.status === "completed" && "text-emerald-500",
                stage.status === "in_progress" && "text-primary",
                stage.status === "pending" && "text-zinc-500"
              )}
            >
              {stage.label}
            </p>
            <p className="mt-0.5 max-w-[120px] text-center text-[10px] text-muted-foreground">
              {stage.detail}
            </p>
            {stage.subDetail && (
              <p className="text-center text-[10px] text-primary">
                {stage.subDetail}
              </p>
            )}
          </div>

          {/* Connector */}
          {index < stages.length - 1 && (
            <div
              className={cn(
                "mt-5 h-0.5 w-20 flex-shrink-0",
                stages[index + 1].status !== "pending"
                  ? "bg-emerald-500"
                  : stage.status === "in_progress"
                    ? "bg-gradient-to-r from-primary to-zinc-700"
                    : "bg-zinc-700"
              )}
            />
          )}
        </div>
      ))}
    </div>
  )
}
