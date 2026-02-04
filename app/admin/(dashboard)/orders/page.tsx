import { prisma } from "@/lib/prisma"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { formatDate, formatPrice } from "@/lib/utils"
import { OrderActions } from "@/components/admin/order-actions"

export default async function AdminOrdersPage() {
  const orders = await prisma.orderRequest.findMany({
    orderBy: { createdAt: "desc" },
  })

  const statusCounts = {
    new: orders.filter((o) => o.status === "new").length,
    "in-progress": orders.filter((o) => o.status === "in-progress").length,
    completed: orders.filter((o) => o.status === "completed").length,
    cancelled: orders.filter((o) => o.status === "cancelled").length,
  }

  return (
    <div>
      <h1 className="text-3xl font-heading font-bold text-charcoal mb-8">Orders</h1>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <Card className="border-primary/20">
          <CardContent className="pt-6">
            <div className="text-2xl font-bold text-blue-600">{statusCounts.new}</div>
            <p className="text-sm text-charcoal/70">New</p>
          </CardContent>
        </Card>
        <Card className="border-primary/20">
          <CardContent className="pt-6">
            <div className="text-2xl font-bold text-yellow-600">{statusCounts["in-progress"]}</div>
            <p className="text-sm text-charcoal/70">In Progress</p>
          </CardContent>
        </Card>
        <Card className="border-primary/20">
          <CardContent className="pt-6">
            <div className="text-2xl font-bold text-green-600">{statusCounts.completed}</div>
            <p className="text-sm text-charcoal/70">Completed</p>
          </CardContent>
        </Card>
        <Card className="border-primary/20">
          <CardContent className="pt-6">
            <div className="text-2xl font-bold text-red-600">{statusCounts.cancelled}</div>
            <p className="text-sm text-charcoal/70">Cancelled</p>
          </CardContent>
        </Card>
      </div>

      {orders.length === 0 ? (
        <Card className="border-primary/20">
          <CardContent className="py-12 text-center">
            <p className="text-charcoal/70">No orders yet</p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <Card key={order.id} className="border-primary/20">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle>{order.customerName}</CardTitle>
                    <p className="text-sm text-charcoal/70 mt-1">
                      {order.phone} {order.email && `• ${order.email}`}
                    </p>
                  </div>
                  <span
                    className={`px-3 py-1 text-sm rounded ${
                      order.status === "new"
                        ? "bg-blue-100 text-blue-800"
                        : order.status === "in-progress"
                        ? "bg-yellow-100 text-yellow-800"
                        : order.status === "completed"
                        ? "bg-green-100 text-green-800"
                        : "bg-red-100 text-red-800"
                    }`}
                  >
                    {order.status}
                  </span>
                </div>
              </CardHeader>
              <CardContent>
                <div className="mb-4">
                  <p className="font-semibold mb-2">Order Items:</p>
                  <div className="bg-cream p-3 rounded">
                    {Array.isArray(order.items) ? (
                      <pre className="text-sm whitespace-pre-wrap">
                        {JSON.stringify(order.items, null, 2)}
                      </pre>
                    ) : (
                      <p className="text-sm">{String(order.items)}</p>
                    )}
                  </div>
                </div>
                {order.notes && (
                  <div className="mb-4">
                    <p className="font-semibold mb-1">Notes:</p>
                    <p className="text-sm text-charcoal/70">{order.notes}</p>
                  </div>
                )}
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-sm text-charcoal/70">
                      {formatDate(order.createdAt)}
                    </p>
                    <p className="text-lg font-bold text-primary mt-1">
                      {formatPrice(order.totalAmount)}
                    </p>
                  </div>
                  <OrderActions order={order} />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
