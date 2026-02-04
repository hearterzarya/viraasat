import { prisma } from "@/lib/prisma"
import { SettingsForm } from "@/components/admin/settings-form"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default async function AdminSettingsPage() {
  let settings = await prisma.storeSettings.findFirst()

  if (!settings) {
    // Create default settings if none exist
    settings = await prisma.storeSettings.create({
      data: {
        storeName: "Viraasat Jalebi Ghar",
        timings: {
          open: "09:00",
          close: "21:00",
          days: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
        },
      },
    })
  }

  return (
    <div>
      <h1 className="text-3xl font-heading font-bold text-charcoal mb-8">Store Settings</h1>
      <Card className="border-primary/20 max-w-3xl">
        <CardHeader>
          <CardTitle>Store Information</CardTitle>
        </CardHeader>
        <CardContent>
          <SettingsForm settings={settings} />
        </CardContent>
      </Card>
    </div>
  )
}
