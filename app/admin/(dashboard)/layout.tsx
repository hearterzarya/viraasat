import { requireAdmin } from "@/lib/auth-helpers"
import { AdminNav } from "@/components/admin/admin-nav"

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  // requireAdmin will redirect if not authenticated
  const session = await requireAdmin()

  return (
    <div className="min-h-screen bg-cream">
      <AdminNav />
      <div className="container mx-auto px-4 py-8">{children}</div>
    </div>
  )
}
