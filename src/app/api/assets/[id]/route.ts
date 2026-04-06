import { NextRequest, NextResponse } from "next/server"
import { auth } from "@/lib/auth"
import { db } from "@/lib/db"

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await auth()
  if (!session?.user?.id) {
    return NextResponse.json({ error: "未授权" }, { status: 401 })
  }

  const { id } = await params

  const asset = await db.asset.findFirst({
    where: { id, userId: session.user.id },
  })

  if (!asset) {
    return NextResponse.json({ error: "素材不存在" }, { status: 404 })
  }

  await db.asset.delete({ where: { id } })

  return NextResponse.json({ data: { success: true } })
}
