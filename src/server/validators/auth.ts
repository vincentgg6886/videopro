import { z } from "zod/v4"

export const loginSchema = z.object({
  email: z.email("请输入有效的邮箱地址"),
  password: z.string().min(6, "密码至少 6 个字符"),
})

export const registerSchema = z
  .object({
    name: z.string().min(1, "请输入姓名"),
    email: z.email("请输入有效的邮箱地址"),
    password: z.string().min(6, "密码至少 6 个字符"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "两次密码不一致",
    path: ["confirmPassword"],
  })

export type LoginInput = z.infer<typeof loginSchema>
export type RegisterInput = z.infer<typeof registerSchema>
