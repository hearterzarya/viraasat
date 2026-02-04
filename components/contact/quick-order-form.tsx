"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { useToast } from "@/components/ui/use-toast"

const orderSchema = z.object({
  customerName: z.string().min(2, "Name must be at least 2 characters"),
  phone: z.string().min(10, "Phone number is required"),
  email: z.string().email("Invalid email address").optional().or(z.literal("")),
  items: z.string().min(1, "Please describe what you'd like to order"),
  notes: z.string().optional(),
})

type OrderFormData = z.infer<typeof orderSchema>

export function QuickOrderForm() {
  const { toast } = useToast()
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<OrderFormData>({
    resolver: zodResolver(orderSchema),
  })

  const onSubmit = async (data: OrderFormData) => {
    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...data,
          items: [{ description: data.items }],
          totalAmount: 0, // Will be calculated by admin
        }),
      })

      if (!response.ok) {
        throw new Error("Failed to submit order")
      }

      toast({
        title: "Order request received!",
        description: "We'll contact you shortly to confirm your order.",
      })
      reset()
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to submit order. Please try again.",
        variant: "destructive",
      })
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div>
        <Label htmlFor="customerName">Your Name *</Label>
        <Input id="customerName" {...register("customerName")} className="mt-1" />
        {errors.customerName && (
          <p className="text-sm text-destructive mt-1">
            {errors.customerName.message}
          </p>
        )}
      </div>

      <div>
        <Label htmlFor="phone">Phone Number *</Label>
        <Input id="phone" type="tel" {...register("phone")} className="mt-1" />
        {errors.phone && (
          <p className="text-sm text-destructive mt-1">{errors.phone.message}</p>
        )}
      </div>

      <div>
        <Label htmlFor="email">Email (Optional)</Label>
        <Input id="email" type="email" {...register("email")} className="mt-1" />
      </div>

      <div>
        <Label htmlFor="items">What would you like to order? *</Label>
        <Textarea
          id="items"
          {...register("items")}
          className="mt-1 min-h-[100px]"
          placeholder="e.g., 2 dozen jalebis, 1 kg gulab jamun..."
        />
        {errors.items && (
          <p className="text-sm text-destructive mt-1">{errors.items.message}</p>
        )}
      </div>

      <div>
        <Label htmlFor="notes">Special Instructions (Optional)</Label>
        <Textarea
          id="notes"
          {...register("notes")}
          className="mt-1 min-h-[80px]"
          placeholder="Any special requests or delivery instructions..."
        />
      </div>

      <Button type="submit" disabled={isSubmitting} className="w-full">
        {isSubmitting ? "Submitting..." : "Submit Order Request"}
      </Button>
    </form>
  )
}
