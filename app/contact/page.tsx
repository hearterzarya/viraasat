import { ContactForm } from "@/components/contact/contact-form"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Phone, Mail, MapPin, Clock, MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { prisma } from "@/lib/prisma"

export default async function ContactPage() {
  const settings = await prisma.storeSettings.findFirst()

  const storeInfo = {
    phone: settings?.phone || "+91 98765 43210",
    whatsapp: settings?.whatsapp || settings?.phone || "+91 98765 43210",
    email: settings?.email || "info@viraasatjalebighar.com",
    address: settings?.address || "123 Heritage Street, Old City, India",
    timings: settings?.timings as { open?: string; close?: string } | null || { open: "09:00", close: "21:00" },
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-heading font-bold text-charcoal mb-4">
          Contact Us
        </h1>
        <p className="text-xl text-charcoal/70 max-w-2xl mx-auto">
          We'd love to hear from you. Get in touch with us!
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
        <Card className="border-primary/20">
          <CardHeader>
            <CardTitle>Send us a Message</CardTitle>
          </CardHeader>
          <CardContent>
            <ContactForm />
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card className="border-primary/20">
            <CardHeader>
              <CardTitle>Contact Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-start gap-3">
                <Phone className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-charcoal">Phone</p>
                  <a href={`tel:${storeInfo.phone}`} className="text-primary hover:underline">
                    {storeInfo.phone}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-charcoal">Email</p>
                  <a href={`mailto:${storeInfo.email}`} className="text-primary hover:underline">
                    {storeInfo.email}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-charcoal">Address</p>
                  <p className="text-charcoal/70">{storeInfo.address}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-charcoal">Opening Hours</p>
                  <p className="text-charcoal/70">
                    {storeInfo.timings.open} - {storeInfo.timings.close}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-primary/20">
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <a href={`tel:${storeInfo.phone}`} className="block">
                <Button className="w-full flex items-center justify-center gap-2">
                  <Phone className="h-4 w-4" />
                  Call Us Now
                </Button>
              </a>
              <a
                href={`https://wa.me/${storeInfo.whatsapp.replace(/\s+/g, "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="block"
              >
                <Button variant="outline" className="w-full flex items-center justify-center gap-2">
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp Us
                </Button>
              </a>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
