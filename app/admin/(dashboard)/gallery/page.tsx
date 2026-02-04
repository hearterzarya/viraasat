import { prisma } from "@/lib/prisma"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"
import { Plus } from "lucide-react"
import Image from "next/image"
import { GalleryActions } from "@/components/admin/gallery-actions"

export default async function AdminGalleryPage() {
  const images = await prisma.galleryImage.findMany({
    orderBy: { order: "asc" },
  })

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-heading font-bold text-charcoal">Gallery</h1>
        <Link href="/admin/gallery/new">
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Add Image
          </Button>
        </Link>
      </div>

      {images.length === 0 ? (
        <Card className="border-primary/20">
          <CardContent className="py-12 text-center">
            <p className="text-charcoal/70 mb-4">No gallery images yet</p>
            <Link href="/admin/gallery/new">
              <Button>Add First Image</Button>
            </Link>
          </CardContent>
        </Card>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((image) => (
            <Card key={image.id} className="border-primary/20">
              <div className="relative aspect-video w-full">
                <Image
                  src={image.imageUrl}
                  alt={image.title || "Gallery image"}
                  fill
                  className="object-cover rounded-t-lg"
                />
              </div>
              <CardHeader>
                <CardTitle>{image.title || "Untitled"}</CardTitle>
                {image.description && (
                  <p className="text-sm text-charcoal/70">{image.description}</p>
                )}
              </CardHeader>
              <CardContent>
                <div className="flex justify-between items-center mb-4">
                  {image.isActive ? (
                    <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded">
                      Active
                    </span>
                  ) : (
                    <span className="px-2 py-1 bg-red-100 text-red-800 text-xs rounded">
                      Inactive
                    </span>
                  )}
                </div>
                <GalleryActions imageId={image.id} />
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
