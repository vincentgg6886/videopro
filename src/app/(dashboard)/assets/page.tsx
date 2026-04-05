import { ImageIcon, Film, Music, Package } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const ASSET_CATEGORIES = [
  {
    icon: Package,
    title: "产品素材",
    description: "上传的产品图片和 AI 处理后的素材",
    count: 0,
  },
  {
    icon: ImageIcon,
    title: "人物素材",
    description: "AI 生成的人物形象，可跨项目复用",
    count: 0,
  },
  {
    icon: Music,
    title: "音乐库",
    description: "版权音乐分类浏览",
    count: 0,
  },
  {
    icon: Film,
    title: "成片归档",
    description: "所有已导出的视频",
    count: 0,
  },
]

export default function AssetsPage() {
  return (
    <>
      <div>
        <h1 className="text-2xl font-bold tracking-tight">素材库</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          管理产品图片、人物素材、音乐和成片
        </p>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-4">
        {ASSET_CATEGORIES.map((cat) => (
          <Card
            key={cat.title}
            className="cursor-pointer transition-colors hover:border-zinc-600"
          >
            <CardContent className="flex items-start gap-4 p-6">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10">
                <cat.icon className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold">{cat.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  {cat.description}
                </p>
                <p className="mt-2 text-xs text-zinc-500">
                  {cat.count} 个素材
                </p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="mt-8 rounded-xl border border-dashed border-zinc-700 p-8 text-center">
        <p className="text-sm text-zinc-500">
          素材库功能正在开发中，即将支持素材管理和跨项目复用
        </p>
      </div>
    </>
  )
}
