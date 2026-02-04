import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

const timeline = [
  {
    year: "1950s",
    title: "The Beginning",
    description: "Our journey started in a small kitchen, where traditional recipes were perfected and passed down.",
  },
  {
    year: "1980s",
    title: "Expansion",
    description: "We opened our first storefront, bringing authentic jalebis to the community.",
  },
  {
    year: "2000s",
    title: "Recognition",
    description: "Our commitment to quality earned us recognition as a heritage sweet shop.",
  },
  {
    year: "Today",
    title: "Legacy Continues",
    description: "We continue to serve authentic jalebis, preserving traditions for future generations.",
  },
]

export function OurStory() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-charcoal mb-4">
            Our Story
          </h2>
          <p className="text-xl text-charcoal/70 max-w-2xl mx-auto">
            A legacy of authentic flavors, passed down through generations
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {timeline.map((item, index) => (
            <Card key={index} className="border-primary/20 hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardDescription className="text-primary font-semibold text-lg">
                  {item.year}
                </CardDescription>
                <CardTitle className="text-2xl">{item.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-charcoal/70">{item.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
