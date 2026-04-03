"use client"

import { RefreshCw, Volume2, Music } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import type { Shot } from "./shot-list-panel"

interface ShotPropertiesPanelProps {
  shot: Shot
}

const SHOT_TYPES = ["特写", "中景", "全景", "产品", "分屏", "片尾", "转场"]
const TRANSITIONS = ["硬切", "溶解", "滑动", "缩放"]

export function ShotPropertiesPanel({ shot }: ShotPropertiesPanelProps) {
  return (
    <div className="flex h-full w-[320px] flex-col border-l border-border bg-card">
      <div className="border-b border-border px-4 py-3">
        <h3 className="text-sm font-semibold">镜头详情</h3>
        <p className="text-xs text-muted-foreground">镜头 {shot.id}</p>
      </div>

      <div className="flex-1 space-y-5 overflow-y-auto p-4">
        {/* Visual section */}
        <section>
          <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-zinc-500">
            画面
          </h4>

          <div className="space-y-3">
            <div>
              <Label className="text-xs">镜头类型</Label>
              <Select defaultValue={shot.type}>
                <SelectTrigger className="mt-1 h-9 text-xs">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {SHOT_TYPES.map((type) => (
                    <SelectItem key={type} value={type} className="text-xs">
                      {type}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label className="text-xs">时长</Label>
              <div className="mt-1 flex items-center gap-2">
                <Button variant="secondary" size="icon" className="h-8 w-8 text-xs">
                  -
                </Button>
                <Input
                  defaultValue={shot.duration}
                  className="h-8 w-16 text-center text-xs"
                />
                <Button variant="secondary" size="icon" className="h-8 w-8 text-xs">
                  +
                </Button>
              </div>
            </div>

            <div>
              <Label className="text-xs">画面提示词</Label>
              <Textarea
                className="mt-1 h-24 text-xs"
                defaultValue={`${shot.type} shot — Young woman examining her skin in the mirror, touching her face with concern, natural light, shallow depth of field`}
              />
            </div>

            <Button variant="outline" size="sm" className="w-full text-xs">
              <RefreshCw className="mr-1.5 h-3.5 w-3.5" />
              重新生成镜头
            </Button>
          </div>
        </section>

        <Separator />

        {/* Audio section */}
        <section>
          <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-zinc-500">
            音频
          </h4>

          <div className="space-y-3">
            <div>
              <Label className="flex items-center gap-1.5 text-xs">
                <Volume2 className="h-3 w-3" />
                配音
              </Label>
              <Textarea
                className="mt-1 h-16 text-xs"
                defaultValue={shot.voiceover.replace(/"/g, "")}
              />
              <Button
                variant="ghost"
                size="sm"
                className="mt-1 text-[10px] text-muted-foreground"
              >
                <RefreshCw className="mr-1 h-3 w-3" />
                重新生成配音
              </Button>
            </div>

            <div>
              <Label className="flex items-center gap-1.5 text-xs">
                <Music className="h-3 w-3" />
                背景音乐
              </Label>
              <Select defaultValue="uplifting">
                <SelectTrigger className="mt-1 h-9 text-xs">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="uplifting" className="text-xs">
                    积极企业风
                  </SelectItem>
                  <SelectItem value="gentle" className="text-xs">
                    温柔钢琴
                  </SelectItem>
                  <SelectItem value="energetic" className="text-xs">
                    活力流行
                  </SelectItem>
                  <SelectItem value="minimal" className="text-xs">
                    简约氛围
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </section>

        <Separator />

        {/* Transition section */}
        <section>
          <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-zinc-500">
            转场
          </h4>
          <div>
            <Label className="text-xs">转场效果</Label>
            <Select defaultValue="硬切">
              <SelectTrigger className="mt-1 h-9 text-xs">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {TRANSITIONS.map((t) => (
                  <SelectItem key={t} value={t} className="text-xs">
                    {t}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </section>
      </div>
    </div>
  )
}
