import { Hero } from "@/components/hero"
import { Intro } from "@/components/intro"
import { Experiences } from "@/components/experiences"
import { Gallery } from "@/components/gallery"
import { Host } from "@/components/host"
import { Contact } from "@/components/contact"

export default function Page() {
  return (
    <main className="bg-background">
      <Hero />
      <Intro />
      <Experiences />
      <Gallery />
      <Host />
      <Contact />
    </main>
  )
}
