import { prisma } from "@/lib/prisma"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"
import { Plus, Edit, Trash2 } from "lucide-react"
import { formatPrice } from "@/lib/utils"
import { ProductActions } from "@/components/admin/product-actions"

export default async function AdminProductsPage() {
  const products = await prisma.product.findMany({
    include: { category: true },
    orderBy: { createdAt: "desc" },
  })

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-heading font-bold text-charcoal">Products</h1>
        <Link href="/admin/products/new">
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Add Product
          </Button>
        </Link>
      </div>

      {products.length === 0 ? (
        <Card className="border-primary/20">
          <CardContent className="py-12 text-center">
            <p className="text-charcoal/70 mb-4">No products yet</p>
            <Link href="/admin/products/new">
              <Button>Create First Product</Button>
            </Link>
          </CardContent>
        </Card>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <Card key={product.id} className="border-primary/20">
              {product.imageUrl && (
                <div className="relative h-48 w-full">
                  <img
                    src={product.imageUrl}
                    alt={product.name}
                    className="object-cover w-full h-full rounded-t-lg"
                  />
                </div>
              )}
              <CardHeader>
                <CardTitle>{product.name}</CardTitle>
                <p className="text-sm text-charcoal/70">{product.category.name}</p>
              </CardHeader>
              <CardContent>
                <div className="flex justify-between items-center mb-4">
                  <span className="text-2xl font-bold text-primary">
                    {formatPrice(product.price)}
                  </span>
                  <div className="flex gap-2">
                    {product.isAvailable ? (
                      <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded">
                        Available
                      </span>
                    ) : (
                      <span className="px-2 py-1 bg-red-100 text-red-800 text-xs rounded">
                        Unavailable
                      </span>
                    )}
                    {product.isFeatured && (
                      <span className="px-2 py-1 bg-accent text-accent-foreground text-xs rounded">
                        Featured
                      </span>
                    )}
                  </div>
                </div>
                <ProductActions productId={product.id} />
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
