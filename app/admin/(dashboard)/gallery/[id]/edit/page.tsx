import { prisma } from "@/lib/prisma"
import { GalleryForm } from "@/components/admin/gallery-form"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { notFound } from "next/navigation"

export default async function EditGalleryPage({
  params,
}: {
  params: { id: string }
}) {
  const image = await prisma.galleryImage.findUnique({
    where: { id: params.id },
  })

  if (!image) {
    notFound()
  }

  return (
    <div>
      <h1 className="text-3xl font-heading font-bold text-charcoal mb-8">Edit Gallery Image</h1>
      <Card className="border-primary/20 max-w-2xl">
        <CardHeader>
          <CardTitle>Image Details</CardTitle>
        </CardHeader>
        <CardContent>
          <GalleryForm image={image} />
        </CardContent>
      </Card>
    </div>
  )
}
