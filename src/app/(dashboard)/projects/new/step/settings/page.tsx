"use client"

import { useState } from "react"
import {
  Building2,
  Lock,
  Smartphone,
  Monitor,
  MonitorPlay,
} from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { WizardStepper } from "@/components/features/wizard/wizard-stepper"
import { WizardActions } from "@/components/features/wizard/wizard-actions"
import { cn } from "@/lib/utils"
import { useWizardStore } from "@/stores/wizard-store"

const SCENES = [
  {
    id: "elevator",
    label: "电梯广告",
    description: "适合：品牌曝光、新品发布",
    icon: Building2,
    available: true,
  },
  {
    id: "social",
    label: "信息流广告",
    description: "即将推出",
    icon: Smartphone,
    available: false,
  },
  {
    id: "preroll",
    label: "贴片广告",
    description: "即将推出",
    icon: MonitorPlay,
    available: false,
  },
]

const DURATIONS = [
  { value: "10", label: "10s", subtitle: "短视频广告" },
  { value: "15", label: "15s", subtitle: "标准电梯广告" },
  { value: "20", label: "20s", subtitle: "中等时长" },
  { value: "30", label: "30s", subtitle: "加长版" },
]

const RATIOS = [
  { value: "9:16", label: "9:16 竖屏", subtitle: "电梯屏幕", icon: Smartphone },
  { value: "16:9", label: "16:9 横屏", subtitle: "大屏幕", icon: Monitor },
]

const STYLES = [
  {
    id: "premium",
    label: "高端品质",
    description: "高端、简洁、大气",
    gradient: "from-amber-900/40 to-zinc-900",
  },
  {
    id: "warm",
    label: "温暖亲和",
    description: "亲切、生活化、有感染力",
    gradient: "from-orange-900/40 to-zinc-900",
  },
  {
    id: "impact",
    label: "强视觉冲击",
    description: "强视觉、快节奏、促销感",
    gradient: "from-red-900/40 to-zinc-900",
  },
  {
    id: "tech",
    label: "科技现代",
    description: "未来感、数据驱动、专业",
    gradient: "from-blue-900/40 to-zinc-900",
  },
]

export default function SettingsPage() {
  const store = useWizardStore()

  const [scene, setScene] = useState(store.adScene)
  const [duration, setDuration] = useState(String(store.duration))
  const [ratio, setRatio] = useState(store.aspectRatio)
  const [style, setStyle] = useState(store.style)

  function updateScene(value: string) {
    setScene(value)
    store.setSettings({ adScene: value })
  }

  function updateDuration(value: string) {
    setDuration(value)
    store.setSettings({ duration: Number(value) })
  }

  function updateRatio(value: string) {
    setRatio(value)
    store.setSettings({ aspectRatio: value })
  }

  function updateStyle(value: string) {
    setStyle(value)
    store.setSettings({ style: value })
  }

  return (
    <div className="mx-auto max-w-3xl">
      <WizardStepper currentStep="settings" />

      <h1 className="text-2xl font-bold">广告设置</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        配置你的视频广告参数
      </p>

      {/* Scene */}
      <section className="mt-6">
        <h2 className="mb-3 text-sm font-semibold text-zinc-300">广告场景</h2>
        <div className="grid grid-cols-3 gap-3">
          {SCENES.map((s) => (
            <Card
              key={s.id}
              onClick={() => s.available && updateScene(s.id)}
              className={cn(
                "cursor-pointer transition-colors",
                scene === s.id && s.available
                  ? "border-primary bg-primary/5"
                  : "",
                !s.available && "cursor-not-allowed opacity-50"
              )}
            >
              <CardContent className="flex flex-col items-center p-4 text-center">
                {s.available ? (
                  <s.icon className="h-8 w-8 text-zinc-400" />
                ) : (
                  <Lock className="h-8 w-8 text-zinc-600" />
                )}
                <p className="mt-2 text-sm font-medium">{s.label}</p>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  {s.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Duration + Ratio */}
      <div className="mt-6 grid grid-cols-2 gap-6">
        <section>
          <h2 className="mb-3 text-sm font-semibold text-zinc-300">时长</h2>
          <div className="grid grid-cols-2 gap-3">
            {DURATIONS.map((d) => (
              <Card
                key={d.value}
                onClick={() => updateDuration(d.value)}
                className={cn(
                  "cursor-pointer transition-colors",
                  duration === d.value ? "border-primary bg-primary/5" : ""
                )}
              >
                <CardContent className="p-4 text-center">
                  <p className="text-lg font-bold">{d.label}</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {d.subtitle}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section>
          <h2 className="mb-3 text-sm font-semibold text-zinc-300">
            画面比例
          </h2>
          <div className="grid grid-cols-2 gap-3">
            {RATIOS.map((r) => (
              <Card
                key={r.value}
                onClick={() => updateRatio(r.value)}
                className={cn(
                  "cursor-pointer transition-colors",
                  ratio === r.value ? "border-primary bg-primary/5" : ""
                )}
              >
                <CardContent className="flex flex-col items-center p-4 text-center">
                  <r.icon className="h-6 w-6 text-zinc-400" />
                  <p className="mt-1.5 text-sm font-medium">{r.label}</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {r.subtitle}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </div>

      {/* Style */}
      <section className="mt-6">
        <h2 className="mb-1 text-sm font-semibold text-zinc-300">
          风格调性
        </h2>
        <p className="mb-3 text-xs text-muted-foreground">
          选择广告的视觉风格和情感方向
        </p>
        <div className="grid grid-cols-2 gap-3">
          {STYLES.map((s) => (
            <Card
              key={s.id}
              onClick={() => updateStyle(s.id)}
              className={cn(
                "cursor-pointer overflow-hidden transition-colors",
                style === s.id ? "border-primary bg-primary/5" : ""
              )}
            >
              <div
                className={cn(
                  "h-20 bg-gradient-to-br",
                  s.gradient
                )}
              />
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <div
                    className={cn(
                      "h-4 w-4 rounded-full border-2",
                      style === s.id
                        ? "border-primary bg-primary"
                        : "border-zinc-600"
                    )}
                  />
                  <p className="text-sm font-medium">{s.label}</p>
                </div>
                <p className="mt-1 pl-6 text-xs text-muted-foreground">
                  {s.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <WizardActions
        backHref="/projects/new/step/product"
        backLabel="返回"
        nextHref="/projects/new/step/character"
        nextLabel="下一步：人物设定"
      />
    </div>
  )
}
