import Image from "next/image"

export function Hero() {
  return (
    <section className="relative min-h-[92vh] w-full overflow-hidden">
      <Image
        src="/images/entree-el-khaima.jpg"
        alt="Entrée d'El Khaima avec son enseigne en bois et son allée bordée de jarres en terre cuite"
        fill
        priority
        className="object-cover"
      />
      {/* warm overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-foreground/50 via-foreground/25 to-foreground/70" />

      <div className="relative z-10 mx-auto flex min-h-[92vh] max-w-4xl flex-col items-center justify-center px-6 text-center">
        <span className="mb-6 inline-flex items-center gap-3 text-xs uppercase tracking-[0.35em] text-background/85">
          <span className="h-px w-8 bg-accent" />
          Oasis &amp; Table Traditionnelle
          <span className="h-px w-8 bg-accent" />
        </span>

        <h1 className="font-serif text-6xl font-semibold leading-none text-background text-balance sm:text-7xl md:text-8xl">
          El Khaima
        </h1>

        <p className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-background/90 md:text-lg">
          Un havre de paix niché dans un écrin de verdure, où les jardins luxuriants, la
          piscine et les salons berbères invitent au repos et au partage autour d&apos;une
          table généreuse.
        </p>

        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
          <a
            href="#reserver"
            className="rounded-full bg-primary px-8 py-3 text-sm font-semibold uppercase tracking-widest text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Réserver une table
          </a>
          <a
            href="#decouvrir"
            className="rounded-full border border-background/60 px-8 py-3 text-sm font-semibold uppercase tracking-widest text-background transition-colors hover:bg-background/10"
          >
            Découvrir le lieu
          </a>
        </div>
      </div>
    </section>
  )
}
