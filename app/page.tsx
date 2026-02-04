import { Hero } from "@/components/home/hero"
import { OurStory } from "@/components/home/our-story"
import { SignatureJalebi } from "@/components/home/signature-jalebi"
import { Process } from "@/components/home/process"
import { SocialProof } from "@/components/home/social-proof"
import { LocationVisit } from "@/components/home/location-visit"

export default function HomePage() {
  return (
    <div className="flex flex-col">
      <Hero />
      <OurStory />
      <SignatureJalebi />
      <Process />
      <SocialProof />
      <LocationVisit />
    </div>
  )
}
