import Image from "next/image"

export function Host() {
  return (
    <section className="bg-secondary text-secondary-foreground">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-20 md:grid-cols-2 md:py-28">
        <div className="relative aspect-[4/5] overflow-hidden rounded-lg md:order-2">
          <Image
            src="/images/salon-traditionnel.jpg"
            alt="Salon berbère traditionnel dressé pour le thé et le petit-déjeuner"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>

        <div className="md:order-1">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-accent">
            Votre hôte
          </p>
          <h2 className="mt-4 font-serif text-4xl font-semibold text-balance md:text-5xl">
            Zahera Gadi
          </h2>
          <div className="mt-6 space-y-4 leading-relaxed text-secondary-foreground/85">
            <p>
              El Khaima est né de la passion de Zahera Gadi pour l&apos;hospitalité
              marocaine. Propriétaire des lieux, elle veille personnellement à ce que
              chaque invité se sente chez lui, du premier thé à la menthe jusqu&apos;au
              dernier coucher de soleil sur les jardins.
            </p>
            <p>
              Ici, tout est fait maison : les pains dorés, les confitures, les
              tajines mijotés et les tables dressées avec soin sous la treille.
              Une adresse chaleureuse où la tradition se vit autant qu&apos;elle se
              savoure.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
