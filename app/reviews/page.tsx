import { prisma } from "@/lib/prisma"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Star } from "lucide-react"
import { ReviewForm } from "@/components/reviews/review-form"

export default async function ReviewsPage() {
  const testimonials = await prisma.testimonial.findMany({
    where: { isApproved: true },
    orderBy: { createdAt: "desc" },
  })

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-heading font-bold text-charcoal mb-4">
          Customer Reviews
        </h1>
        <p className="text-xl text-charcoal/70 max-w-2xl mx-auto">
          See what our customers have to say about us
        </p>
      </div>

      <div className="max-w-4xl mx-auto">
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {testimonials.length === 0 ? (
            <div className="col-span-2 text-center py-12">
              <p className="text-charcoal/70">No reviews yet. Be the first to review!</p>
            </div>
          ) : (
            testimonials.map((testimonial) => (
              <Card key={testimonial.id} className="border-primary/20">
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-1">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-5 w-5 fill-accent text-accent" />
                      ))}
                    </div>
                    {testimonial.isFeatured && (
                      <span className="px-2 py-1 bg-accent text-accent-foreground text-xs font-semibold rounded">
                        Featured
                      </span>
                    )}
                  </div>
                  <p className="text-charcoal/80 italic">"{testimonial.comment}"</p>
                </CardHeader>
                <CardContent>
                  <p className="font-semibold text-charcoal">— {testimonial.customerName}</p>
                </CardContent>
              </Card>
            ))
          )}
        </div>

        <Card className="border-primary/20">
          <CardHeader>
            <h2 className="text-2xl font-heading font-bold text-charcoal">
              Share Your Experience
            </h2>
          </CardHeader>
          <CardContent>
            <ReviewForm />
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
