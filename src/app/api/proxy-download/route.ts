import { NextRequest, NextResponse } from "next/server"
import { auth } from "@/lib/auth"

export async function GET(req: NextRequest) {
  const session = await auth()
  if (!session?.user?.id) {
    return NextResponse.json({ error: "未授权" }, { status: 401 })
  }

  const url = req.nextUrl.searchParams.get("url")
  if (!url) {
    return NextResponse.json({ error: "缺少 url 参数" }, { status: 400 })
  }

  // Only allow Seedance/Volcengine URLs
  if (!url.includes("volces.com") && !url.includes("volcengine.com")) {
    return NextResponse.json({ error: "不支持的 URL" }, { status: 400 })
  }

  try {
    const res = await fetch(url)
    if (!res.ok) {
      return NextResponse.json({ error: "下载失败" }, { status: res.status })
    }

    const buffer = await res.arrayBuffer()

    return new NextResponse(buffer, {
      headers: {
        "Content-Type": res.headers.get("Content-Type") || "video/mp4",
        "Content-Disposition": "attachment; filename=video.mp4",
        "Content-Length": String(buffer.byteLength),
      },
    })
  } catch {
    return NextResponse.json({ error: "代理下载失败" }, { status: 500 })
  }
}
