import { prisma } from "@/lib/prisma"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { formatPrice } from "@/lib/utils"
import Image from "next/image"

export default async function MenuPage() {
  const categories = await prisma.category.findMany({
    where: { isActive: true },
    include: {
      products: {
        where: { isAvailable: true },
        orderBy: { order: "asc" },
      },
    },
    orderBy: { order: "asc" },
  })

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-heading font-bold text-charcoal mb-4">
          Our Menu
        </h1>
        <p className="text-xl text-charcoal/70 max-w-2xl mx-auto">
          Discover our authentic selection of traditional sweets
        </p>
      </div>

      {categories.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-charcoal/70">No menu items available yet. Check back soon!</p>
        </div>
      ) : (
        <div className="space-y-16">
          {categories.map((category) => (
            <section key={category.id}>
              <div className="mb-6">
                <h2 className="text-3xl font-heading font-bold text-charcoal mb-2">
                  {category.name}
                </h2>
                {category.description && (
                  <p className="text-charcoal/70">{category.description}</p>
                )}
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {category.products.map((product) => (
                  <Card key={product.id} className="border-primary/20 hover:shadow-lg transition-shadow">
                    {product.imageUrl && (
                      <div className="relative h-48 w-full">
                        <Image
                          src={product.imageUrl}
                          alt={product.name}
                          fill
                          className="object-cover rounded-t-lg"
                        />
                      </div>
                    )}
                    <CardHeader>
                      <CardTitle className="text-xl">{product.name}</CardTitle>
                      {product.description && (
                        <CardDescription className="text-base">
                          {product.description}
                        </CardDescription>
                      )}
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center justify-between">
                        <span className="text-2xl font-bold text-primary">
                          {formatPrice(product.price)}
                        </span>
                        {product.isFeatured && (
                          <span className="px-2 py-1 bg-accent text-accent-foreground text-xs font-semibold rounded">
                            Featured
                          </span>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  )
}
