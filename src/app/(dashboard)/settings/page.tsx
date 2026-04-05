"use client"

import { useState } from "react"
import { User, Mail, Lock, Bell, CreditCard, LogOut } from "lucide-react"
import { signOut } from "next-auth/react"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"

export default function SettingsPage() {
  const [saving, setSaving] = useState(false)

  return (
    <>
      <div>
        <h1 className="text-2xl font-bold tracking-tight">设置</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          管理你的账户和偏好设置
        </p>
      </div>

      <div className="mt-6 max-w-2xl space-y-6">
        {/* Profile */}
        <Card>
          <CardContent className="p-6">
            <h2 className="flex items-center gap-2 font-semibold">
              <User className="h-4 w-4" />
              个人信息
            </h2>
            <div className="mt-4 space-y-4">
              <div>
                <Label>姓名</Label>
                <Input className="mt-1" placeholder="你的姓名" />
              </div>
              <div>
                <Label>邮箱</Label>
                <Input className="mt-1" type="email" placeholder="你的邮箱" disabled />
                <p className="mt-1 text-xs text-zinc-500">邮箱不可修改</p>
              </div>
              <Button size="sm" disabled={saving}>
                保存修改
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Password */}
        <Card>
          <CardContent className="p-6">
            <h2 className="flex items-center gap-2 font-semibold">
              <Lock className="h-4 w-4" />
              修改密码
            </h2>
            <div className="mt-4 space-y-4">
              <div>
                <Label>当前密码</Label>
                <Input className="mt-1" type="password" />
              </div>
              <div>
                <Label>新密码</Label>
                <Input className="mt-1" type="password" />
              </div>
              <div>
                <Label>确认新密码</Label>
                <Input className="mt-1" type="password" />
              </div>
              <Button size="sm" variant="outline">
                更新密码
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Plan */}
        <Card>
          <CardContent className="p-6">
            <h2 className="flex items-center gap-2 font-semibold">
              <CreditCard className="h-4 w-4" />
              订阅计划
            </h2>
            <div className="mt-4 flex items-center justify-between rounded-lg bg-zinc-900 p-4">
              <div>
                <p className="font-medium">免费版</p>
                <p className="mt-0.5 text-sm text-muted-foreground">
                  每月 50 条视频额度
                </p>
              </div>
              <Button variant="outline" size="sm" disabled>
                升级计划（即将推出）
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Notifications */}
        <Card>
          <CardContent className="p-6">
            <h2 className="flex items-center gap-2 font-semibold">
              <Bell className="h-4 w-4" />
              通知设置
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              通知功能即将推出
            </p>
          </CardContent>
        </Card>

        <Separator />

        {/* Logout */}
        <Button
          variant="destructive"
          onClick={() => signOut({ callbackUrl: "/login" })}
          className="w-full"
        >
          <LogOut className="mr-2 h-4 w-4" />
          退出登录
        </Button>
      </div>
    </>
  )
}
