import { Shield, Search, Zap, Users, Star, Car } from "lucide-react"

const FEATURE_STAGGER = ["animate-delay-0", "animate-delay-75", "animate-delay-100", "animate-delay-150", "animate-delay-200", "animate-delay-250"] as const

const FEATURES = [
  {
    icon: Search,
    title: "Recherchez facilement",
    description:
      "Trouvez un trajet en quelques clics. Filtrez par ville, universite, prix et type de transport.",
  },
  {
    icon: Shield,
    title: "Voyagez en confiance",
    description:
      "Profils vérifiés, système de notation et badges de confiance pour une communauté fiable.",
  },
  {
    icon: Zap,
    title: "Reservez en un instant",
    description:
      "Reservation rapide et confirmation immediate. Restez informe a chaque etape du trajet.",
  },
  {
    icon: Users,
    title: "Communaute etudiante",
    description:
      "Rejoignez des milliers d'étudiants maliens qui partagent leurs trajets au quotidien.",
  },
  {
    icon: Star,
    title: "Avis et notation",
    description:
      "Un systeme d'avis transparent apres chaque trajet pour maintenir la qualite du service.",
  },
  {
    icon: Car,
    title: "Voiture ou Moto",
    description:
      "Choisissez le mode de transport qui vous convient. Voiture pour les longs trajets, moto pour la ville.",
  },
]

export function Features() {
  return (
    <section id="comment-ca-marche" className="bg-card py-16 lg:py-24" suppressHydrationWarning>
      <div className="mx-auto max-w-7xl px-4 lg:px-8" suppressHydrationWarning>
        <div className="mb-12 text-center" suppressHydrationWarning>
          <h2
            className="text-3xl font-bold tracking-tight text-foreground lg:text-4xl"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Comment ca marche ?
          </h2>
          <p className="mt-3 text-lg text-muted-foreground">
            Blasira rend le covoiturage simple et accessible pour tous
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3" suppressHydrationWarning>
          {FEATURES.map((feature, i) => (
            <div
              key={i}
              className={`group animate-hero-in flex flex-col items-center rounded-2xl bg-background p-8 text-center transition-all duration-200 hover:-translate-y-1 hover:shadow-lg ${FEATURE_STAGGER[i] ?? "animate-delay-0"}`}
              suppressHydrationWarning
            >
              <div
                className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors duration-200 group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground"
                suppressHydrationWarning
              >
                <feature.icon className="h-7 w-7" />
              </div>
              <h3 className="mb-2 text-lg font-semibold text-foreground">
                {feature.title}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
