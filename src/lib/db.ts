import { PrismaClient } from "@/generated/prisma/client"
import { PrismaLibSql } from "@prisma/adapter-libsql"

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined
}

function getDbUrl(): string {
  const envUrl = process.env.DATABASE_URL || ""

  if (envUrl.startsWith("file:./") || envUrl.startsWith("file:dev")) {
    const filename = envUrl.replace("file:", "").replace("./", "")
    return `file:${process.cwd()}/${filename}`
  }

  if (envUrl.startsWith("file:/") || envUrl.startsWith("libsql://")) {
    return envUrl
  }

  return `file:${process.cwd()}/prisma/dev.db`
}

function createPrismaClient() {
  const url = getDbUrl()
  const adapter = new PrismaLibSql({ url })
  return new PrismaClient({ adapter })
}

export const db = globalForPrisma.prisma ?? createPrismaClient()

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = db
