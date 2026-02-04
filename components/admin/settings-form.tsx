"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useToast } from "@/components/ui/use-toast"
import { StoreSettings } from "@prisma/client"

const settingsSchema = z.object({
  storeName: z.string().min(1, "Store name is required"),
  phone: z.string().optional(),
  whatsapp: z.string().optional(),
  email: z.string().email().optional().or(z.literal("")),
  address: z.string().optional(),
  mapLink: z.string().url().optional().or(z.literal("")),
  openTime: z.string().optional(),
  closeTime: z.string().optional(),
})

type SettingsFormData = z.infer<typeof settingsSchema>

export function SettingsForm({ settings }: { settings: StoreSettings }) {
  const router = useRouter()
  const { toast } = useToast()

  const timings = settings.timings as { open?: string; close?: string } | null

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SettingsFormData>({
    resolver: zodResolver(settingsSchema),
    defaultValues: {
      storeName: settings.storeName,
      phone: settings.phone || "",
      whatsapp: settings.whatsapp || "",
      email: settings.email || "",
      address: settings.address || "",
      mapLink: settings.mapLink || "",
      openTime: timings?.open || "09:00",
      closeTime: timings?.close || "21:00",
    },
  })

  const onSubmit = async (data: SettingsFormData) => {
    try {
      const response = await fetch(`/api/admin/settings/${settings.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          storeName: data.storeName,
          phone: data.phone,
          whatsapp: data.whatsapp,
          email: data.email,
          address: data.address,
          mapLink: data.mapLink,
          timings: {
            open: data.openTime,
            close: data.closeTime,
            days: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
          },
        }),
      })

      if (!response.ok) {
        throw new Error("Failed to save settings")
      }

      toast({
        title: "Success",
        description: "Settings updated successfully",
      })
      router.refresh()
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to save settings. Please try again.",
        variant: "destructive",
      })
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div>
        <Label htmlFor="storeName">Store Name *</Label>
        <Input id="storeName" {...register("storeName")} className="mt-1" />
        {errors.storeName && (
          <p className="text-sm text-destructive mt-1">
            {errors.storeName.message}
          </p>
        )}
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <Label htmlFor="phone">Phone</Label>
          <Input id="phone" {...register("phone")} className="mt-1" />
        </div>
        <div>
          <Label htmlFor="whatsapp">WhatsApp</Label>
          <Input id="whatsapp" {...register("whatsapp")} className="mt-1" />
        </div>
      </div>

      <div>
        <Label htmlFor="email">Email</Label>
        <Input id="email" type="email" {...register("email")} className="mt-1" />
        {errors.email && (
          <p className="text-sm text-destructive mt-1">{errors.email.message}</p>
        )}
      </div>

      <div>
        <Label htmlFor="address">Address</Label>
        <Input id="address" {...register("address")} className="mt-1" />
      </div>

      <div>
        <Label htmlFor="mapLink">Map Link (Google Maps URL)</Label>
        <Input id="mapLink" {...register("mapLink")} className="mt-1" />
        <p className="text-xs text-charcoal/60 mt-1">
          Paste your Google Maps embed URL or share link
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <Label htmlFor="openTime">Opening Time</Label>
          <Input id="openTime" type="time" {...register("openTime")} className="mt-1" />
        </div>
        <div>
          <Label htmlFor="closeTime">Closing Time</Label>
          <Input id="closeTime" type="time" {...register("closeTime")} className="mt-1" />
        </div>
      </div>

      <Button type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Saving..." : "Save Settings"}
      </Button>
    </form>
  )
}
