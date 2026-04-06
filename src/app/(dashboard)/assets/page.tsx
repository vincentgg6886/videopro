"use client"

import { useEffect, useState } from "react"
import { Trash2, Package, User, Loader2 } from "lucide-react"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"

type Asset = {
  id: string
  name: string
  type: string
  mimeType: string
  data: string
  createdAt: string
}

export default function AssetsPage() {
  const [activeTab, setActiveTab] = useState("PRODUCT_IMAGE")
  const [assets, setAssets] = useState<Asset[]>([])
  const [loading, setLoading] = useState(false)
  const [deleteTarget, setDeleteTarget] = useState<Asset | null>(null)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    fetchAssets(activeTab)
  }, [activeTab])

  async function fetchAssets(type: string) {
    setLoading(true)
    try {
      const res = await fetch(`/api/assets?type=${type}`)
      if (res.ok) {
        const { data } = await res.json()
        setAssets(data ?? [])
      } else {
        setAssets([])
      }
    } catch {
      setAssets([])
    } finally {
      setLoading(false)
    }
  }

  async function handleDelete() {
    if (!deleteTarget) return
    setDeleting(true)
    try {
      await fetch(`/api/assets/${deleteTarget.id}`, { method: "DELETE" })
      setAssets((prev) => prev.filter((a) => a.id !== deleteTarget.id))
    } catch {
      /* silent */
    } finally {
      setDeleting(false)
      setDeleteTarget(null)
    }
  }

  function formatDate(dateStr: string) {
    const d = new Date(dateStr)
    return d.toLocaleDateString("zh-CN", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    })
  }

  return (
    <>
      <div>
        <h1 className="text-2xl font-bold tracking-tight">素材库</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          管理产品图片和人物素材，支持跨项目复用
        </p>
      </div>

      <Tabs
        value={activeTab}
        onValueChange={setActiveTab}
        className="mt-6"
      >
        <TabsList>
          <TabsTrigger value="PRODUCT_IMAGE">
            <Package className="mr-1.5 h-4 w-4" />
            产品素材
          </TabsTrigger>
          <TabsTrigger value="CHARACTER_IMAGE">
            <User className="mr-1.5 h-4 w-4" />
            人物素材
          </TabsTrigger>
        </TabsList>

        <TabsContent value="PRODUCT_IMAGE" className="mt-4">
          {renderAssetGrid()}
        </TabsContent>
        <TabsContent value="CHARACTER_IMAGE" className="mt-4">
          {renderAssetGrid()}
        </TabsContent>
      </Tabs>

      <AlertDialog open={!!deleteTarget} onOpenChange={(open) => !open && setDeleteTarget(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>确认删除</AlertDialogTitle>
            <AlertDialogDescription>
              确定要删除素材「{deleteTarget?.name}」吗？此操作无法撤销。
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={deleting}>取消</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete} disabled={deleting}>
              {deleting ? "删除中..." : "删除"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )

  function renderAssetGrid() {
    if (loading) {
      return (
        <div className="flex items-center justify-center py-20">
          <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
        </div>
      )
    }

    if (assets.length === 0) {
      return (
        <div className="rounded-xl border border-dashed border-zinc-700 p-12 text-center">
          <p className="text-sm text-zinc-500">
            暂无素材。在创建项目时上传的素材会自动保存到这里。
          </p>
        </div>
      )
    }

    return (
      <div className="grid grid-cols-4 gap-4">
        {assets.map((asset) => (
          <div
            key={asset.id}
            className="group relative overflow-hidden rounded-lg border border-zinc-800 bg-card transition-colors hover:border-zinc-600"
          >
            <div className="aspect-square overflow-hidden bg-zinc-900">
              <img
                src={`data:${asset.mimeType};base64,${asset.data}`}
                alt={asset.name}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="p-3">
              <p className="truncate text-sm font-medium">{asset.name}</p>
              <p className="mt-0.5 text-xs text-zinc-500">
                {formatDate(asset.createdAt)}
              </p>
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="absolute right-1 top-1 h-7 w-7 opacity-0 transition-opacity group-hover:opacity-100 bg-black/60 hover:bg-red-500/80 text-white"
              onClick={() => setDeleteTarget(asset)}
            >
              <Trash2 className="h-3.5 w-3.5" />
            </Button>
          </div>
        ))}
      </div>
    )
  }
}
