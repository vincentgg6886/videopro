import { Play } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { cn } from "@/lib/utils"

const TIMELINE_SHOTS = [
  { id: 1, status: "done" as const },
  { id: 2, status: "done" as const },
  { id: 3, status: "generating" as const },
  { id: 4, status: "pending" as const },
  { id: 5, status: "pending" as const },
]

export function LivePreview() {
  return (
    <Card className="sticky top-8">
      <CardContent className="p-4">
        <h3 className="mb-3 flex items-center gap-1.5 text-sm font-semibold">
          <Play className="h-4 w-4 text-primary" />
          Preview
        </h3>

        {/* Video player */}
        <div className="relative flex aspect-[9/16] max-h-[400px] items-center justify-center overflow-hidden rounded-lg bg-black">
          <div className="absolute inset-0 bg-gradient-to-br from-violet-900/20 to-indigo-900/20" />
          <div className="flex flex-col items-center gap-3">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/10 backdrop-blur">
              <Play className="h-6 w-6 text-white" />
            </div>
            <p className="text-xs text-white/50">Preview loading...</p>
          </div>

          {/* Shot timeline */}
          <div className="absolute bottom-0 left-0 right-0 bg-black/60 px-3 py-2 backdrop-blur-sm">
            <div className="flex gap-1">
              {TIMELINE_SHOTS.map((shot) => (
                <div
                  key={shot.id}
                  className={cn(
                    "h-1.5 flex-1 rounded-full",
                    shot.status === "done" && "bg-primary",
                    shot.status === "generating" &&
                      "animate-pulse bg-primary/50",
                    shot.status === "pending" && "bg-zinc-700"
                  )}
                />
              ))}
            </div>
            <div className="mt-1 flex items-center justify-between text-[10px] text-zinc-400">
              <span>2/5 shots ready</span>
              <span>00:05 / 00:15</span>
            </div>
          </div>
        </div>

        <p className="mt-2 text-center text-[10px] text-zinc-500">
          Live preview updates as shots are generated
        </p>
      </CardContent>
    </Card>
  )
}
