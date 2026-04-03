"use client"

import { useState } from "react"
import {
  Download,
  FileText,
  ImageIcon,
  Film,
  Users,
  Package,
  Check,
  Loader2,
  Play,
} from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { cn } from "@/lib/utils"

const ADDITIONAL_ASSETS = [
  { id: "storyboard", label: "Storyboard Script (PDF)", size: "0.5 MB", icon: FileText, checked: true },
  { id: "cover", label: "Video Cover Frame (PNG)", size: "1.2 MB", icon: ImageIcon, checked: true },
  { id: "stills", label: "All Shot Stills (PNG, 5 files)", size: "4.8 MB", icon: Film, checked: true },
  { id: "character", label: "Character Asset Pack (PNG)", size: "3.2 MB", icon: Users, checked: false },
  { id: "product", label: "Product Assets (PNG)", size: "2.1 MB", icon: Package, checked: false },
]

export default function ExportPage() {
  const [resolution, setResolution] = useState("1080p")
  const [exporting, setExporting] = useState(false)
  const [exported, setExported] = useState(false)
  const [checkedAssets, setCheckedAssets] = useState<Record<string, boolean>>(
    Object.fromEntries(ADDITIONAL_ASSETS.map((a) => [a.id, a.checked]))
  )

  function handleExport() {
    setExporting(true)
    setTimeout(() => {
      setExporting(false)
      setExported(true)
    }, 3000)
  }

  function toggleAsset(id: string) {
    setCheckedAssets((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  return (
    <>
      <h1 className="text-2xl font-bold">Export Video</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        XX Brightening Serum — Elevator Ad 15s
      </p>

      <div className="mt-6 grid grid-cols-2 gap-6">
        {/* Left: Video Preview */}
        <div>
          <Card className="overflow-hidden">
            <CardContent className="p-0">
              <div className="relative flex aspect-[9/16] max-h-[480px] items-center justify-center bg-gradient-to-br from-violet-900/30 to-indigo-900/30">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/10 backdrop-blur">
                  <Play className="h-7 w-7 text-white" />
                </div>
              </div>
              {/* Playback bar */}
              <div className="flex items-center gap-3 border-t border-border px-4 py-2">
                <Button variant="ghost" size="icon" className="h-7 w-7">
                  <Play className="h-3.5 w-3.5" />
                </Button>
                <div className="h-1 flex-1 rounded-full bg-zinc-800">
                  <div className="h-full w-1/3 rounded-full bg-primary" />
                </div>
                <span className="font-mono text-[10px] text-zinc-500">
                  00:05 / 00:15
                </span>
              </div>
            </CardContent>
          </Card>
          <div className="mt-2 flex items-center justify-center gap-3 text-xs text-muted-foreground">
            <span>5 shots</span>
            <span>&middot;</span>
            <span>15.0s</span>
            <span>&middot;</span>
            <span>9:16</span>
            <span>&middot;</span>
            <span>1080p</span>
          </div>
        </div>

        {/* Right: Export Settings */}
        <div className="space-y-4">
          {/* Video Export */}
          <Card>
            <CardContent className="space-y-4 p-6">
              <h3 className="font-semibold">Video Settings</h3>

              <div>
                <Label className="text-xs">Resolution</Label>
                <div className="mt-2 space-y-2">
                  <label
                    className={cn(
                      "flex cursor-pointer items-center gap-3 rounded-lg border px-4 py-3",
                      resolution === "1080p"
                        ? "border-primary bg-primary/5"
                        : "border-border"
                    )}
                  >
                    <input
                      type="radio"
                      name="resolution"
                      value="1080p"
                      checked={resolution === "1080p"}
                      onChange={() => setResolution("1080p")}
                      className="accent-indigo-500"
                    />
                    <span className="text-sm">1080p (1080x1920)</span>
                  </label>
                  <label className="flex cursor-not-allowed items-center gap-3 rounded-lg border border-border px-4 py-3 opacity-50">
                    <input type="radio" name="resolution" disabled />
                    <span className="text-sm">4K (2160x3840)</span>
                    <Badge className="ml-auto bg-violet-500/10 text-[10px] text-violet-400">
                      Pro Plan
                    </Badge>
                  </label>
                </div>
              </div>

              <div>
                <Label className="text-xs">Format</Label>
                <Select defaultValue="mp4">
                  <SelectTrigger className="mt-1">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="mp4">MP4 (H.264)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className="text-xs">Quality</Label>
                <div className="mt-2 flex items-center gap-3">
                  <span className="text-[10px] text-zinc-500">Smaller</span>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    defaultValue="80"
                    className="h-1.5 flex-1 appearance-none rounded-full bg-zinc-800 accent-indigo-500"
                  />
                  <span className="text-[10px] text-zinc-500">Best</span>
                </div>
                <p className="mt-1 text-right text-xs text-muted-foreground">
                  Estimated file size: ~24 MB
                </p>
              </div>

              {/* Export button */}
              {!exported ? (
                <Button
                  className="w-full bg-gradient-to-r from-indigo-500 to-violet-500"
                  onClick={handleExport}
                  disabled={exporting}
                >
                  {exporting ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Rendering... 67%
                    </>
                  ) : (
                    <>
                      <Download className="mr-2 h-4 w-4" />
                      Export Video
                    </>
                  )}
                </Button>
              ) : (
                <div className="space-y-3">
                  <div className="flex items-center gap-2 rounded-lg border border-emerald-500/30 bg-emerald-500/5 px-4 py-3">
                    <Check className="h-4 w-4 text-emerald-500" />
                    <div>
                      <p className="text-sm font-medium text-emerald-400">
                        Video exported successfully!
                      </p>
                      <p className="text-xs text-muted-foreground">
                        video-xx-serum-elevator-15s.mp4 &middot; 24.3 MB
                      </p>
                    </div>
                  </div>
                  <Button className="w-full bg-emerald-600 hover:bg-emerald-700">
                    <Download className="mr-2 h-4 w-4" />
                    Download Video
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Additional Assets */}
          <Card>
            <CardContent className="space-y-3 p-6">
              <h3 className="font-semibold">Additional Downloads</h3>

              {ADDITIONAL_ASSETS.map((asset) => (
                <label
                  key={asset.id}
                  className="flex cursor-pointer items-center gap-3 rounded-lg px-2 py-1.5 hover:bg-zinc-800/50"
                >
                  <input
                    type="checkbox"
                    checked={checkedAssets[asset.id]}
                    onChange={() => toggleAsset(asset.id)}
                    className="h-4 w-4 rounded accent-indigo-500"
                  />
                  <asset.icon className="h-4 w-4 text-zinc-500" />
                  <span className="flex-1 text-sm">{asset.label}</span>
                  <span className="text-xs text-zinc-500">{asset.size}</span>
                  <Button variant="ghost" size="icon" className="h-7 w-7">
                    <Download className="h-3.5 w-3.5" />
                  </Button>
                </label>
              ))}

              <Button variant="secondary" className="mt-2 w-full text-sm">
                Download Selected
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  )
}
