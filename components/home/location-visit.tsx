import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Phone, MessageCircle, MapPin, Clock } from "lucide-react"
import { prisma } from "@/lib/prisma"

export async function LocationVisit() {
  const settings = await prisma.storeSettings.findFirst()

  const storeInfo = {
    phone: settings?.phone || "+91 98765 43210",
    whatsapp: settings?.whatsapp || settings?.phone || "+91 98765 43210",
    address: settings?.address || "123 Heritage Street, Old City, India",
    mapLink: settings?.mapLink || "#",
    timings: settings?.timings as { open?: string; close?: string } | null || { open: "09:00", close: "21:00" },
  }

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-charcoal mb-4">
            Visit Us
          </h2>
          <p className="text-xl text-charcoal/70 max-w-2xl mx-auto">
            Come experience our authentic jalebis in person
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          {/* Map Placeholder */}
          <Card className="border-primary/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="h-5 w-5 text-primary" />
                Location
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="aspect-video bg-muted rounded-lg flex items-center justify-center mb-4">
                <p className="text-charcoal/60 text-center px-4">
                  Map Embed Placeholder
                  <br />
                  <span className="text-sm">Add Google Maps embed URL in admin settings</span>
                </p>
              </div>
              <p className="text-charcoal/70">{storeInfo.address}</p>
              {storeInfo.mapLink && storeInfo.mapLink !== "#" && (
                <a
                  href={storeInfo.mapLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline text-sm mt-2 inline-block"
                >
                  View on Map →
                </a>
              )}
            </CardContent>
          </Card>

          {/* Contact Info */}
          <Card className="border-primary/20">
            <CardHeader>
              <CardTitle>Store Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-start gap-3">
                <Clock className="h-5 w-5 text-primary mt-0.5" />
                <div>
                  <p className="font-semibold text-charcoal">Opening Hours</p>
                  <p className="text-charcoal/70">
                    {storeInfo.timings.open} - {storeInfo.timings.close}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="h-5 w-5 text-primary mt-0.5" />
                <div>
                  <p className="font-semibold text-charcoal">Phone</p>
                  <a href={`tel:${storeInfo.phone}`} className="text-primary hover:underline">
                    {storeInfo.phone}
                  </a>
                </div>
              </div>
              <div className="flex gap-4 pt-4">
                <a href={`tel:${storeInfo.phone}`}>
                  <Button className="flex items-center gap-2">
                    <Phone className="h-4 w-4" />
                    Call Us
                  </Button>
                </a>
                <a
                  href={`https://wa.me/${storeInfo.whatsapp.replace(/\s+/g, "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button variant="outline" className="flex items-center gap-2">
                    <MessageCircle className="h-4 w-4" />
                    WhatsApp
                  </Button>
                </a>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
