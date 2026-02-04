import { prisma } from "@/lib/prisma"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Star, Check, X } from "lucide-react"
import { TestimonialActions } from "@/components/admin/testimonial-actions"

export default async function AdminTestimonialsPage() {
  const testimonials = await prisma.testimonial.findMany({
    orderBy: { createdAt: "desc" },
  })

  return (
    <div>
      <h1 className="text-3xl font-heading font-bold text-charcoal mb-8">Testimonials</h1>

      {testimonials.length === 0 ? (
        <Card className="border-primary/20">
          <CardContent className="py-12 text-center">
            <p className="text-charcoal/70">No testimonials yet</p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.id} className="border-primary/20">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-semibold text-lg">{testimonial.customerName}</h3>
                    <div className="flex items-center gap-1 mt-1">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-accent text-accent" />
                      ))}
                    </div>
                  </div>
                  <div className="flex gap-2">
                    {testimonial.isApproved ? (
                      <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded flex items-center gap-1">
                        <Check className="h-3 w-3" />
                        Approved
                      </span>
                    ) : (
                      <span className="px-2 py-1 bg-yellow-100 text-yellow-800 text-xs rounded">
                        Pending
                      </span>
                    )}
                    {testimonial.isFeatured && (
                      <span className="px-2 py-1 bg-accent text-accent-foreground text-xs rounded">
                        Featured
                      </span>
                    )}
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-charcoal/80 mb-4 italic">"{testimonial.comment}"</p>
                <p className="text-sm text-charcoal/60 mb-4">
                  {new Date(testimonial.createdAt).toLocaleDateString()}
                </p>
                <TestimonialActions testimonial={testimonial} />
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
