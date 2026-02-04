import { prisma } from "@/lib/prisma"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Star } from "lucide-react"

export async function SocialProof() {
  const testimonials = await prisma.testimonial.findMany({
    where: { isApproved: true, isFeatured: true },
    take: 3,
    orderBy: { createdAt: "desc" },
  })

  if (testimonials.length === 0) {
    return null
  }

  return (
    <section className="py-20 bg-cream">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-charcoal mb-4">
            What Our Customers Say
          </h2>
          <p className="text-xl text-charcoal/70 max-w-2xl mx-auto">
            Real experiences from our valued customers
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.id} className="bg-white border-primary/20">
              <CardHeader>
                <div className="flex items-center gap-1 mb-2">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-accent text-accent" />
                  ))}
                </div>
                <p className="text-charcoal/70 italic">"{testimonial.comment}"</p>
              </CardHeader>
              <CardContent>
                <p className="font-semibold text-charcoal">— {testimonial.customerName}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
