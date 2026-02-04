"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { useToast } from "@/components/ui/use-toast"
import { OrderRequest } from "@prisma/client"

export function OrderActions({ order }: { order: OrderRequest }) {
  const router = useRouter()
  const { toast } = useToast()
  const [isLoading, setIsLoading] = useState(false)

  const handleStatusUpdate = async (status: string) => {
    setIsLoading(true)
    try {
      const response = await fetch(`/api/admin/orders/${order.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      })

      if (!response.ok) {
        throw new Error("Failed to update order")
      }

      toast({
        title: "Success",
        description: "Order status updated successfully",
      })
      router.refresh()
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update order status.",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="flex gap-2">
      {order.status === "new" && (
        <Button
          size="sm"
          onClick={() => handleStatusUpdate("in-progress")}
          disabled={isLoading}
        >
          Start Processing
        </Button>
      )}
      {order.status === "in-progress" && (
        <Button
          size="sm"
          onClick={() => handleStatusUpdate("completed")}
          disabled={isLoading}
        >
          Mark Complete
        </Button>
      )}
      {order.status !== "cancelled" && order.status !== "completed" && (
        <Button
          size="sm"
          variant="destructive"
          onClick={() => handleStatusUpdate("cancelled")}
          disabled={isLoading}
        >
          Cancel
        </Button>
      )}
    </div>
  )
}
