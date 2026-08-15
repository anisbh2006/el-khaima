import Image from "next/image"

const photos = [
  { src: "/images/jardin-statue.jpg", alt: "Allée avec statue de cavalier et fontaine dans les jardins d'El Khaima", span: "md:col-span-2 md:row-span-2" },
  { src: "/images/piscine-2.jpg", alt: "Piscine bordée de transats et de tentes", span: "" },
  { src: "/images/table-terrasse.jpg", alt: "Longue table dressée sous une tonnelle ombragée", span: "" },
  { src: "/images/jardin-tables.jpg", alt: "Tables installées dans le jardin fleuri d'El Khaima", span: "md:col-span-2" },
  { src: "/images/table-ronde.jpg", alt: "Table ronde dressée en extérieur avec vaisselle dorée", span: "" },
  { src: "/images/batisse-2.jpg", alt: "Bâtisse traditionnelle entourée de verdure au crépuscule", span: "" },
  { src: "/images/piscine-3.jpg", alt: "Transats au bord de la piscine sur la pelouse", span: "md:col-span-2" },
]

export function Gallery() {
  return (
    <section id="galerie" className="mx-auto max-w-6xl px-6 py-24 md:py-32">
      <div className="mx-auto max-w-2xl text-center">
        <span className="text-xs uppercase tracking-[0.3em] text-primary">Galerie</span>
        <h2 className="mt-4 font-serif text-4xl font-medium leading-tight text-foreground text-balance md:text-5xl">
          Flâner dans le domaine
        </h2>
      </div>

      <div className="mt-14 grid auto-rows-[220px] grid-cols-2 gap-4 md:grid-cols-4">
        {photos.map((photo) => (
          <div
            key={photo.src}
            className={`group relative overflow-hidden rounded-lg ${photo.span}`}
          >
            <Image
              src={photo.src || "/placeholder.svg"}
              alt={photo.alt}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>
        ))}
      </div>
    </section>
  )
}
