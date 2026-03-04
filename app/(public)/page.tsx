import { HeroSearchForm } from "@/components/home/hero-search-form"
import { PopularRoutes } from "@/components/home/popular-routes"
import { Features } from "@/components/home/features"
import { StatsSection } from "@/components/home/stats-section"
import { Testimonials } from "@/components/home/testimonials"
import { CTASection } from "@/components/home/cta-section"

export default function HomePage() {
  return (
    <div suppressHydrationWarning>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-foreground py-20 lg:py-32" suppressHydrationWarning>
        {/* Decorative pattern */}
        <div className="absolute inset-0 opacity-5" suppressHydrationWarning>
          <div
            className="h-full w-full"
            style={{
              backgroundImage:
                "radial-gradient(circle at 25% 25%, currentColor 1px, transparent 1px), radial-gradient(circle at 75% 75%, currentColor 1px, transparent 1px)",
              backgroundSize: "40px 40px",
            }}
            suppressHydrationWarning
          />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 lg:px-8" suppressHydrationWarning>
          <div className="mx-auto max-w-3xl text-center" suppressHydrationWarning>
            <h1
              className="animate-hero-in text-balance text-4xl font-bold tracking-tight text-background md:text-5xl lg:text-6xl"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Partagez la route,{" "}
              <span className="text-primary transition-colors duration-200 hover:opacity-90">economisez</span> ensemble
            </h1>
            <p className="animate-hero-in animate-delay-100 mx-auto mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-background/70">
              La plateforme de covoiturage communautaire au Mali. Trouvez ou proposez un trajet en voiture
              ou en moto, simplement et en toute securite.
            </p>
          </div>

          {/* Search Form */}
          <div className="animate-hero-in animate-delay-200 mx-auto mt-10 max-w-5xl" suppressHydrationWarning>
            <HeroSearchForm />
          </div>
        </div>
      </section>

      <StatsSection />
      <PopularRoutes />
      <Features />
      <Testimonials />
      <CTASection />
    </div>
  )
}
