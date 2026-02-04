"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Check, X, Star, Trash2 } from "lucide-react"
import { useToast } from "@/components/ui/use-toast"
import { Testimonial } from "@prisma/client"

export function TestimonialActions({ testimonial }: { testimonial: Testimonial }) {
  const router = useRouter()
  const { toast } = useToast()
  const [isLoading, setIsLoading] = useState(false)

  const handleUpdate = async (updates: Partial<Testimonial>) => {
    setIsLoading(true)
    try {
      const response = await fetch(`/api/admin/testimonials/${testimonial.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updates),
      })

      if (!response.ok) {
        throw new Error("Failed to update testimonial")
      }

      toast({
        title: "Success",
        description: "Testimonial updated successfully",
      })
      router.refresh()
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update testimonial.",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleDelete = async () => {
    if (!confirm("Are you sure you want to delete this testimonial?")) {
      return
    }

    setIsLoading(true)
    try {
      const response = await fetch(`/api/admin/testimonials/${testimonial.id}`, {
        method: "DELETE",
      })

      if (!response.ok) {
        throw new Error("Failed to delete testimonial")
      }

      toast({
        title: "Testimonial deleted",
        description: "The testimonial has been removed.",
      })
      router.refresh()
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to delete testimonial.",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="flex gap-2 flex-wrap">
      {!testimonial.isApproved ? (
        <Button
          size="sm"
          onClick={() => handleUpdate({ isApproved: true })}
          disabled={isLoading}
        >
          <Check className="h-4 w-4 mr-2" />
          Approve
        </Button>
      ) : (
        <Button
          size="sm"
          variant="outline"
          onClick={() => handleUpdate({ isApproved: false })}
          disabled={isLoading}
        >
          <X className="h-4 w-4 mr-2" />
          Unapprove
        </Button>
      )}
      <Button
        size="sm"
        variant={testimonial.isFeatured ? "default" : "outline"}
        onClick={() => handleUpdate({ isFeatured: !testimonial.isFeatured })}
        disabled={isLoading}
      >
        <Star className="h-4 w-4 mr-2" />
        {testimonial.isFeatured ? "Unfeature" : "Feature"}
      </Button>
      <Button
        size="sm"
        variant="destructive"
        onClick={handleDelete}
        disabled={isLoading}
      >
        <Trash2 className="h-4 w-4 mr-2" />
        Delete
      </Button>
    </div>
  )
}
