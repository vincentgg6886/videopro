import { NextRequest, NextResponse } from "next/server"
import { auth } from "@/lib/auth"
import { extractBrandColors } from "@/server/services/ai-service"

export async function POST(req: NextRequest) {
  const session = await auth()
  if (!session?.user?.id) {
    return NextResponse.json({ error: "未授权" }, { status: 401 })
  }

  try {
    const formData = await req.formData()
    const image = formData.get("image") as File | null
    const productInfo = formData.get("productInfo") as string | null

    if (!image) {
      return NextResponse.json({ error: "缺少图片" }, { status: 400 })
    }

    const bytes = await image.arrayBuffer()
    const base64 = Buffer.from(bytes).toString("base64")

    const colors = await extractBrandColors(
      base64,
      image.type || "image/png",
      productInfo || undefined
    )

    return NextResponse.json({ data: colors })
  } catch (err) {
    console.error("Color extraction error:", err)
    const message = err instanceof Error ? err.message : "颜色提取失败"
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
