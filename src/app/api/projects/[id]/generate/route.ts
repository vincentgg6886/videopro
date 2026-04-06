import { NextRequest, NextResponse } from "next/server"
import { auth } from "@/lib/auth"
import { db } from "@/lib/db"
import { generateScript, generateShotImage } from "@/server/services/ai-service"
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
    // refs are optional
  }

  const productRefs = (body.productImages || []).slice(0, 4)
  const charRef = body.characterRef || undefined

  // Narrow project type for use inside stream callback
  const proj = project!
  const encoder = new TextEncoder()
  const stream = new ReadableStream({
    async start(controller) {
      function sendEvent(event: string, data: unknown) {
        controller.enqueue(
          encoder.encode(`data: ${JSON.stringify({ event, ...(data as object) })}\n\n`)
        )
      }

      try {
        // === Stage 1: Generate Script (~10s) ===
        sendEvent("progress", {
          stage: "script",
          status: "generating",
          message: "正在生成分镜头脚本...",
        })

        let sellingPoints: string[] = []
        try {
          sellingPoints = proj.sellingPoints
            ? JSON.parse(proj.sellingPoints)
            : []
        } catch {
          sellingPoints = []
        }

        const productBrief: ProductBrief = {
          category: proj.productCategory || "",
          productName: proj.productName || "",
          sellingPoints,
          targetAudience: proj.targetAudience || "",
        }

        const scriptResult = await generateScript(productBrief, {
          adScene: proj.adScene,
          duration: proj.duration,
          aspectRatio: proj.aspectRatio,
          style: proj.style,
          characterDesc: proj.characterDesc || undefined,
          slogan: proj.slogan || undefined,
          promoText: proj.promoText || undefined,
        })

        sendEvent("progress", {
          stage: "script",
          status: "done",
          message: `脚本生成完成 — ${scriptResult.shots.length} 个镜头`,
          shotCount: scriptResult.shots.length,
        })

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

        // === Stage 2: Generate Shot Images (parallel, 2 concurrent) ===
        sendEvent("progress", {
          stage: "images",
          status: "generating",
          message: "正在生成分镜头图片...",
        })

        let completedImages = 0
        const concurrency = 2
        const shotQueue = [...script.shots]

        async function processNextImage(): Promise<void> {
          while (shotQueue.length > 0) {
            const shot = shotQueue.shift()!
            try {
              const img = await generateShotImage(
                shot.descriptionEn || shot.description,
                shot.shotType,
                proj.aspectRatio,
                shot.duration,
                charRef,
                productRefs
              )
              const imageData = `data:${img.mimeType};base64,${img.base64}`

              await db.shot.update({
                where: { id: shot.id },
                data: { imageData },
              })

              completedImages++
              sendEvent("shotImage", {
                shotId: shot.id,
                order: shot.order,
                imageData,
              })
              sendEvent("progress", {
                stage: "images",
                status: "generating",
                message: `已完成 ${completedImages}/${script.shots.length} 张分镜图`,
                current: completedImages,
                total: script.shots.length,
              })
            } catch (err) {
              console.error(`Shot ${shot.order} image failed:`, err)
              completedImages++
              sendEvent("shotImageError", {
                order: shot.order,
                error: "图片生成失败",
              })
            }
          }
        }

        // Run concurrent workers
        const workers = Array.from({ length: concurrency }, () =>
          processNextImage()
        )
        await Promise.all(workers)

        sendEvent("progress", {
          stage: "images",
          status: "done",
          message: "分镜图生成完成",
        })

        // === Done (script + images) ===
        // Video generation is now a separate step triggered by user
        await db.project.update({
          where: { id },
          data: { status: "COMPLETED" },
        })

        sendEvent("complete", {
          message: "脚本和分镜图已生成完成！可以预览并选择生成视频。",
        })
      } catch (err) {
        console.error("Generation error:", err)
        sendEvent("error", {
          message: err instanceof Error ? err.message : "生成失败",
        })

        await db.project
          .update({ where: { id }, data: { status: "FAILED" } })
          .catch(() => {})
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
