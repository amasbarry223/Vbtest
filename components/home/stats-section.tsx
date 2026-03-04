import { Users, MapPin, Star, Car } from "lucide-react"

const STATS = [
  { icon: Users, value: "2 800+", label: "Membres actifs" },
  { icon: MapPin, value: "8 400+", label: "Trajets proposes" },
  { icon: Star, value: "4.7/5", label: "Note moyenne" },
  { icon: Car, value: "15 200+", label: "Reservations" },
]

const STAGGER_DELAYS = ["animate-delay-0", "animate-delay-75", "animate-delay-150", "animate-delay-250"] as const

export function StatsSection() {
  return (
    <section className="border-y border-border bg-card py-12" suppressHydrationWarning>
      <div className="mx-auto max-w-7xl px-4 lg:px-8" suppressHydrationWarning>
        <div className="grid grid-cols-2 gap-8 lg:grid-cols-4" suppressHydrationWarning>
          {STATS.map((stat, i) => (
            <div
              key={i}
              className={`animate-hero-in flex flex-col items-center text-center ${STAGGER_DELAYS[i] ?? "animate-delay-0"}`}
              suppressHydrationWarning
            >
              <div
                className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 transition-transform duration-200 hover:scale-110"
                suppressHydrationWarning
              >
                <stat.icon className="h-6 w-6 text-primary" />
              </div>
              <p
                className="text-2xl font-bold text-foreground lg:text-3xl"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                {stat.value}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
