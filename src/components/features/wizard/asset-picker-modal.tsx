"use client"

import { useEffect, useState } from "react"
import { X, Check, Loader2, ImageIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface Asset {
  id: string
  type: string
  name: string
  data: string
  mimeType: string
  createdAt: string
}

interface AssetPickerModalProps {
  open: boolean
  onClose: () => void
  assetType: "PRODUCT_IMAGE" | "CHARACTER_IMAGE"
  onSelect: (assets: Asset[]) => void
  multiple?: boolean
  title?: string
}

export function AssetPickerModal({
  open,
  onClose,
  assetType,
  onSelect,
  multiple = false,
  title = "从素材库选择",
}: AssetPickerModalProps) {
  const [assets, setAssets] = useState<Asset[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set())

  useEffect(() => {
    if (!open) return
    setLoading(true)
    setSelectedIds(new Set())
    fetch(`/api/assets?type=${assetType}`)
      .then((r) => r.json())
      .then(({ data }) => setAssets(data || []))
      .catch(() => setAssets([]))
      .finally(() => setLoading(false))
  }, [open, assetType])

  function toggleSelect(id: string) {
    setSelectedIds((prev) => {
      const next = new Set(prev)
      if (next.has(id)) {
        next.delete(id)
      } else {
        if (!multiple) next.clear()
        next.add(id)
      }
      return next
    })
  }

  function handleConfirm() {
    const selected = assets.filter((a) => selectedIds.has(a.id))
    onSelect(selected)
    onClose()
  }

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/60" onClick={onClose} />
      <div className="relative w-full max-w-2xl rounded-xl border border-border bg-card p-6 shadow-xl">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">{title}</h2>
          <button onClick={onClose} className="text-zinc-400 hover:text-white">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-4 max-h-[400px] min-h-[200px] overflow-y-auto">
          {loading ? (
            <div className="flex h-48 items-center justify-center">
              <Loader2 className="h-6 w-6 animate-spin text-primary" />
            </div>
          ) : assets.length === 0 ? (
            <div className="flex h-48 flex-col items-center justify-center text-center">
              <ImageIcon className="h-10 w-10 text-zinc-600" />
              <p className="mt-3 text-sm text-zinc-500">素材库中暂无此类素材</p>
              <p className="mt-1 text-xs text-zinc-600">上传或生成后会自动保存到这里</p>
            </div>
          ) : (
            <div className="grid grid-cols-4 gap-3">
              {assets.map((asset) => (
                <div
                  key={asset.id}
                  onClick={() => toggleSelect(asset.id)}
                  className={cn(
                    "group relative cursor-pointer overflow-hidden rounded-lg border-2 transition-all",
                    selectedIds.has(asset.id)
                      ? "border-primary ring-2 ring-primary/30"
                      : "border-transparent hover:border-zinc-600"
                  )}
                >
                  <img
                    src={`data:${asset.mimeType};base64,${asset.data}`}
                    alt={asset.name}
                    className="aspect-square w-full object-cover"
                  />
                  {selectedIds.has(asset.id) && (
                    <div className="absolute right-1 top-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary">
                      <Check className="h-3 w-3 text-white" />
                    </div>
                  )}
                  <div className="absolute bottom-0 left-0 right-0 bg-black/60 px-2 py-1">
                    <p className="truncate text-[10px] text-zinc-300">{asset.name}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="mt-4 flex items-center justify-between">
          <p className="text-xs text-zinc-500">
            已选择 {selectedIds.size} 个素材
          </p>
          <div className="flex gap-2">
            <Button variant="ghost" size="sm" onClick={onClose}>
              取消
            </Button>
            <Button
              size="sm"
              onClick={handleConfirm}
              disabled={selectedIds.size === 0}
            >
              确认选择
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
