import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Car, Users } from "lucide-react"

export function CTASection() {
  return (
    <section className="relative overflow-hidden bg-primary py-16 lg:py-24" suppressHydrationWarning>
      {/* Optional subtle depth: radial gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(255,255,255,0.12),transparent)]" aria-hidden suppressHydrationWarning />
      <div className="relative mx-auto max-w-4xl px-4 text-center lg:px-8" suppressHydrationWarning>
        <h2
          className="animate-hero-in animate-delay-100 text-3xl font-bold tracking-tight text-primary-foreground lg:text-4xl"
          style={{ fontFamily: "var(--font-heading)" }}
        >
          Pret a partager la route ?
        </h2>
        <p className="animate-hero-in animate-delay-150 mx-auto mt-4 max-w-2xl text-lg text-primary-foreground/80">
          Rejoignez la communauté Blasira et découvrez une nouvelle façon de
          voyager au Mali. Economisez, partagez et faites de belles rencontres.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row" suppressHydrationWarning>
          <Link href="/rechercher">
            <Button
              size="lg"
              variant="secondary"
              className="gap-2 text-base transition-transform duration-150 active:scale-[0.98]"
            >
              <Users className="h-5 w-5" />
              Trouver un trajet
            </Button>
          </Link>
          <Link href="/publier">
            <Button
              size="lg"
              variant="outline"
              className="gap-2 border-primary-foreground/30 text-base text-primary-foreground transition-transform duration-150 hover:bg-primary-foreground/10 active:scale-[0.98]"
            >
              <Car className="h-5 w-5" />
              Proposer un trajet
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
