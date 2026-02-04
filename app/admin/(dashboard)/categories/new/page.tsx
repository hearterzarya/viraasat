import { CategoryForm } from "@/components/admin/category-form"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function NewCategoryPage() {
  return (
    <div>
      <h1 className="text-3xl font-heading font-bold text-charcoal mb-8">New Category</h1>
      <Card className="border-primary/20 max-w-2xl">
        <CardHeader>
          <CardTitle>Category Details</CardTitle>
        </CardHeader>
        <CardContent>
          <CategoryForm />
        </CardContent>
      </Card>
    </div>
  )
}
