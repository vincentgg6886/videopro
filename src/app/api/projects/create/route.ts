import { NextRequest, NextResponse } from "next/server"
import { auth } from "@/lib/auth"
import { db } from "@/lib/db"
import { generateScript, generateShotImage, generateShotVideo } from "@/server/services/ai-service"
import type { ProductBrief } from "@/server/services/ai-service"
import { z } from "zod/v4"

const createProjectBodySchema = z.object({
  productCategory: z.string().optional(),
  productName: z.string().optional(),
  sellingPoints: z.array(z.string()).optional().default([]),
  targetAudience: z.string().optional(),
  productImageBase64: z.string().optional(),
  productImageMimeType: z.string().optional(),
  adScene: z.string().default("elevator"),
  duration: z.number().min(5).max(120).default(15),
  aspectRatio: z.string().default("9:16"),
  style: z.string().default("premium"),
  characterMode: z.string().optional(),
  selectedCharId: z.string().optional(),
  characterDesc: z.string().max(500).optional(),
  characterRefBase64: z.string().optional(),
  characterRefMimeType: z.string().optional(),
  logoUploaded: z.boolean().optional().default(false),
  primaryColor: z.string().optional(),
  secondaryColor: z.string().optional(),
  slogan: z.string().max(200).optional(),
  promoText: z.string().max(500).optional(),
})

export async function POST(req: NextRequest) {
  const session = await auth()
  const userId = session?.user?.id
  if (!userId) {
    return NextResponse.json({ error: "未授权" }, { status: 401 })
  }

  let body: unknown
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: "无效的请求体" }, { status: 400 })
  }

  const parsed = createProjectBodySchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json(
      { error: "参数验证失败", details: z.prettifyError(parsed.error) },
      { status: 400 }
    )
  }

  const {
    productCategory,
    productName,
    sellingPoints,
    targetAudience,
    productImageBase64,
    productImageMimeType,
    adScene,
    duration,
    aspectRatio,
    style,
    characterMode,
    selectedCharId,
    characterDesc,
    characterRefBase64,
    characterRefMimeType,
    logoUploaded,
    primaryColor,
    secondaryColor,
    slogan,
    promoText,
  } = parsed.data

  // Generate script with AI first (before creating DB records)
  const productBrief: ProductBrief = {
    category: productCategory || "",
    productName: productName || "",
    sellingPoints: sellingPoints,
    targetAudience: targetAudience || "",
  }

  const characterLabel =
    characterMode === "custom"
      ? characterDesc
      : characterMode === "ai" && selectedCharId
        ? `AI推荐角色${selectedCharId}`
        : undefined

  let scriptResult
  try {
    scriptResult = await generateScript(productBrief, {
      adScene,
      duration,
      aspectRatio,
      style,
      characterDesc: characterLabel,
      slogan,
      promoText,
    })
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "AI 脚本生成失败"
    return NextResponse.json({ error: message }, { status: 502 })
  }

  // Build references for shot generation
  const charRef = characterRefBase64 && characterRefMimeType
    ? { base64: characterRefBase64, mimeType: characterRefMimeType }
    : undefined

  const productRef = productImageBase64 && productImageMimeType
    ? { base64: productImageBase64, mimeType: productImageMimeType }
    : undefined

  // Generate shot images (best effort — don't fail the whole request if one image fails)
  const shotImages: Record<number, string> = {}
  for (const shot of scriptResult.shots) {
    try {
      const img = await generateShotImage(shot.descriptionEn || shot.description, shot.shotType, aspectRatio, shot.duration, charRef, productRef)
      shotImages[shot.order] = `data:${img.mimeType};base64,${img.base64}`
    } catch (err) {
      console.error(`Shot ${shot.order} image generation failed:`, err)
      // Continue without image for this shot
    }
  }

  // Generate shot videos from images via Veo (best effort)
  const shotVideos: Record<number, string> = {}
  for (const shot of scriptResult.shots) {
    const imgDataUrl = shotImages[shot.order]
    if (!imgDataUrl) continue

    try {
      // Extract base64 and mimeType from data URL
      const match = imgDataUrl.match(/^data:([^;]+);base64,(.+)$/)
      if (!match) continue

      const [, mimeType, base64] = match
      const videoResult = await generateShotVideo(
        base64,
        mimeType,
        shot.descriptionEn || shot.description,
        shot.duration,
        aspectRatio
      )
      shotVideos[shot.order] = `data:video/mp4;base64,${videoResult.videoBase64}`
    } catch (err) {
      console.error(`Shot ${shot.order} video generation failed:`, err)
      // Continue without video for this shot
    }
  }

  // Create project + script + shots in a single transaction
  try {
    const result = await db.$transaction(async (tx) => {
      const project = await tx.project.create({
        data: {
          userId,
          name: productName || "未命名项目",
          status: "COMPLETED",
          adScene,
          duration,
          aspectRatio,
          style,
          productCategory,
          productName,
          sellingPoints: JSON.stringify(sellingPoints),
          targetAudience,
          characterMode,
          characterId: selectedCharId,
          characterDesc,
          logoUrl: logoUploaded ? "placeholder" : null,
          brandColor: primaryColor,
          brandColor2: secondaryColor,
          slogan,
          promoText,
        },
      })

      const script = await tx.creativeScript.create({
        data: {
          projectId: project.id,
          shots: {
            create: scriptResult.shots.map((shot) => ({
              order: shot.order,
              shotType: shot.shotType,
              description: shot.description,
              descriptionEn: shot.descriptionEn || null,
              voiceover: shot.voiceover,
              duration: shot.duration,
              transition: shot.transition,
              imageData: shotImages[shot.order] || null,
              clipData: shotVideos[shot.order] || null,
            })),
          },
        },
        include: { shots: true },
      })

      return { projectId: project.id, scriptId: script.id }
    })

    return NextResponse.json({ data: result }, { status: 201 })
  } catch {
    return NextResponse.json(
      { error: "项目创建失败，请重试" },
      { status: 500 }
    )
  }
}
