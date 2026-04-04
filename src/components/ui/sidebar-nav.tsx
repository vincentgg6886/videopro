"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  LayoutDashboard,
  FolderOpen,
  ImageIcon,
  Settings,
  Play,
  ChevronDown,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"

const NAV_ITEMS = [
  { href: "/dashboard", label: "工作台", icon: LayoutDashboard },
  { href: "/projects", label: "我的项目", icon: FolderOpen },
  { href: "/assets", label: "素材库", icon: ImageIcon },
  { href: "/settings", label: "设置", icon: Settings },
]

type SidebarNavProps = {
  userName?: string
  userEmail?: string
  projectCount?: number
}

export function SidebarNav({ userName = "用户", userEmail = "", projectCount = 0 }: SidebarNavProps) {
  const pathname = usePathname()

  return (
    <aside className="fixed inset-y-0 left-0 z-30 flex w-60 flex-col border-r border-border bg-card">
      {/* Logo */}
      <div className="flex items-center gap-2 px-6 py-5">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-violet-500">
          <Play className="h-4 w-4 fill-white text-white" />
        </div>
        <span className="text-lg font-bold tracking-tight">VideoPro</span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1 px-3 py-2">
        {NAV_ITEMS.map((item) => {
          const isActive =
            pathname === item.href || pathname?.startsWith(item.href + "/")
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                isActive
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
              )}
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </Link>
          )
        })}
      </nav>

      {/* Usage */}
      <div className="border-t border-border px-4 py-3">
        <div className="mb-1 flex items-center justify-between text-xs text-muted-foreground">
          <span>{projectCount} / 50 条视频</span>
          <span>本月</span>
        </div>
        <Progress value={Math.min((projectCount / 50) * 100, 100)} className="h-1.5" />
      </div>

      {/* User */}
      <div className="border-t border-border px-4 py-3">
        <button className="flex w-full items-center gap-3 rounded-lg px-2 py-1.5 text-sm hover:bg-accent">
          <Avatar className="h-8 w-8">
            <AvatarFallback className="bg-primary/20 text-xs text-primary">
              {userName.slice(0, 2).toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 text-left">
            <p className="text-sm font-medium leading-none">{userName}</p>
            <p className="mt-0.5 truncate text-xs text-muted-foreground">
              {userEmail}
            </p>
          </div>
          <ChevronDown className="h-4 w-4 text-muted-foreground" />
        </button>
      </div>
    </aside>
  )
}
