import { redirect } from "next/navigation"
import { auth } from "@/lib/auth"
import { db } from "@/lib/db"
import { SidebarNav } from "@/components/ui/sidebar-nav"

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const session = await auth()

  if (!session?.user) {
    redirect("/login")
  }

  const projectCount = await db.project.count({
    where: { userId: session.user.id },
  })

  return (
    <div className="flex min-h-screen">
      <SidebarNav
        userName={session.user.name || "用户"}
        userEmail={session.user.email || ""}
        projectCount={projectCount}
      />
      <main className="flex-1 pl-60">
        <div className="mx-auto max-w-7xl px-8 py-8">{children}</div>
      </main>
    </div>
  )
}
