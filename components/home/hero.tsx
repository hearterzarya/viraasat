import { Button } from "@/components/ui/button"
import Link from "next/link"
import Image from "next/image"

export function Hero() {
  return (
    <section className="relative min-h-[600px] flex items-center justify-center bg-gradient-to-br from-primary/10 via-cream to-accent/10">
      <div className="container mx-auto px-4 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 animate-fade-in">
            <h1 className="text-5xl md:text-6xl font-heading font-bold text-charcoal leading-tight">
              Authentic Heritage
              <span className="block text-primary">Jalebi Experience</span>
            </h1>
            <p className="text-xl text-charcoal/80 max-w-lg">
              Experience the timeless taste of traditional jalebis, crafted with
              love and passed down through generations at Viraasat Jalebi Ghar.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/menu">
                <Button size="lg" className="text-lg px-8">
                  View Menu
                </Button>
              </Link>
              <Link href="/contact">
                <Button size="lg" variant="outline" className="text-lg px-8">
                  Order Now
                </Button>
              </Link>
            </div>
          </div>
          <div className="relative h-[500px] rounded-lg overflow-hidden shadow-2xl">
            <div className="absolute inset-0 bg-primary/20 flex items-center justify-center">
              <p className="text-charcoal/60 text-center px-8">
                Hero Image: Placeholder for beautiful jalebi display
                <br />
                <span className="text-sm">(Add hero.jpg to public/images/)</span>
              </p>
            </div>
            <Image
              src="/images/hero.jpg"
              alt="Fresh Jalebis"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  )
}
