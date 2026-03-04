import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Car, Bike } from "lucide-react"
import { POPULAR_ROUTES } from "@/lib/mock-data"
import { formatPrice } from "@/lib/helpers"
import { getPlaceLabel } from "@/lib/place-helpers"

const CARD_STAGGER = ["animate-delay-0", "animate-delay-75", "animate-delay-100", "animate-delay-150", "animate-delay-200", "animate-delay-250"] as const

export function PopularRoutes() {
  return (
    <section className="py-16 lg:py-24" suppressHydrationWarning>
      <div className="mx-auto max-w-7xl px-4 lg:px-8" suppressHydrationWarning>
        <div className="mb-10 text-center" suppressHydrationWarning>
          <h2
            className="text-3xl font-bold tracking-tight text-foreground lg:text-4xl"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Trajets populaires
          </h2>
          <p className="mt-3 text-lg text-muted-foreground">
            Les itinéraires les plus demandés par notre communauté
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" suppressHydrationWarning>
          {POPULAR_ROUTES.map((route, i) => (
            <Link
              key={i}
              href={`/rechercher?depart=${route.departurePlaceId}&destination=${route.destinationPlaceId}`}
              className={`block animate-hero-in ${CARD_STAGGER[i] ?? "animate-delay-0"}`}
            >
              <Card className="group cursor-pointer border-border transition-all duration-200 ease-out hover:-translate-y-1 hover:border-primary/30 hover:shadow-xl">
                <CardContent className="flex items-center justify-between p-5">
                  <div className="flex flex-col gap-2" suppressHydrationWarning>
                    <div className="flex items-center gap-2 text-base font-semibold text-foreground" suppressHydrationWarning>
                      <span>{getPlaceLabel(route.departurePlaceId)}</span>
                      <ArrowRight className="h-4 w-4 text-primary transition-transform duration-200 group-hover:translate-x-1" />
                      <span>{getPlaceLabel(route.destinationPlaceId)}</span>
                    </div>
                    <div className="flex items-center gap-3" suppressHydrationWarning>
                      <Badge variant="secondary" className="text-xs">
                        {route.price <= 500 ? (
                          <Bike className="mr-1 h-3 w-3" />
                        ) : (
                          <Car className="mr-1 h-3 w-3" />
                        )}
                        {route.price <= 500 ? "Moto" : "Voiture"}
                      </Badge>
                      <span className="text-sm text-muted-foreground">
                        {route.count} trajets
                      </span>
                    </div>
                  </div>
                  <div className="text-right" suppressHydrationWarning>
                    <p className="text-lg font-bold text-primary">
                      {formatPrice(route.price)}
                    </p>
                    <p className="text-xs text-muted-foreground">par place</p>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
