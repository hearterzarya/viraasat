import { prisma } from "@/lib/prisma"
import { CategoryForm } from "@/components/admin/category-form"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { notFound } from "next/navigation"

export default async function EditCategoryPage({
  params,
}: {
  params: { id: string }
}) {
  const category = await prisma.category.findUnique({
    where: { id: params.id },
  })

  if (!category) {
    notFound()
  }

  return (
    <div>
      <h1 className="text-3xl font-heading font-bold text-charcoal mb-8">Edit Category</h1>
      <Card className="border-primary/20 max-w-2xl">
        <CardHeader>
          <CardTitle>Category Details</CardTitle>
        </CardHeader>
        <CardContent>
          <CategoryForm category={category} />
        </CardContent>
      </Card>
    </div>
  )
}
