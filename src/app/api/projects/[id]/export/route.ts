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
        include: { shots: { orderBy: { order: "asc" } } },
      },
    },
  })

  if (!project) {
    return NextResponse.json({ error: "项目不存在" }, { status: 404 })
  }

  const shots = project.scripts?.[0]?.shots || []
  const videoShots = shots.filter((s) => s.clipData)

  // Build export data
  const exportData = {
    project: {
      id: project.id,
      name: project.name,
      duration: project.duration,
      aspectRatio: project.aspectRatio,
      style: project.style,
    },
    shots: shots.map((s) => ({
      order: s.order,
      shotType: s.shotType,
      description: s.description,
      voiceover: s.voiceover,
      duration: s.duration,
      transition: s.transition,
      hasImage: !!s.imageData,
      hasVideo: !!s.clipData,
      videoUrl: s.clipData, // Seedance video URL
      imageData: s.imageData, // base64 storyboard image
    })),
    videoCount: videoShots.length,
    totalShots: shots.length,
  }

  return NextResponse.json({ data: exportData })
}
