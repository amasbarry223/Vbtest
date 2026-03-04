import Link from "next/link"
import { Car, Mail, Phone, MapPin } from "lucide-react"

const FOOTER_LINKS = {
  plateforme: [
    { label: "Rechercher un trajet", href: "/rechercher" },
    { label: "Publier un trajet", href: "/publier" },
    { label: "Comment ca marche", href: "/#comment-ca-marche" },
    { label: "Tarifs", href: "/#tarifs" },
  ],
  communaute: [
    { label: "Charte de confiance", href: "/charte" },
    { label: "Securite", href: "/securite" },
    { label: "Aide et support", href: "/support" },
    { label: "Blog", href: "/blog" },
  ],
  legal: [
    { label: "Mentions legales", href: "/mentions-legales" },
    { label: "Conditions générales", href: "/cgu" },
    { label: "Politique de confidentialite", href: "/confidentialite" },
  ],
}

export function Footer() {
  return (
    <footer className="border-t border-border bg-foreground text-background" suppressHydrationWarning>
      <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8" suppressHydrationWarning>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4" suppressHydrationWarning>
          {/* Brand */}
          <div className="flex flex-col gap-4" suppressHydrationWarning>
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary" suppressHydrationWarning>
                <Car className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold" style={{ fontFamily: "var(--font-heading)" }}>
                Blasira
              </span>
            </Link>
            <p className="text-sm leading-relaxed opacity-70">
              La plateforme de covoiturage communautaire au Mali. Simple,
              sécurisée et économique pour la mobilité des étudiants.
            </p>
            <div className="flex flex-col gap-2 text-sm opacity-70" suppressHydrationWarning>
              <span className="flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                Bamako, Mali
              </span>
              <span className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                +223 70 00 00 00
              </span>
              <span className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                contact@blasira.ml
              </span>
            </div>
          </div>

          {/* Platform Links */}
          <div suppressHydrationWarning>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider opacity-50">
              Plateforme
            </h3>
            <ul className="flex flex-col gap-2">
              {FOOTER_LINKS.plateforme.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm opacity-70 transition-opacity hover:opacity-100"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Community Links */}
          <div suppressHydrationWarning>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider opacity-50">
              Communaute
            </h3>
            <ul className="flex flex-col gap-2">
              {FOOTER_LINKS.communaute.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm opacity-70 transition-opacity hover:opacity-100"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Links */}
          <div suppressHydrationWarning>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider opacity-50">
              Legal
            </h3>
            <ul className="flex flex-col gap-2">
              {FOOTER_LINKS.legal.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm opacity-70 transition-opacity hover:opacity-100"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-background/10 pt-8 text-center text-sm opacity-50" suppressHydrationWarning>
          <p>2026 Blasira. Tous droits réservés. Fait avec passion au Mali.</p>
        </div>
      </div>
    </footer>
  )
}
