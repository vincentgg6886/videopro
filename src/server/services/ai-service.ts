import { GoogleGenAI } from "@google/genai"
import {
  PRODUCT_ANALYSIS_PROMPT,
  SCRIPT_GENERATION_PROMPT,
} from "@/server/knowhow/elevator-ad"

function getGenAI() {
  const apiKey = process.env.GOOGLE_API_KEY
  if (!apiKey) {
    throw new Error("GOOGLE_API_KEY 环境变量未设置")
  }
  return new GoogleGenAI({ apiKey })
}

export interface ProductBrief {
  category: string
  productName: string
  sellingPoints: string[]
  targetAudience: string
}

export interface ShotData {
  order: number
  shotType: string
  description: string
  descriptionEn: string
  voiceover: string
  duration: number
  transition: string
}

export interface ScriptResult {
  shots: ShotData[]
}

function cleanJsonResponse(text: string): string {
  let cleaned = text.trim()
  if (cleaned.startsWith("```json")) {
    cleaned = cleaned.slice(7)
  } else if (cleaned.startsWith("```")) {
    cleaned = cleaned.slice(3)
  }
  if (cleaned.endsWith("```")) {
    cleaned = cleaned.slice(0, -3)
  }
  return cleaned.trim()
}

export async function analyzeProduct(
  imageBase64: string,
  mimeType: string
): Promise<ProductBrief> {
  const genai = getGenAI()
  const response = await genai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: [
      {
        role: "user",
        parts: [
          { text: PRODUCT_ANALYSIS_PROMPT },
          {
            inlineData: {
              mimeType,
              data: imageBase64,
            },
          },
        ],
      },
    ],
  })

  const text = response.text
  if (!text) {
    throw new Error("Gemini returned empty response for product analysis")
  }

  let parsed: unknown
  try {
    parsed = JSON.parse(cleanJsonResponse(text))
  } catch {
    throw new Error(
      `Failed to parse Gemini product analysis response as JSON: ${text.slice(0, 200)}`
    )
  }

  if (
    !parsed ||
    typeof parsed !== "object" ||
    !("category" in parsed) ||
    !("productName" in parsed) ||
    !("sellingPoints" in parsed) ||
    !Array.isArray((parsed as ProductBrief).sellingPoints)
  ) {
    throw new Error(
      "Gemini returned invalid product analysis structure"
    )
  }

  return parsed as ProductBrief
}

export async function generateScript(
  productBrief: ProductBrief,
  adParams: {
    adScene: string
    duration: number
    aspectRatio: string
    style: string
    characterDesc?: string
    slogan?: string
    promoText?: string
  }
): Promise<ScriptResult> {
  const userPrompt = `## 产品信息
- 产品类别：${productBrief.category}
- 产品名称：${productBrief.productName}
- 核心卖点：${productBrief.sellingPoints.join("、")}
- 目标受众：${productBrief.targetAudience}

## 广告参数
- 广告场景：${adParams.adScene === "elevator" ? "电梯广告" : adParams.adScene}
- 视频时长：${adParams.duration}秒
- 画面比例：${adParams.aspectRatio}
- 风格调性：${adParams.style}
${adParams.characterDesc ? `- 人物描述：${adParams.characterDesc}` : ""}
${adParams.slogan ? `- 品牌标语：${adParams.slogan}` : ""}
${adParams.promoText ? `- 促销信息：${adParams.promoText}` : ""}

请生成分镜头脚本。`

  const genai = getGenAI()
  const response = await genai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: [
      {
        role: "user",
        parts: [
          { text: SCRIPT_GENERATION_PROMPT },
          { text: userPrompt },
        ],
      },
    ],
  })

  const text = response.text
  if (!text) {
    throw new Error("Gemini returned empty response for script generation")
  }

  let parsed: unknown
  try {
    parsed = JSON.parse(cleanJsonResponse(text))
  } catch {
    throw new Error(
      `Failed to parse Gemini script response as JSON: ${text.slice(0, 200)}`
    )
  }

  if (
    !parsed ||
    typeof parsed !== "object" ||
    !("shots" in parsed) ||
    !Array.isArray((parsed as ScriptResult).shots) ||
    (parsed as ScriptResult).shots.length === 0
  ) {
    throw new Error("Gemini returned invalid script structure")
  }

  return parsed as ScriptResult
}

export interface ExtractedColors {
  primaryColor: string
  secondaryColor: string
}

export async function extractBrandColors(
  imageBase64: string,
  mimeType: string,
  productInfo?: string
): Promise<ExtractedColors> {
  const prompt = `Analyze this image (a brand logo or product photo) and extract the 2 most prominent brand colors.
${productInfo ? `Product context: ${productInfo}` : ""}

Return ONLY a JSON object with exactly this format (no markdown, no extra text):
{"primaryColor": "#XXXXXX", "secondaryColor": "#XXXXXX"}

Rules:
- Colors must be valid 6-digit hex codes
- primaryColor = the dominant brand color
- secondaryColor = a complementary accent color
- If the image is mostly white/transparent, infer brand colors from any colored elements (text, icons, accents)
- Choose colors that would work well in a video advertisement (vibrant enough to be visible)`

  const genai = getGenAI()
  const response = await genai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: [
      {
        role: "user",
        parts: [
          { text: prompt },
          { inlineData: { mimeType, data: imageBase64 } },
        ],
      },
    ],
  })

  const text = response.text
  if (!text) throw new Error("Gemini returned empty response for color extraction")

  const parsed = JSON.parse(cleanJsonResponse(text)) as ExtractedColors

  if (!parsed.primaryColor?.match(/^#[0-9A-Fa-f]{6}$/) || !parsed.secondaryColor?.match(/^#[0-9A-Fa-f]{6}$/)) {
    throw new Error("Invalid color format returned")
  }

  return parsed
}

export async function generateShotImage(
  shotDescription: string,
  shotType: string,
  aspectRatio: string = "9:16",
  duration: number = 3,
  characterRef?: { base64: string; mimeType: string },
  productRefs?: Array<{ base64: string; mimeType: string }>
): Promise<{ base64: string; mimeType: string }> {
  // Determine grid size based on shot duration
  // 2-3s → 4 frames (2x2), 4-5s → 9 frames (3x3), 6s+ → 16 frames (4x4)
  let gridCols: number
  let gridRows: number
  if (duration <= 3) {
    gridCols = 2
    gridRows = 2
  } else if (duration <= 5) {
    gridCols = 3
    gridRows = 3
  } else {
    gridCols = 4
    gridRows = 4
  }
  const totalFrames = gridCols * gridRows

  const charRefNote = characterRef
    ? `IMPORTANT: The person in the first reference image MUST appear in every frame. Use the EXACT same face, hair, and body type. This is the main character of the commercial.`
    : ""

  const productRefNote = productRefs && productRefs.length > 0
    ? `IMPORTANT: The product shown in the reference image(s) MUST appear accurately in relevant frames. Match the exact product packaging, colors, shape, and branding. These are the actual product photos being advertised.`
    : ""

  const prompt = `You are a professional cinematographer and storyboard artist. Generate a single 16:9 storyboard grid image for a premium TV commercial.

Scene: ${shotDescription}
Shot type: ${shotType}
Duration: ${duration} seconds
${charRefNote}
${productRefNote}

Grid layout:
- ${gridCols}x${gridRows} grid (${totalFrames} frames), left-to-right top-to-bottom sequence
- NO gaps, borders, or margins between frames — seamless connection
- Each frame same size and proportion

Photography style (CRITICAL — avoid AI-generated look):
- Shot on Sony A7IV with 85mm f/1.4 portrait lens, shallow depth of field with natural bokeh
- Natural skin texture with pores, fine lines, and subtle imperfections — NOT smooth/airbrushed
- Soft diffused natural lighting, NOT harsh studio flash. Think golden hour or window light
- Muted, film-like color grading (slight desaturation), NOT oversaturated candy colors
- Subtle film grain and organic texture, NOT plastic-smooth digital render
- Real-world environments with lived-in details, NOT sterile CGI backgrounds
- Natural human expressions and body language, NOT posed/stiff/artificial
- Clothing with visible fabric texture, natural wrinkles, NOT perfectly pressed
- Color palette: warm earth tones, soft neutrals — NOT neon or hyper-vivid

Do NOT include any text, numbers, labels, or watermarks on the image.`

  const parts: Array<{ text: string } | { inlineData: { mimeType: string; data: string } }> = [
    { text: prompt },
  ]
  if (characterRef) {
    parts.push({
      inlineData: {
        mimeType: characterRef.mimeType,
        data: characterRef.base64,
      },
    })
  }
  if (productRefs) {
    for (const ref of productRefs) {
      parts.push({
        inlineData: {
          mimeType: ref.mimeType,
          data: ref.base64,
        },
      })
    }
  }

  const genai = getGenAI()
  const response = await genai.models.generateContent({
    model: "gemini-3.1-flash-image-preview",
    contents: [{ role: "user", parts }],
    config: {
      responseModalities: ["TEXT", "IMAGE"],
      imageConfig: {
        aspectRatio: "16:9",
      },
    },
  })

  const candidates = response.candidates
  if (!candidates || candidates.length === 0) {
    throw new Error("No image generated for shot")
  }

  const resParts = candidates[0].content?.parts
  if (!resParts) throw new Error("No parts in shot image response")

  for (const resPart of resParts) {
    if (resPart.inlineData?.data) {
      return {
        base64: resPart.inlineData.data,
        mimeType: resPart.inlineData.mimeType || "image/png",
      }
    }
  }

  throw new Error("No image data in shot generation response")
}

export async function generateShotVideo(
  imageBase64: string,
  imageMimeType: string,
  description: string,
  durationSeconds: number,
  aspectRatio: string = "9:16"
): Promise<{ videoBase64: string }> {
  const genai = getGenAI()

  // Always use 8 seconds for maximum video quality and continuity.
  // Veo only accepts even integers (4, 6, 8). Using 8 gives the most
  // coherent video per shot, reducing the number of cuts needed.
  const veoDuration = 8

  const safeDescription = description + ". Cinematic commercial footage, shot on RED camera, natural lighting, shallow depth of field, film grain, muted color grading. This is a fictional advertising character."

  // Try image-to-video first, fall back to text-to-video if content filtered
  async function attemptVideoGeneration(useImage: boolean) {
    const params: Record<string, unknown> = {
      model: "veo-3.0-generate-001",
      prompt: safeDescription,
      config: {
        aspectRatio: aspectRatio === "16:9" ? "16:9" : "9:16",
        durationSeconds: veoDuration,
      },
    }

    if (useImage) {
      params.image = {
        imageBytes: imageBase64,
        mimeType: imageMimeType,
      }
    }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let operation = await genai.models.generateVideos(params as any)

    const maxWait = 300000
    const pollInterval = 10000
    let waited = 0

    while (!operation.done && waited < maxWait) {
      await new Promise((resolve) => setTimeout(resolve, pollInterval))
      waited += pollInterval
      operation = await genai.operations.getVideosOperation({ operation })
    }

    if (!operation.done) {
      throw new Error("视频生成超时（5分钟）")
    }

    const videos = operation.response?.generatedVideos
    if (!videos || videos.length === 0) {
      const response = JSON.stringify(operation.response) || ""
      if (response.includes("raiMediaFiltered") || response.includes("celebrity")) {
        throw new Error("CONTENT_FILTERED")
      }
      throw new Error("Veo 未返回视频数据")
    }

    return videos
  }

  let videos
  try {
    // First try: image-to-video
    videos = await attemptVideoGeneration(true)
  } catch (err) {
    if (err instanceof Error && err.message === "CONTENT_FILTERED") {
      console.log("Image-to-video filtered, falling back to text-to-video...")
      // Second try: text-to-video (no image reference, avoids celebrity detection)
      videos = await attemptVideoGeneration(false)
    } else {
      throw err
    }
  }

  // Get video file
  const videoFile = videos[0].video
  if (!videoFile?.uri) {
    throw new Error("视频文件无 URI")
  }

  const apiKey = process.env.GOOGLE_API_KEY!
  const videoResponse = await fetch(videoFile.uri, {
    headers: { "x-goog-api-key": apiKey },
  })
  if (!videoResponse.ok) {
    throw new Error(`视频下载失败: ${videoResponse.status}`)
  }
  const videoBuffer = await videoResponse.arrayBuffer()
  const videoBase64 = Buffer.from(videoBuffer).toString("base64")

  return { videoBase64 }
}

export interface GeneratedImage {
  base64: string
  mimeType: string
}

export async function generateCharacterImage(
  characterDescription: string,
  viewType: string,
  referenceImage?: { base64: string; mimeType: string }
): Promise<GeneratedImage> {
  const viewPrompts: Record<string, string> = {
    "正面": "front view portrait, looking directly at camera, head and shoulders",
    "3/4 侧面": "three-quarter view portrait, slightly turned to the side, same person as the reference photo",
    "全身正面": "full body front view, standing pose, head to toe, same person as the reference photo",
    "全身侧面": "full body side profile view, standing pose, head to toe, same person as the reference photo",
  }

  const viewDesc = viewPrompts[viewType] || "portrait photo"

  const naturalStyle = `
Photography style (avoid AI-generated look):
- Shot on Canon EOS R5 with 85mm f/1.4 lens, natural shallow depth of field
- Natural skin: visible pores, subtle texture, light freckles — NOT airbrushed or plastic-smooth
- Soft diffused window light or golden hour, NOT harsh flash or flat studio lighting
- Muted film-like colors with slight warmth, NOT oversaturated or candy-colored
- Subtle film grain, NOT digitally smooth
- Natural relaxed expression, NOT overly posed or artificially perfect
- Real fabric texture on clothing with natural drape
- Clean simple background (soft gradient or blurred interior), NOT pure white CGI void`

  const prompt = referenceImage
    ? `Generate a new photo of the SAME person shown in the reference image.
View: ${viewDesc}
Keep the exact same face, hair, and clothing. Only change the camera angle/pose.
${naturalStyle}
Important: Generate ONLY the image, no text overlay.`
    : `Generate a portrait photo of a real person for a commercial advertisement.
Character: ${characterDescription}
View: ${viewDesc}
${naturalStyle}
Important: Generate ONLY the image, no text overlay.`

  const parts: Array<{ text: string } | { inlineData: { mimeType: string; data: string } }> = [
    { text: prompt },
  ]

  if (referenceImage) {
    parts.push({
      inlineData: {
        mimeType: referenceImage.mimeType,
        data: referenceImage.base64,
      },
    })
  }

  const genai = getGenAI()
  const response = await genai.models.generateContent({
    model: "gemini-3.1-flash-image-preview",
    contents: [{ role: "user", parts }],
    config: {
      responseModalities: ["TEXT", "IMAGE"],
    },
  })

  const candidates = response.candidates
  if (!candidates || candidates.length === 0) {
    throw new Error("Gemini returned no candidates for image generation")
  }

  const resParts = candidates[0].content?.parts
  if (!resParts) {
    throw new Error("Gemini returned no parts in response")
  }

  for (const part of resParts) {
    if (part.inlineData?.data) {
      return {
        base64: part.inlineData.data,
        mimeType: part.inlineData.mimeType || "image/png",
      }
    }
  }

  throw new Error("Gemini returned no image data in response")
}
