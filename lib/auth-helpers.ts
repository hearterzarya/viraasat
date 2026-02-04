import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { redirect } from "next/navigation"

export async function requireAuth() {
  try {
    const session = await getServerSession(authOptions)
    if (!session) {
      redirect("/admin/login")
    }
    return session
  } catch (error: any) {
    // Handle JWT decryption errors - invalid/expired sessions
    // These are expected when cookies are invalid, just redirect
    redirect("/admin/login")
  }
}

export async function requireAdmin() {
  try {
    const session = await requireAuth()
    if (!session || session.user.role !== "ADMIN") {
      redirect("/admin/login")
    }
    return session
  } catch (error: any) {
    // Handle any errors by redirecting to login
    redirect("/admin/login")
  }
}
