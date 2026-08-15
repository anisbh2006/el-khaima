import { Phone, MessageCircle, Mail, Share2 } from "lucide-react"

const PHONE_DISPLAY = "+212 6 12 34 56 78"
const PHONE_TEL = "+212612345678"
const WHATSAPP = "212612345678"
const EMAIL = "contact@elkhaima.ma"
const FACEBOOK = "https://facebook.com/elkhaima"

export function Contact() {
  return (
    <section id="reserver" className="bg-background">
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-primary">
            Réservations
          </p>
          <h2 className="mt-4 font-serif text-4xl font-semibold text-balance md:text-5xl">
            Réservez votre table ou votre séjour
          </h2>
          <p className="mt-6 leading-relaxed text-muted-foreground text-pretty">
            Pour un repas, un petit-déjeuner traditionnel, un événement ou une
            journée au bord de la piscine, contactez-nous directement. Zahera et
            son équipe vous répondent avec plaisir.
          </p>
        </div>

        <div className="mx-auto mt-12 grid max-w-3xl gap-4 sm:grid-cols-2">
          <a
            href={`https://wa.me/${WHATSAPP}`}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-4 rounded-lg bg-secondary px-6 py-5 text-secondary-foreground transition-transform hover:-translate-y-0.5"
          >
            <MessageCircle className="h-6 w-6 shrink-0" aria-hidden="true" />
            <span className="flex flex-col">
              <span className="text-sm opacity-80">WhatsApp</span>
              <span className="font-semibold">Écrire un message</span>
            </span>
          </a>

          <a
            href={`tel:${PHONE_TEL}`}
            className="group flex items-center gap-4 rounded-lg bg-primary px-6 py-5 text-primary-foreground transition-transform hover:-translate-y-0.5"
          >
            <Phone className="h-6 w-6 shrink-0" aria-hidden="true" />
            <span className="flex flex-col">
              <span className="text-sm opacity-80">Téléphone</span>
              <span className="font-semibold">{PHONE_DISPLAY}</span>
            </span>
          </a>

          <a
            href={`mailto:${EMAIL}`}
            className="group flex items-center gap-4 rounded-lg border border-border bg-card px-6 py-5 text-card-foreground transition-transform hover:-translate-y-0.5"
          >
            <Mail className="h-6 w-6 shrink-0 text-primary" aria-hidden="true" />
            <span className="flex flex-col">
              <span className="text-sm text-muted-foreground">Email</span>
              <span className="font-semibold">{EMAIL}</span>
            </span>
          </a>

          <a
            href={FACEBOOK}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-4 rounded-lg border border-border bg-card px-6 py-5 text-card-foreground transition-transform hover:-translate-y-0.5"
          >
            <Share2 className="h-6 w-6 shrink-0 text-primary" aria-hidden="true" />
            <span className="flex flex-col">
              <span className="text-sm text-muted-foreground">Facebook</span>
              <span className="font-semibold">Suivez El Khaima</span>
            </span>
          </a>
        </div>
      </div>

      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-6 py-8 text-sm text-muted-foreground sm:flex-row">
          <span className="font-serif text-lg text-foreground">El Khaima</span>
          <span>© {new Date().getFullYear()} El Khaima · Zahera Gadi. Tous droits réservés.</span>
        </div>
      </footer>
    </section>
  )
}
