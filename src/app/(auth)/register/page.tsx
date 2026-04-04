"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { Play, Mail, Lock, Eye, EyeOff, UserIcon, Loader2 } from "lucide-react"
import { useState } from "react"
import { signIn } from "next-auth/react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function RegisterPage() {
  const router = useRouter()
  const [showPassword, setShowPassword] = useState(false)
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const strength = password.length === 0 ? 0 : password.length < 6 ? 25 : password.length < 10 ? 50 : password.length < 14 ? 75 : 100
  const strengthLabel = strength === 0 ? "" : strength <= 25 ? "弱" : strength <= 50 ? "一般" : strength <= 75 ? "良好" : "强"
  const strengthColor = strength <= 25 ? "bg-red-500" : strength <= 50 ? "bg-amber-500" : strength <= 75 ? "bg-emerald-400" : "bg-emerald-500"

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError("")
    setLoading(true)

    const formData = new FormData(e.currentTarget)
    const name = formData.get("name") as string
    const email = formData.get("email") as string
    const pwd = formData.get("password") as string
    const confirmPassword = formData.get("confirmPassword") as string

    if (pwd !== confirmPassword) {
      setError("两次密码不一致")
      setLoading(false)
      return
    }

    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password: pwd, confirmPassword }),
    })

    if (!res.ok) {
      let errorMsg = "注册失败"
      try {
        const data = await res.json()
        errorMsg = data.error || errorMsg
      } catch {
        // Response body may not be JSON
      }
      setError(errorMsg)
      setLoading(false)
      return
    }

    const result = await signIn("credentials", {
      email,
      password: pwd,
      redirect: false,
    })

    setLoading(false)

    if (result?.error) {
      setError("注册成功，但自动登录失败，请手动登录")
      router.push("/login")
      return
    }

    router.push("/dashboard")
    router.refresh()
  }

  return (
    <div className="flex min-h-screen">
      {/* Left — Branding */}
      <div className="hidden w-1/2 flex-col justify-between bg-gradient-to-br from-indigo-950 to-violet-950 p-12 lg:flex">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10">
            <Play className="h-4 w-4 fill-white text-white" />
          </div>
          <span className="text-lg font-bold text-white">VideoPro</span>
        </div>
        <div>
          <h2 className="text-3xl font-bold leading-tight text-white">
            开始创作
            <br />
            专业级视频广告
          </h2>
          <p className="mt-3 max-w-sm text-sm text-indigo-200/70">
            加入数千家使用 AI 制作 TVC 广告的广告主，效率提升 10 倍，成本降低 90%。
          </p>
          <div className="mt-6 space-y-2 text-sm text-indigo-200/60">
            <p>&#10003; 每月 3 条免费视频</p>
            <p>&#10003; 无需信用卡</p>
            <p>&#10003; 内置广告行业专业知识</p>
          </div>
        </div>
        <div className="text-xs text-indigo-200/30">
          &copy; 2026 VideoPro. All rights reserved.
        </div>
      </div>

      {/* Right — Form */}
      <div className="flex flex-1 items-center justify-center px-8">
        <div className="w-full max-w-sm">
          <div className="mb-8 flex items-center gap-2 lg:hidden">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-violet-500">
              <Play className="h-4 w-4 fill-white text-white" />
            </div>
            <span className="text-lg font-bold">VideoPro</span>
          </div>

          <h1 className="text-2xl font-bold">创建账户</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            开始创作专业级视频广告
          </p>

          {error && (
            <div className="mt-4 rounded-lg bg-red-500/10 px-4 py-2 text-sm text-red-400">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <Label htmlFor="name">姓名</Label>
              <div className="relative mt-1.5">
                <UserIcon className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input id="name" name="name" type="text" placeholder="请输入姓名" className="pl-9" required />
              </div>
            </div>

            <div>
              <Label htmlFor="email">邮箱</Label>
              <div className="relative mt-1.5">
                <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input id="email" name="email" type="email" placeholder="请输入邮箱地址" className="pl-9" required />
              </div>
            </div>

            <div>
              <Label htmlFor="password">密码</Label>
              <div className="relative mt-1.5">
                <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="请设置密码"
                  className="pl-9 pr-9"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  aria-label={showPassword ? "隐藏密码" : "显示密码"}
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              {password.length > 0 && (
                <div className="mt-2 flex items-center gap-2">
                  <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-zinc-800">
                    <div className={`h-full rounded-full transition-all ${strengthColor}`} style={{ width: `${strength}%` }} />
                  </div>
                  <span className="text-xs text-muted-foreground">{strengthLabel}</span>
                </div>
              )}
            </div>

            <div>
              <Label htmlFor="confirmPassword">确认密码</Label>
              <div className="relative mt-1.5">
                <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input id="confirmPassword" name="confirmPassword" type="password" placeholder="请再次输入密码" className="pl-9" required />
              </div>
            </div>

            <div className="flex items-start gap-2">
              <input type="checkbox" id="terms" className="mt-1 h-4 w-4 rounded border-zinc-700 bg-zinc-800" required />
              <Label htmlFor="terms" className="text-xs text-muted-foreground">
                我同意{" "}
                <Link href="#" className="text-primary hover:underline">服务条款</Link>{" "}和{" "}
                <Link href="#" className="text-primary hover:underline">隐私政策</Link>
              </Label>
            </div>

            <Button className="w-full bg-gradient-to-r from-indigo-500 to-violet-500" type="submit" disabled={loading}>
              {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              创建账户
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-muted-foreground">
            已有账户？{" "}
            <Link href="/login" className="text-primary hover:underline">立即登录</Link>
          </p>
        </div>
      </div>
    </div>
  )
}
