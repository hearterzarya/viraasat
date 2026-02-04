import Link from "next/link"
import { Phone, Mail, MapPin, Clock } from "lucide-react"

export async function Footer() {
  // In a real app, fetch from StoreSettings
  const storeInfo = {
    phone: "+91 98765 43210",
    whatsapp: "+91 98765 43210",
    email: "info@viraasatjalebighar.com",
    address: "123 Heritage Street, Old City, India",
    timings: "9:00 AM - 9:00 PM",
  }

  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* About */}
          <div>
            <h3 className="text-xl font-heading font-bold mb-4">
              Viraasat Jalebi Ghar
            </h3>
            <p className="text-sm opacity-90">
              Preserving the authentic taste of traditional jalebis and sweets
              for generations.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/menu" className="hover:text-primary transition-colors">
                  Menu
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-primary transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-primary transition-colors">
                  Gallery
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-primary transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <Phone className="h-4 w-4 mt-0.5 flex-shrink-0" />
                <a href={`tel:${storeInfo.phone}`} className="hover:text-primary transition-colors">
                  {storeInfo.phone}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="h-4 w-4 mt-0.5 flex-shrink-0" />
                <a href={`mailto:${storeInfo.email}`} className="hover:text-primary transition-colors">
                  {storeInfo.email}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0" />
                <span>{storeInfo.address}</span>
              </li>
              <li className="flex items-start gap-2">
                <Clock className="h-4 w-4 mt-0.5 flex-shrink-0" />
                <span>{storeInfo.timings}</span>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-semibold mb-4">Follow Us</h4>
            <p className="text-sm opacity-90 mb-4">
              Stay connected for latest updates and special offers.
            </p>
            <a
              href={`https://wa.me/${storeInfo.whatsapp.replace(/\s+/g, "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors"
            >
              WhatsApp Us
            </a>
          </div>
        </div>

        <div className="border-t border-secondary-foreground/20 mt-8 pt-8 text-center text-sm opacity-75">
          <p>&copy; {new Date().getFullYear()} Viraasat Jalebi Ghar. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
