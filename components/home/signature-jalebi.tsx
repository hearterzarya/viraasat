import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Check } from "lucide-react"

const features = [
  {
    title: "Traditional Recipe",
    description: "Made using time-honored methods passed down through generations",
  },
  {
    title: "Fresh Daily",
    description: "Prepared fresh every morning using the finest ingredients",
  },
  {
    title: "Authentic Taste",
    description: "The original flavor that has delighted families for decades",
  },
  {
    title: "Quality Ingredients",
    description: "Only the best quality flour, sugar, and ghee in every batch",
  },
]

export function SignatureJalebi() {
  return (
    <section className="py-20 bg-cream">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-charcoal mb-4">
            Our Signature Jalebi
          </h2>
          <p className="text-xl text-charcoal/70 max-w-2xl mx-auto">
            What makes our jalebis special
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="bg-white border-primary/20">
              <CardHeader>
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <Check className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-xl">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  {feature.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
