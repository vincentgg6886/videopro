import { NextRequest, NextResponse } from "next/server"
import { hash } from "bcryptjs"
import { db } from "@/lib/db"
import { registerSchema } from "@/server/validators/auth"

export async function POST(req: NextRequest) {
  const body = await req.json()
  const parsed = registerSchema.safeParse(body)

  if (!parsed.success) {
    return NextResponse.json(
      { error: "验证失败", details: parsed.error.flatten() },
      { status: 400 }
    )
  }

  const { name, email, password } = parsed.data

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
}
