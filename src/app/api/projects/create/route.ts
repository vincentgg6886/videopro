import { NextRequest, NextResponse } from "next/server"
import { auth } from "@/lib/auth"
import { db } from "@/lib/db"
import { z } from "zod/v4"

const createProjectBodySchema = z.object({
  productCategory: z.string().optional(),
  productName: z.string().optional(),
  sellingPoints: z.array(z.string()).optional().default([]),
  targetAudience: z.string().optional(),
  productImages: z.array(z.object({
    base64: z.string(),
    mimeType: z.string(),
  })).optional().default([]),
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
    productImages,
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

  // Quick create — just save to DB with GENERATING status, return immediately
  try {
    const project = await db.project.create({
      data: {
        userId,
        name: productName || "未命名项目",
        status: "GENERATING",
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
        logoUrl: logoUploaded ? "uploaded" : null,
        brandColor: primaryColor,
        brandColor2: secondaryColor,
        slogan,
        promoText,
      },
    })

    return NextResponse.json({
      data: {
        projectId: project.id,
        // Pass references back so generate API can use them
        refs: {
          productImages: productImages.slice(0, 4),
          characterRef: characterRefBase64 && characterRefMimeType
            ? { base64: characterRefBase64, mimeType: characterRefMimeType }
            : null,
        },
      },
    }, { status: 201 })
  } catch {
    return NextResponse.json({ error: "项目创建失败" }, { status: 500 })
  }
}
