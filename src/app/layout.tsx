import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "VideoPro — AI 视频广告生成平台",
  description:
    "AI 驱动的 TVC 广告视频生成平台。上传产品图片，几分钟内获得专业级广告视频。",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="zh-CN" className="dark">
      <body className="min-h-screen bg-background font-sans text-foreground antialiased">
        {children}
      </body>
    </html>
  )
}
