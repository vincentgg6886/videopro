import { NextRequest, NextResponse } from "next/server"
import { auth } from "@/lib/auth"
import { db } from "@/lib/db"
import { generateShotVideo } from "@/server/services/ai-service"

export async function POST(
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
  const shotsWithImages = shots.filter((s) => s.imageData && !s.clipData)

  if (shotsWithImages.length === 0) {
    return NextResponse.json({ error: "没有需要生成视频的镜头" }, { status: 400 })
  }

  const encoder = new TextEncoder()
  const stream = new ReadableStream({
    async start(controller) {
      function sendEvent(event: string, data: unknown) {
        controller.enqueue(
          encoder.encode(`data: ${JSON.stringify({ event, ...(data as object) })}\n\n`)
        )
      }

      sendEvent("progress", {
        message: `正在生成 ${shotsWithImages.length} 个视频...`,
        total: shotsWithImages.length,
        current: 0,
      })

      let completed = 0

      for (const shot of shotsWithImages) {
        sendEvent("progress", {
          message: `正在生成第 ${completed + 1}/${shotsWithImages.length} 个视频（镜头 ${shot.order}）...`,
          current: completed,
          total: shotsWithImages.length,
        })

        try {
          const match = shot.imageData!.match(/^data:([^;]+);base64,(.+)$/)
          if (!match) {
            sendEvent("shotVideoError", { shotId: shot.id, order: shot.order, error: "图片格式错误" })
            completed++
            continue
          }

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
            where: { id: shot.id },
            data: { clipData, clipStatus: "done" },
          })

          completed++
          sendEvent("shotVideo", { shotId: shot.id, order: shot.order, current: completed, total: shotsWithImages.length })
        } catch (err) {
          console.error(`Shot ${shot.order} video failed:`, err)
          await db.shot.update({
            where: { id: shot.id },
            data: { clipStatus: "failed" },
          }).catch(() => {})
          completed++
          sendEvent("shotVideoError", { shotId: shot.id, order: shot.order, error: "视频生成失败" })
        }
      }

      sendEvent("complete", { message: `${completed} 个视频生成完成` })
      controller.close()
    },
  })

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      Connection: "keep-alive",
    },
  })
}
