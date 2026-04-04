import { NextRequest, NextResponse } from "next/server"
import { hash } from "bcryptjs"
import { db } from "@/lib/db"
import { registerSchema } from "@/server/validators/auth"

export async function POST(req: NextRequest) {
  let body: unknown
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: "无效的请求体" }, { status: 400 })
  }

  const parsed = registerSchema.safeParse(body)

  if (!parsed.success) {
    return NextResponse.json(
      { error: "验证失败", details: parsed.error.flatten() },
      { status: 400 }
    )
  }

  const { name, email, password } = parsed.data

  try {
    const existing = await db.user.findUnique({ where: { email } })
    if (existing) {
      return NextResponse.json({ error: "该邮箱已注册" }, { status: 409 })
    }

    const hashedPassword = await hash(password, 12)
    const user = await db.user.create({
      data: { name, email, password: hashedPassword },
    })

    return NextResponse.json(
      { data: { id: user.id, name: user.name, email: user.email } },
      { status: 201 }
    )
  } catch (err) {
    console.error("Register error:", err)
    return NextResponse.json({ error: "注册失败，请重试" }, { status: 500 })
  }
}
