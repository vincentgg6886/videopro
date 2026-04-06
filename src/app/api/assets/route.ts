import { NextRequest, NextResponse } from "next/server"
import { auth } from "@/lib/auth"
import { db } from "@/lib/db"

export async function GET(req: NextRequest) {
  const session = await auth()
  if (!session?.user?.id) {
    return NextResponse.json({ error: "未授权" }, { status: 401 })
  }

  const typeParam = req.nextUrl.searchParams.get("type")

  const assets = await db.asset.findMany({
    where: {
      userId: session.user.id,
      ...(typeParam ? { type: typeParam as "PRODUCT_IMAGE" | "CHARACTER_IMAGE" } : {}),
    },
    select: {
      id: true,
      type: true,
      name: true,
      data: true,
      mimeType: true,
      createdAt: true,
    },
    orderBy: { createdAt: "desc" },
  })

  return NextResponse.json({ data: assets })
}

export async function POST(req: NextRequest) {
  const session = await auth()
  if (!session?.user?.id) {
    return NextResponse.json({ error: "未授权" }, { status: 401 })
  }

  let body: { name: string; type: string; data: string; mimeType: string }
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: "无效的请求体" }, { status: 400 })
  }

  const { name, type, data, mimeType } = body
  if (!name || !type || !data || !mimeType) {
    return NextResponse.json({ error: "缺少必要参数" }, { status: 400 })
  }

  if (type !== "PRODUCT_IMAGE" && type !== "CHARACTER_IMAGE") {
    return NextResponse.json({ error: "无效的素材类型" }, { status: 400 })
  }

  const asset = await db.asset.create({
    data: {
      userId: session.user.id,
      type: type as "PRODUCT_IMAGE" | "CHARACTER_IMAGE",
      name,
      data,
      mimeType,
    },
  })

  return NextResponse.json({ data: { id: asset.id } }, { status: 201 })
}
