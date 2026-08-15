import Image from "next/image"

export function Intro() {
  return (
    <section id="decouvrir" className="mx-auto max-w-6xl px-6 py-24 md:py-32">
      <div className="grid items-center gap-12 md:grid-cols-2 md:gap-16">
        <div>
          <span className="text-xs uppercase tracking-[0.3em] text-primary">Bienvenue</span>
          <h2 className="mt-4 font-serif text-4xl font-medium leading-tight text-foreground text-balance md:text-5xl">
            Une parenthèse hors du temps
          </h2>
          <div className="mt-6 space-y-5 text-pretty leading-relaxed text-muted-foreground">
            <p>
              El Khaima — « la tente » en arabe — est un domaine pensé comme une oasis. Dès
              le franchissement de la grande porte sculptée, on quitte l&apos;agitation pour
              retrouver le calme des allées bordées de jarres en terre cuite, de fontaines et
              de jardins fleuris.
            </p>
            <p>
              Ici, tout invite à ralentir : les salons berbères aux couleurs chaudes, les
              tables dressées à l&apos;ombre des tonnelles, la piscine entourée de verdure. Un
              lieu authentique où l&apos;hospitalité marocaine se vit pleinement, en famille
              ou entre amis.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-3 gap-6">
            {[
              { value: "Jardins", label: "luxuriants" },
              { value: "Piscine", label: "au calme" },
              { value: "Table", label: "traditionnelle" },
            ].map((item) => (
              <div key={item.value} className="border-l-2 border-accent pl-4">
                <p className="font-serif text-2xl font-semibold text-foreground">{item.value}</p>
                <p className="text-sm text-muted-foreground">{item.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-lg shadow-xl">
            <Image
              src="/images/batisse.jpg"
              alt="Façade traditionnelle d'El Khaima avec porte en bois, zellige et tuiles vertes"
              fill
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-8 -left-8 hidden aspect-square w-40 overflow-hidden rounded-lg border-4 border-background shadow-lg md:block">
            <Image
              src="/images/pont-jardin.jpg"
              alt="Petit pont de bois enjambant un bassin dans le jardin d'El Khaima"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
