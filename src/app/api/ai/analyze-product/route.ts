import { NextRequest, NextResponse } from "next/server"
import { auth } from "@/lib/auth"
import { analyzeProduct } from "@/server/services/ai-service"

const ALLOWED_MIME_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
]
const MAX_FILE_SIZE = 10 * 1024 * 1024 // 10MB

export async function POST(req: NextRequest) {
  const session = await auth()
  if (!session?.user) {
    return NextResponse.json({ error: "未授权" }, { status: 401 })
  }

  let formData: FormData
  try {
    formData = await req.formData()
  } catch {
    return NextResponse.json({ error: "无效的表单数据" }, { status: 400 })
  }

  const file = formData.get("image") as File | null

  if (!file) {
    return NextResponse.json({ error: "请上传产品图片" }, { status: 400 })
  }

  const mimeType = file.type || "image/jpeg"
  if (!ALLOWED_MIME_TYPES.includes(mimeType)) {
    return NextResponse.json(
      { error: "不支持的图片格式，请上传 JPG、PNG、WebP 或 GIF 格式" },
      { status: 400 }
    )
  }

  if (file.size > MAX_FILE_SIZE) {
    return NextResponse.json(
      { error: "图片大小不能超过 10MB" },
      { status: 400 }
    )
  }

  const bytes = await file.arrayBuffer()
  const base64 = Buffer.from(bytes).toString("base64")

  try {
    const result = await analyzeProduct(base64, mimeType)
    return NextResponse.json({ data: result })
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "AI 分析失败"
    return NextResponse.json({ error: message }, { status: 502 })
  }
}
