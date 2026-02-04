import { prisma } from "@/lib/prisma"
import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"

export default async function GalleryPage() {
  const images = await prisma.galleryImage.findMany({
    where: { isActive: true },
    orderBy: { order: "asc" },
  })

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-heading font-bold text-charcoal mb-4">
          Gallery
        </h1>
        <p className="text-xl text-charcoal/70 max-w-2xl mx-auto">
          A visual journey through our heritage and craftsmanship
        </p>
      </div>

      {images.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-charcoal/70">Gallery images coming soon!</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((image) => (
            <Card key={image.id} className="border-primary/20 overflow-hidden hover:shadow-lg transition-shadow">
              <div className="relative aspect-square">
                <Image
                  src={image.imageUrl}
                  alt={image.title || "Gallery image"}
                  fill
                  className="object-cover"
                />
              </div>
              {image.title && (
                <CardContent className="p-4">
                  <h3 className="font-semibold text-charcoal">{image.title}</h3>
                  {image.description && (
                    <p className="text-sm text-charcoal/70 mt-1">{image.description}</p>
                  )}
                </CardContent>
              )}
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
