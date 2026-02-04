import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-charcoal mb-4">
            About Viraasat Jalebi Ghar
          </h1>
          <p className="text-xl text-charcoal/70">
            A legacy of authentic flavors
          </p>
        </div>

        <div className="space-y-8">
          <Card className="border-primary/20">
            <CardHeader>
              <CardTitle className="text-3xl">Our Heritage</CardTitle>
            </CardHeader>
            <CardContent className="prose prose-lg max-w-none">
              <p className="text-charcoal/80 leading-relaxed">
                Viraasat Jalebi Ghar has been serving authentic traditional jalebis for over
                seven decades. Our story began in a small kitchen where our ancestors perfected
                the art of making jalebis using time-honored recipes passed down through generations.
              </p>
              <p className="text-charcoal/80 leading-relaxed mt-4">
                What started as a family tradition has grown into a beloved institution, known
                for preserving the authentic taste and quality that has delighted families for
                generations. Every jalebi we make carries the essence of our heritage and the
                commitment to excellence that defines us.
              </p>
            </CardContent>
          </Card>

          <Card className="border-primary/20">
            <CardHeader>
              <CardTitle className="text-3xl">Our Values</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-4 text-charcoal/80">
                <li className="flex items-start gap-3">
                  <span className="text-primary font-bold text-xl">•</span>
                  <span className="flex-1">
                    <strong>Authenticity:</strong> We never compromise on traditional recipes and methods.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary font-bold text-xl">•</span>
                  <span className="flex-1">
                    <strong>Quality:</strong> Only the finest ingredients make it to our kitchen.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary font-bold text-xl">•</span>
                  <span className="flex-1">
                    <strong>Heritage:</strong> Preserving the legacy of traditional sweet-making.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary font-bold text-xl">•</span>
                  <span className="flex-1">
                    <strong>Community:</strong> Serving our community with love and dedication.
                  </span>
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card className="border-primary/20">
            <CardHeader>
              <CardTitle className="text-3xl">The Art of Jalebi Making</CardTitle>
            </CardHeader>
            <CardContent className="prose prose-lg max-w-none">
              <p className="text-charcoal/80 leading-relaxed">
                Making the perfect jalebi is an art that requires skill, patience, and passion.
                Our master craftsmen wake up before dawn to prepare the batter, which is left to
                ferment overnight. The batter is then skillfully shaped into perfect spirals and
                fried in pure ghee until golden and crispy.
              </p>
              <p className="text-charcoal/80 leading-relaxed mt-4">
                The final step involves dipping the hot jalebis in fragrant sugar syrup infused
                with cardamom and saffron, creating that signature taste that has made us famous.
                Every batch is made fresh daily, ensuring you always get the best quality.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
