import { prisma } from "@/lib/prisma"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Package, ShoppingCart, MessageSquare, Users } from "lucide-react"

export default async function AdminDashboard() {
  let productCount = 0
  let orderCount = 0
  let testimonialCount = 0
  let leadCount = 0
  let recentOrders: any[] = []
  let pendingTestimonials: any[] = []

  try {
    const results = await Promise.all([
      prisma.product.count().catch(() => 0),
      prisma.orderRequest.count().catch(() => 0),
      prisma.testimonial.count({ where: { isApproved: true } }).catch(() => 0),
      prisma.lead.count({ where: { status: "new" } }).catch(() => 0),
      prisma.orderRequest.findMany({
        take: 5,
        orderBy: { createdAt: "desc" },
      }).catch(() => []),
      prisma.testimonial.findMany({
        where: { isApproved: false },
        take: 5,
        orderBy: { createdAt: "desc" },
      }).catch(() => []),
    ])
    
    productCount = results[0]
    orderCount = results[1]
    testimonialCount = results[2]
    leadCount = results[3]
    recentOrders = results[4] as any[]
    pendingTestimonials = results[5] as any[]
  } catch (error) {
    console.error("Database error:", error)
  }

  const hasDbError = productCount === 0 && orderCount === 0 && testimonialCount === 0 && leadCount === 0

  return (
    <div>
      <h1 className="text-3xl font-heading font-bold text-charcoal mb-8">Dashboard</h1>
      
      {hasDbError && (
        <Card className="border-yellow-200 bg-yellow-50 mb-6">
          <CardContent className="pt-6">
            <p className="text-yellow-800">
              ⚠️ Unable to connect to database. Please check your DATABASE_URL in .env file.
              If using Neon, your database might be paused - try accessing it in the Neon dashboard first.
            </p>
          </CardContent>
        </Card>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card className="border-primary/20">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Products</CardTitle>
            <Package className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{productCount}</div>
          </CardContent>
        </Card>

        <Card className="border-primary/20">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Orders</CardTitle>
            <ShoppingCart className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{orderCount}</div>
          </CardContent>
        </Card>

        <Card className="border-primary/20">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Testimonials</CardTitle>
            <MessageSquare className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{testimonialCount}</div>
          </CardContent>
        </Card>

        <Card className="border-primary/20">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">New Leads</CardTitle>
            <Users className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{leadCount}</div>
          </CardContent>
        </Card>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <Card className="border-primary/20">
          <CardHeader>
            <CardTitle>Recent Orders</CardTitle>
          </CardHeader>
          <CardContent>
            {recentOrders.length === 0 ? (
              <p className="text-charcoal/70">No orders yet</p>
            ) : (
              <div className="space-y-3">
                {recentOrders.map((order) => (
                  <div key={order.id} className="border-b pb-3 last:border-0">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="font-semibold">{order.customerName}</p>
                        <p className="text-sm text-charcoal/70">{order.phone}</p>
                      </div>
                      <span className={`px-2 py-1 text-xs rounded ${
                        order.status === "new" ? "bg-blue-100 text-blue-800" :
                        order.status === "in-progress" ? "bg-yellow-100 text-yellow-800" :
                        order.status === "completed" ? "bg-green-100 text-green-800" :
                        "bg-gray-100 text-gray-800"
                      }`}>
                        {order.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="border-primary/20">
          <CardHeader>
            <CardTitle>Pending Testimonials</CardTitle>
          </CardHeader>
          <CardContent>
            {pendingTestimonials.length === 0 ? (
              <p className="text-charcoal/70">No pending testimonials</p>
            ) : (
              <div className="space-y-3">
                {pendingTestimonials.map((testimonial) => (
                  <div key={testimonial.id} className="border-b pb-3 last:border-0">
                    <p className="font-semibold">{testimonial.customerName}</p>
                    <p className="text-sm text-charcoal/70 line-clamp-2">
                      {testimonial.comment}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
