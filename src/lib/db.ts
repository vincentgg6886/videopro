import { PrismaClient } from "@/generated/prisma/client"
import { PrismaLibSql } from "@prisma/adapter-libsql"

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined
}

function createClient() {
  const url = process.env.DATABASE_URL ?? "file:./prisma/dev.db"
  // Convert relative file path to absolute for libsql
  let dbUrl = url
  if (url.startsWith("file:./") || url === "file:./dev.db") {
    const filename = url.replace("file:", "").replace("./", "")
    dbUrl = `file:${process.cwd()}/${filename}`
  }
  const adapter = new PrismaLibSql({ url: dbUrl })
  return new PrismaClient({ adapter })
}

export const db = globalForPrisma.prisma ?? createClient()

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = db
