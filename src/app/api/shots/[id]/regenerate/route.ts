import { NextRequest, NextResponse } from "next/server"
import { auth } from "@/lib/auth"
import { db } from "@/lib/db"
import { generateShotImage, generateShotVideo } from "@/server/services/ai-service"

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await auth()
  if (!session?.user?.id) {
    return NextResponse.json({ error: "未授权" }, { status: 401 })
  }

  const { id } = await params
  let body: { type?: "image" | "video" | "both" } = {}
  try {
    body = await req.json()
  } catch {}

  const type = body.type || "both"

  // Get shot with project info
  const shot = await db.shot.findUnique({
    where: { id },
    include: {
      script: {
        include: {
          project: true,
        },
      },
    },
  })

  if (!shot || shot.script.project.userId !== session.user.id) {
    return NextResponse.json({ error: "镜头不存在" }, { status: 404 })
  }

  const project = shot.script.project

  try {
    let imageData = shot.imageData

    // Regenerate image
    if (type === "image" || type === "both") {
      const img = await generateShotImage(
        shot.descriptionEn || shot.description,
        shot.shotType,
        project.aspectRatio,
        shot.duration
      )
      imageData = `data:${img.mimeType};base64,${img.base64}`

      await db.shot.update({
        where: { id },
        data: { imageData, clipData: null, clipStatus: "pending" },
      })
    }

    // Regenerate video
    if ((type === "video" || type === "both") && imageData) {
      const match = imageData.match(/^data:([^;]+);base64,(.+)$/)
      if (match) {
        const [, mimeType, base64] = match
        const videoResult = await generateShotVideo(
          base64,
          mimeType,
          shot.descriptionEn || shot.description,
          shot.duration,
          project.aspectRatio
        )
        const clipData = `data:video/mp4;base64,${videoResult.videoBase64}`

        await db.shot.update({
          where: { id },
          data: { clipData, clipStatus: "done" },
        })

        return NextResponse.json({
          data: { imageData, clipData, clipStatus: "done" },
        })
      }
    }

    return NextResponse.json({
      data: {
        imageData,
        clipData: shot.clipData,
        clipStatus: shot.clipStatus,
      },
    })
  } catch (err) {
    console.error("Shot regenerate error:", err)
    const message = err instanceof Error ? err.message : "重新生成失败"
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
