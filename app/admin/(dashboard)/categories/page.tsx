import { prisma } from "@/lib/prisma"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"
import { Plus } from "lucide-react"
import { CategoryActions } from "@/components/admin/category-actions"

export default async function AdminCategoriesPage() {
  const categories = await prisma.category.findMany({
    include: { _count: { select: { products: true } } },
    orderBy: { order: "asc" },
  })

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-heading font-bold text-charcoal">Categories</h1>
        <Link href="/admin/categories/new">
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Add Category
          </Button>
        </Link>
      </div>

      {categories.length === 0 ? (
        <Card className="border-primary/20">
          <CardContent className="py-12 text-center">
            <p className="text-charcoal/70 mb-4">No categories yet</p>
            <Link href="/admin/categories/new">
              <Button>Create First Category</Button>
            </Link>
          </CardContent>
        </Card>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category) => (
            <Card key={category.id} className="border-primary/20">
              {category.imageUrl && (
                <div className="relative h-48 w-full">
                  <img
                    src={category.imageUrl}
                    alt={category.name}
                    className="object-cover w-full h-full rounded-t-lg"
                  />
                </div>
              )}
              <CardHeader>
                <CardTitle>{category.name}</CardTitle>
                {category.description && (
                  <p className="text-sm text-charcoal/70">{category.description}</p>
                )}
              </CardHeader>
              <CardContent>
                <div className="flex justify-between items-center mb-4">
                  <span className="text-sm text-charcoal/70">
                    {category._count.products} products
                  </span>
                  {category.isActive ? (
                    <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded">
                      Active
                    </span>
                  ) : (
                    <span className="px-2 py-1 bg-red-100 text-red-800 text-xs rounded">
                      Inactive
                    </span>
                  )}
                </div>
                <CategoryActions categoryId={category.id} />
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
