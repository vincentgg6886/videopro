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

const SHOT_TYPES = ["Close-up", "Medium", "Wide", "Product", "Split-screen", "End-frame", "Transition"]
const TRANSITIONS = ["Cut", "Dissolve", "Slide", "Zoom"]

export function ShotPropertiesPanel({ shot }: ShotPropertiesPanelProps) {
  return (
    <div className="flex h-full w-[320px] flex-col border-l border-border bg-card">
      <div className="border-b border-border px-4 py-3">
        <h3 className="text-sm font-semibold">Shot Details</h3>
        <p className="text-xs text-muted-foreground">Shot {shot.id}</p>
      </div>

      <div className="flex-1 space-y-5 overflow-y-auto p-4">
        {/* Visual section */}
        <section>
          <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-zinc-500">
            Visual
          </h4>

          <div className="space-y-3">
            <div>
              <Label className="text-xs">Shot Type</Label>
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
              <Label className="text-xs">Duration</Label>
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
              <Label className="text-xs">Camera Prompt</Label>
              <Textarea
                className="mt-1 h-24 text-xs"
                defaultValue={`${shot.type} shot — Young woman examining her skin in the mirror, touching her face with concern, natural light, shallow depth of field`}
              />
            </div>

            <Button variant="outline" size="sm" className="w-full text-xs">
              <RefreshCw className="mr-1.5 h-3.5 w-3.5" />
              Regenerate Shot
            </Button>
          </div>
        </section>

        <Separator />

        {/* Audio section */}
        <section>
          <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-zinc-500">
            Audio
          </h4>

          <div className="space-y-3">
            <div>
              <Label className="flex items-center gap-1.5 text-xs">
                <Volume2 className="h-3 w-3" />
                Voiceover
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
                Regenerate Voice
              </Button>
            </div>

            <div>
              <Label className="flex items-center gap-1.5 text-xs">
                <Music className="h-3 w-3" />
                Background Music
              </Label>
              <Select defaultValue="uplifting">
                <SelectTrigger className="mt-1 h-9 text-xs">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="uplifting" className="text-xs">
                    Uplifting Corporate
                  </SelectItem>
                  <SelectItem value="gentle" className="text-xs">
                    Gentle Piano
                  </SelectItem>
                  <SelectItem value="energetic" className="text-xs">
                    Energetic Pop
                  </SelectItem>
                  <SelectItem value="minimal" className="text-xs">
                    Minimal Ambient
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
            Transition
          </h4>
          <div>
            <Label className="text-xs">Transition In</Label>
            <Select defaultValue="Cut">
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
