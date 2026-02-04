import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const steps = [
  {
    step: "01",
    title: "Prepare the Batter",
    description: "Mix fine flour with water and let it ferment overnight for the perfect texture",
  },
  {
    step: "02",
    title: "Shape & Fry",
    description: "Skillfully shape the batter into spirals and fry in pure ghee until golden",
  },
  {
    step: "03",
    title: "Sugar Syrup",
    description: "Dip the hot jalebis in fragrant sugar syrup infused with cardamom and saffron",
  },
  {
    step: "04",
    title: "Serve Fresh",
    description: "Served warm, crispy on the outside and juicy on the inside",
  },
]

export function Process() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-charcoal mb-4">
            Our Process
          </h2>
          <p className="text-xl text-charcoal/70 max-w-2xl mx-auto">
            The art of making perfect jalebis
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((item, index) => (
            <Card key={index} className="relative border-primary/20 hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="absolute -top-4 -left-4 h-12 w-12 rounded-full bg-primary text-white flex items-center justify-center font-bold text-lg">
                  {item.step}
                </div>
                <CardTitle className="text-xl mt-4">{item.title}</CardTitle>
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
