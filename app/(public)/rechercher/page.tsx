"use client"

import { useState, useMemo, Suspense } from "react"
import { useSearchParams } from "next/navigation"
import { SearchFilters, type SearchFiltersState } from "@/components/trips/search-filters"
import { TripCard } from "@/components/trips/trip-card"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { MapPin, SlidersHorizontal, ArrowUpDown } from "lucide-react"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { useTrips } from "@/hooks/useTrips"
import { resolvePlaceIdFromLegacyLabel } from "@/lib/place-helpers"
import { distanceKm } from "@/lib/geo"

function parsePlaceIdFromParam(value: string | null): string {
  if (!value) return ""
  if (value.startsWith("place_")) return value
  return resolvePlaceIdFromLegacyLabel(value) ?? ""
}

function parseNum(value: string | null, fallback: number): number {
  if (value == null || value === "") return fallback
  const n = Number(value)
  return Number.isFinite(n) ? n : fallback
}

function RechercherContent() {
  const searchParams = useSearchParams()
  const { trips } = useTrips()

  const [filters, setFilters] = useState<SearchFiltersState>(() => {
    const latParam = searchParams.get("lat")
    const lngParam = searchParams.get("lng")
    const latNum = latParam != null ? Number(latParam) : NaN
    const lngNum = lngParam != null ? Number(lngParam) : NaN
    return {
      departure: "",
      destination: "",
      departurePlaceId: "",
      destinationPlaceId: parsePlaceIdFromParam(searchParams.get("destination")),
      nearMe: searchParams.get("nearMe") === "1",
      userLat: Number.isFinite(latNum) ? latNum : null,
      userLng: Number.isFinite(lngNum) ? lngNum : null,
      radiusKm: parseNum(searchParams.get("radius"), 10) || 10,
      date: searchParams.get("date") ?? "",
      passengers: searchParams.get("passagers") ?? "1",
      vehicleType: "",
      maxPrice: 10000,
      university: "",
      universityPlaceId: "",
    }
  })

  const [sortBy, setSortBy] = useState("date")

  const filteredTrips = useMemo(() => {
    let list = [...trips]

    if (filters.destinationPlaceId) {
      list = list.filter(
        (t) => t.destinationPlaceId === filters.destinationPlaceId
      )
    }
    if (filters.nearMe && filters.userLat != null && filters.userLng != null && Number.isFinite(filters.radiusKm)) {
      const radius = filters.radiusKm
      list = list.filter((t) => {
        if (t.departureLat == null || t.departureLng == null) return false
        return distanceKm(t.departureLat, t.departureLng, filters.userLat!, filters.userLng!) <= radius
      })
    }
    if (filters.universityPlaceId) {
      list = list.filter(
        (t) =>
          t.departurePlaceId === filters.universityPlaceId ||
          t.destinationPlaceId === filters.universityPlaceId
      )
    }
    if (filters.date) {
      list = list.filter((t) => t.date === filters.date)
    }
    if (filters.vehicleType) {
      list = list.filter((t) => t.vehicleType === filters.vehicleType)
    }
    if (filters.maxPrice < 10000) {
      list = list.filter((t) => t.price <= filters.maxPrice)
    }

    // Sort
    switch (sortBy) {
      case "price_asc":
        list.sort((a, b) => a.price - b.price)
        break
      case "price_desc":
        list.sort((a, b) => b.price - a.price)
        break
      case "date":
        list.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
        break
      case "rating":
        list.sort((a, b) => b.driver.rating - a.driver.rating)
        break
    }

    return list
  }, [trips, filters, sortBy])

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
      {/* Page Header */}
      <div className="mb-8">
        <h1
          className="text-3xl font-bold text-foreground"
          style={{ fontFamily: "var(--font-heading)" }}
        >
          <MapPin className="mr-2 inline h-7 w-7 text-primary" />
          Rechercher un trajet
        </h1>
        <p className="mt-2 text-muted-foreground">
          {filteredTrips.length} trajet{filteredTrips.length > 1 ? "s" : ""} disponible{filteredTrips.length > 1 ? "s" : ""}
        </p>
      </div>

      <div className="flex gap-8">
        {/* Sidebar Filters - Desktop */}
        <aside className="hidden w-72 shrink-0 lg:block">
          <SearchFilters filters={filters} onFiltersChange={setFilters} />
        </aside>

        {/* Main Content */}
        <div className="flex-1">
          {/* Sort Bar */}
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ArrowUpDown className="h-4 w-4 text-muted-foreground" />
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="h-9 w-[200px]">
                  <SelectValue placeholder="Trier par" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="date">Date de depart</SelectItem>
                  <SelectItem value="price_asc">Prix croissant</SelectItem>
                  <SelectItem value="price_desc">Prix decroissant</SelectItem>
                  <SelectItem value="rating">Note du conducteur</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Mobile Filters */}
            <Sheet>
              <SheetTrigger asChild className="lg:hidden">
                <Button variant="outline" size="sm" className="gap-2">
                  <SlidersHorizontal className="h-4 w-4" />
                  Filtres
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-80 overflow-y-auto">
                <div className="mt-6">
                  <SearchFilters filters={filters} onFiltersChange={setFilters} />
                </div>
              </SheetContent>
            </Sheet>
          </div>

          {/* Trip Results */}
          <div className="flex flex-col gap-4">
            {filteredTrips.length > 0 ? (
              filteredTrips.map((trip) => (
                <TripCard key={trip.id} trip={trip} />
              ))
            ) : (
              <div className="flex flex-col items-center justify-center rounded-2xl bg-card py-16 text-center">
                <MapPin className="mb-4 h-12 w-12 text-muted-foreground/30" />
                <h3 className="text-lg font-semibold text-foreground">
                  Aucun trajet trouve
                </h3>
                <p className="mt-2 max-w-sm text-sm text-muted-foreground">
                  Essayez de modifier vos criteres de recherche ou consultez tous les trajets disponibles.
                </p>
                <Button
                  variant="outline"
                  className="mt-4"
                  onClick={() =>
                    setFilters({
                      departure: "",
                      destination: "",
                      departurePlaceId: "",
                      destinationPlaceId: "",
                      nearMe: false,
                      userLat: null,
                      userLng: null,
                      radiusKm: 10,
                      date: "",
                      passengers: "1",
                      vehicleType: "",
                      maxPrice: 10000,
                      university: "",
                      universityPlaceId: "",
                    })
                  }
                >
                  Voir tous les trajets
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default function RechercherPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
          <div className="mb-8">
            <div className="h-9 w-48 animate-pulse rounded bg-muted" />
            <div className="mt-2 h-5 w-64 animate-pulse rounded bg-muted" />
          </div>
          <div className="flex gap-8">
            <aside className="hidden h-96 w-72 shrink-0 animate-pulse rounded-lg bg-muted lg:block" />
            <div className="flex-1 space-y-4">
              <div className="h-9 w-[200px] animate-pulse rounded bg-muted" />
              <div className="h-32 animate-pulse rounded-lg bg-muted" />
              <div className="h-32 animate-pulse rounded-lg bg-muted" />
            </div>
          </div>
        </div>
      }
    >
      <RechercherContent />
    </Suspense>
  )
}
