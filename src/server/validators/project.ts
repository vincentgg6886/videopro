import { z } from "zod/v4"

export const createProjectSchema = z.object({
  name: z.string().min(1, "项目名称不能为空"),
  adScene: z.string().default("elevator"),
  duration: z.number().default(15),
  aspectRatio: z.string().default("9:16"),
  style: z.string().default("premium"),
  productCategory: z.string().optional(),
  productName: z.string().optional(),
  sellingPoints: z.string().optional(),
  targetAudience: z.string().optional(),
  characterMode: z.string().optional(),
  characterId: z.string().optional(),
  characterDesc: z.string().optional(),
  logoUrl: z.string().optional(),
  brandColor: z.string().optional(),
  brandColor2: z.string().optional(),
  slogan: z.string().optional(),
  promoText: z.string().optional(),
})

export type CreateProjectInput = z.infer<typeof createProjectSchema>
