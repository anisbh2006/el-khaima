import Image from "next/image"

const experiences = [
  {
    title: "Les jardins & les allées",
    text: "Des allées de terre cuite bordées de jarres, de statues et de fontaines, serpentant entre palmiers, oliviers et parterres fleuris.",
    image: "/images/allee-el-khaima.jpg",
    alt: "Allée centrale d'El Khaima au tapis rouge, bordée de jarres et de palmiers",
  },
  {
    title: "La piscine",
    text: "Un grand bassin aux formes douces, entouré de pelouse, de tentes blanches et de transats à l'ombre des arbres. Le lieu idéal pour se rafraîchir.",
    image: "/images/piscine-1.jpg",
    alt: "Piscine d'El Khaima avec tente blanche et jardins autour",
  },
  {
    title: "Les salons berbères",
    text: "Des salons chaleureux aux tissus rayés, tapis et coussins colorés, où l'on partage le thé et les repas dans une ambiance authentique.",
    image: "/images/salon-traditionnel.jpg",
    alt: "Salon berbère traditionnel avec tapis, coussins colorés et table dressée",
  },
  {
    title: "La table traditionnelle",
    text: "Petits-déjeuners marocains généreux, tables dressées sous les tonnelles et au jardin : pains, msemen, œufs, miel, thé à la menthe et douceurs faites maison.",
    image: "/images/petit-dejeuner.jpg",
    alt: "Grande table de petit-déjeuner marocain avec pains, tajine et vaisselle traditionnelle",
  },
]

export function Experiences() {
  return (
    <section id="experiences" className="bg-muted/60 py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs uppercase tracking-[0.3em] text-primary">L&apos;expérience</span>
          <h2 className="mt-4 font-serif text-4xl font-medium leading-tight text-foreground text-balance md:text-5xl">
            Tout ce qu&apos;El Khaima vous réserve
          </h2>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-2">
          {experiences.map((exp) => (
            <article
              key={exp.title}
              className="group overflow-hidden rounded-lg bg-card shadow-sm ring-1 ring-border transition-shadow hover:shadow-lg"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={exp.image || "/placeholder.svg"}
                  alt={exp.alt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-7">
                <h3 className="font-serif text-2xl font-semibold text-foreground">{exp.title}</h3>
                <p className="mt-3 text-pretty leading-relaxed text-muted-foreground">{exp.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
