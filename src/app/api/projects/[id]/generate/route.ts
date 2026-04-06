import { NextRequest, NextResponse } from "next/server"
import { auth } from "@/lib/auth"
import { db } from "@/lib/db"
import { generateScript, generateShotImage, generateShotVideo } from "@/server/services/ai-service"
import type { ProductBrief } from "@/server/services/ai-service"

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
  })

  if (!project) {
    return NextResponse.json({ error: "项目不存在" }, { status: 404 })
  }

  let body: {
    productImages?: Array<{ base64: string; mimeType: string }>
    characterRef?: { base64: string; mimeType: string } | null
  } = {}
  try {
    body = await req.json()
  } catch {
    // OK — refs are optional
  }

  const productRefs = (body.productImages || []).slice(0, 4)
  const charRef = body.characterRef || undefined

  // Use Server-Sent Events for real-time progress
  const encoder = new TextEncoder()
  const stream = new ReadableStream({
    async start(controller) {
      function sendEvent(event: string, data: unknown) {
        controller.enqueue(encoder.encode(`data: ${JSON.stringify({ event, ...data as object })}\n\n`))
      }

      try {
        // === Stage 1: Generate Script ===
        sendEvent("progress", { stage: "script", status: "generating", message: "正在生成分镜头脚本..." })

        const sellingPoints = project.sellingPoints ? JSON.parse(project.sellingPoints) : []
        const productBrief: ProductBrief = {
          category: project.productCategory || "",
          productName: project.productName || "",
          sellingPoints,
          targetAudience: project.targetAudience || "",
        }

        const scriptResult = await generateScript(productBrief, {
          adScene: project.adScene,
          duration: project.duration,
          aspectRatio: project.aspectRatio,
          style: project.style,
          characterDesc: project.characterDesc || undefined,
          slogan: project.slogan || undefined,
          promoText: project.promoText || undefined,
        })

        sendEvent("progress", { stage: "script", status: "done", message: `脚本生成完成 — ${scriptResult.shots.length} 个镜头`, shotCount: scriptResult.shots.length })

        // Save script + shots to DB
        const script = await db.creativeScript.create({
          data: {
            projectId: id,
            shots: {
              create: scriptResult.shots.map((shot) => ({
                order: shot.order,
                shotType: shot.shotType,
                description: shot.description,
                descriptionEn: shot.descriptionEn || null,
                voiceover: shot.voiceover,
                duration: shot.duration,
                transition: shot.transition,
              })),
            },
          },
          include: { shots: { orderBy: { order: "asc" } } },
        })

        sendEvent("shots", { shots: script.shots })

        // === Stage 2: Generate Shot Images ===
        sendEvent("progress", { stage: "images", status: "generating", message: "正在生成分镜头图片..." })

        for (let i = 0; i < script.shots.length; i++) {
          const shot = script.shots[i]
          sendEvent("progress", {
            stage: "images",
            status: "generating",
            message: `正在生成第 ${i + 1}/${script.shots.length} 张分镜图...`,
            current: i + 1,
            total: script.shots.length,
          })

          try {
            const img = await generateShotImage(
              shot.descriptionEn || shot.description,
              shot.shotType,
              project.aspectRatio,
              shot.duration,
              charRef,
              productRefs
            )
            const imageData = `data:${img.mimeType};base64,${img.base64}`

            await db.shot.update({
              where: { id: shot.id },
              data: { imageData },
            })

            sendEvent("shotImage", { shotId: shot.id, order: shot.order, imageData })
          } catch (err) {
            console.error(`Shot ${shot.order} image failed:`, err)
            sendEvent("shotImageError", { order: shot.order, error: "图片生成失败" })
          }
        }

        sendEvent("progress", { stage: "images", status: "done", message: "分镜图生成完成" })

        // === Stage 3: Generate Videos ===
        sendEvent("progress", { stage: "videos", status: "generating", message: "正在生成视频..." })

        for (let i = 0; i < script.shots.length; i++) {
          const shot = script.shots[i]

          // Reload shot to get imageData
          const updatedShot = await db.shot.findUnique({ where: { id: shot.id } })
          if (!updatedShot?.imageData) continue

          sendEvent("progress", {
            stage: "videos",
            status: "generating",
            message: `正在生成第 ${i + 1}/${script.shots.length} 个视频...`,
            current: i + 1,
            total: script.shots.length,
          })

          try {
            const match = updatedShot.imageData.match(/^data:([^;]+);base64,(.+)$/)
            if (!match) continue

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

            sendEvent("shotVideo", { shotId: shot.id, order: shot.order })
          } catch (err) {
            console.error(`Shot ${shot.order} video failed:`, err)
            await db.shot.update({
              where: { id: shot.id },
              data: { clipStatus: "failed" },
            }).catch(() => {})
            sendEvent("shotVideoError", { shotId: shot.id, order: shot.order, error: "视频生成失败" })
          }
        }

        sendEvent("progress", { stage: "videos", status: "done", message: "视频生成完成" })

        // === Done ===
        await db.project.update({
          where: { id },
          data: { status: "COMPLETED" },
        })

        sendEvent("complete", { message: "全部生成完成！" })
      } catch (err) {
        console.error("Generation error:", err)
        sendEvent("error", { message: err instanceof Error ? err.message : "生成失败" })

        await db.project.update({
          where: { id },
          data: { status: "FAILED" },
        }).catch(() => {})
      } finally {
        controller.close()
      }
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
