import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Star, Quote } from "lucide-react"
import { MOCK_REVIEWS } from "@/lib/mock-data"
import { getInitials } from "@/lib/helpers"

const TESTIMONIAL_STAGGER = ["animate-delay-0", "animate-delay-75", "animate-delay-150"] as const

export function Testimonials() {
  return (
    <section className="py-16 lg:py-24" suppressHydrationWarning>
      <div className="mx-auto max-w-7xl px-4 lg:px-8" suppressHydrationWarning>
        <div className="mb-12 text-center" suppressHydrationWarning>
          <h2
            className="text-3xl font-bold tracking-tight text-foreground lg:text-4xl"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Ce que disent nos membres
          </h2>
          <p className="mt-3 text-lg text-muted-foreground">
            Des milliers d{"'"}etudiants font confiance a Blasira
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3" suppressHydrationWarning>
          {MOCK_REVIEWS.slice(0, 3).map((review, i) => (
            <Card
              key={review.id}
              className={`animate-hero-in border-border transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/20 hover:shadow-lg ${TESTIMONIAL_STAGGER[i] ?? "animate-delay-0"}`}
            >
              <CardContent className="flex flex-col gap-4 p-6">
                <Quote className="h-8 w-8 text-primary/20" />
                <p className="text-sm leading-relaxed text-foreground">
                  {review.comment}
                </p>
                <div className="flex items-center gap-1" suppressHydrationWarning>
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`h-4 w-4 ${
                        i < review.rating
                          ? "fill-accent text-accent"
                          : "text-border"
                      }`}
                    />
                  ))}
                </div>
                <div className="flex items-center gap-3 border-t border-border pt-4" suppressHydrationWarning>
                  <Avatar className="h-10 w-10">
                    <AvatarFallback className="bg-primary/10 text-primary text-sm">
                      {getInitials(review.author.firstName, review.author.lastName)}
                    </AvatarFallback>
                  </Avatar>
                  <div suppressHydrationWarning>
                    <p className="text-sm font-medium text-foreground">
                      {review.author.firstName} {review.author.lastName}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {review.author.university ?? "Membre Blasira"}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
