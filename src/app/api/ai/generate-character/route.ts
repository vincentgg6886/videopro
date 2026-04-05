import { NextRequest, NextResponse } from "next/server"
import { auth } from "@/lib/auth"
import { generateCharacterImage } from "@/server/services/ai-service"

export async function POST(req: NextRequest) {
  const session = await auth()
  if (!session?.user?.id) {
    return NextResponse.json({ error: "未授权" }, { status: 401 })
  }

  let body: {
    description: string
    viewType: string
    referenceBase64?: string
    referenceMimeType?: string
  }
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: "无效的请求体" }, { status: 400 })
  }

  const { description, viewType, referenceBase64, referenceMimeType } = body
  if (!description || !viewType) {
    return NextResponse.json(
      { error: "缺少 description 或 viewType 参数" },
      { status: 400 }
    )
  }

  const referenceImage =
    referenceBase64 && referenceMimeType
      ? { base64: referenceBase64, mimeType: referenceMimeType }
      : undefined

  try {
    const image = await generateCharacterImage(description, viewType, referenceImage)
    return NextResponse.json({ data: image })
  } catch (err) {
    console.error("Character generation error:", err)
    const message =
      err instanceof Error ? err.message : "人物图像生成失败"
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
