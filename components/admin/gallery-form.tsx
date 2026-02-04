"use client"

import { useRouter } from "next/navigation"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { useToast } from "@/components/ui/use-toast"
import { GalleryImage } from "@prisma/client"

const gallerySchema = z.object({
  title: z.string().optional(),
  description: z.string().optional(),
  imageUrl: z.string().url("Valid URL is required"),
  order: z.number().default(0),
  isActive: z.boolean().default(true),
})

type GalleryFormData = z.infer<typeof gallerySchema>

export function GalleryForm({ image }: { image?: GalleryImage }) {
  const router = useRouter()
  const { toast } = useToast()

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    watch,
    setValue,
  } = useForm<GalleryFormData>({
    resolver: zodResolver(gallerySchema),
    defaultValues: image
      ? {
          title: image.title || "",
          description: image.description || "",
          imageUrl: image.imageUrl,
          order: image.order,
          isActive: image.isActive,
        }
      : {
          order: 0,
          isActive: true,
        },
  })

  const isActive = watch("isActive")

  const onSubmit = async (data: GalleryFormData) => {
    try {
      const url = image
        ? `/api/admin/gallery/${image.id}`
        : "/api/admin/gallery"
      const method = image ? "PUT" : "POST"

      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })

      if (!response.ok) {
        throw new Error("Failed to save image")
      }

      toast({
        title: "Success",
        description: image
          ? "Image updated successfully"
          : "Image added successfully",
      })
      router.push("/admin/gallery")
      router.refresh()
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to save image. Please try again.",
        variant: "destructive",
      })
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div>
        <Label htmlFor="imageUrl">Image URL *</Label>
        <Input id="imageUrl" {...register("imageUrl")} className="mt-1" />
        {errors.imageUrl && (
          <p className="text-sm text-destructive mt-1">
            {errors.imageUrl.message}
          </p>
        )}
      </div>

      <div>
        <Label htmlFor="title">Title</Label>
        <Input id="title" {...register("title")} className="mt-1" />
      </div>

      <div>
        <Label htmlFor="description">Description</Label>
        <Textarea
          id="description"
          {...register("description")}
          className="mt-1"
        />
      </div>

      <div>
        <Label htmlFor="order">Display Order</Label>
        <Input
          id="order"
          type="number"
          {...register("order", { valueAsNumber: true })}
          className="mt-1"
        />
      </div>

      <div className="flex items-center space-x-2">
        <input
          type="checkbox"
          id="isActive"
          checked={isActive}
          onChange={(e) => setValue("isActive", e.target.checked)}
          className="h-4 w-4 rounded border-gray-300"
        />
        <Label htmlFor="isActive" className="cursor-pointer">
          Active
        </Label>
      </div>

      <div className="flex gap-4">
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Saving..." : image ? "Update Image" : "Add Image"}
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={() => router.push("/admin/gallery")}
        >
          Cancel
        </Button>
      </div>
    </form>
  )
}
