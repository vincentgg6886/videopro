import { NextResponse } from "next/server"
import { auth } from "@/lib/auth"
import { db } from "@/lib/db"

export async function GET() {
  const session = await auth()
  if (!session?.user?.id) {
    return NextResponse.json({ error: "未授权" }, { status: 401 })
  }

  const projects = await db.project.findMany({
    where: { userId: session.user.id },
    select: {
      id: true,
      name: true,
      status: true,
      productCategory: true,
      duration: true,
      aspectRatio: true,
      adScene: true,
      style: true,
      createdAt: true,
      updatedAt: true,
    },
    orderBy: { createdAt: "desc" },
  })

  const totalProjects = projects.length
  const completedProjects = projects.filter(
    (p) => p.status === "COMPLETED"
  ).length

  return NextResponse.json({
    data: {
      projects,
      stats: {
        totalProjects,
        completedProjects,
      },
    },
  })
}
