import { NextRequest, NextResponse } from "next/server"
import { auth } from "@/lib/auth"
import { db } from "@/lib/db"

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await auth()
  if (!session?.user?.id) {
    return NextResponse.json({ error: "未授权" }, { status: 401 })
  }

  const { id } = await params

  const project = await db.project.findFirst({
    where: { id, userId: session.user.id },
    include: {
      scripts: {
        include: {
          shots: { orderBy: { order: "asc" } },
        },
      },
    },
  })

  if (!project) {
    return NextResponse.json({ error: "项目不存在" }, { status: 404 })
  }

  return NextResponse.json({ data: project })
}
