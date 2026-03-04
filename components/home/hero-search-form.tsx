"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { MapPin, Calendar, Users, Search, ArrowRight, Loader2 } from "lucide-react"
import { PlaceCombobox } from "@/components/places/place-combobox"
import { Checkbox } from "@/components/ui/checkbox"
import { GeoPermissionMessage, type GeoErrorType } from "@/components/geo/geo-permission-message"

const DEFAULT_RADIUS_KM = 10

export function HeroSearchForm() {
  const router = useRouter()
  const [nearMe, setNearMe] = useState(false)
  const [userLat, setUserLat] = useState<number | null>(null)
  const [userLng, setUserLng] = useState<number | null>(null)
  const [radiusKm, setRadiusKm] = useState(DEFAULT_RADIUS_KM)
  const [geoLoading, setGeoLoading] = useState(false)
  const [geoError, setGeoError] = useState<GeoErrorType | null>(null)
  const [destinationPlaceId, setDestinationPlaceId] = useState("")
  const [date, setDate] = useState("")
  const [passengers, setPassengers] = useState("1")

  function requestPosition(): Promise<{ lat: number; lng: number }> {
    return new Promise((resolve, reject) => {
      if (!navigator?.geolocation) {
        reject(new Error("Géolocalisation non supportée"))
        return
      }
      navigator.geolocation.getCurrentPosition(
        (pos) => resolve({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
        (err) => reject(err),
        { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 }
      )
    })
  }

  function handleSearch(e: React.FormEvent) {
    e.preventDefault()
    const params = new URLSearchParams()
    if (destinationPlaceId) params.set("destination", destinationPlaceId)
    if (date) params.set("date", date)
    if (passengers) params.set("passagers", passengers)
    if (nearMe && userLat != null && userLng != null) {
      params.set("nearMe", "1")
      params.set("lat", String(userLat))
      params.set("lng", String(userLng))
      params.set("radius", String(radiusKm))
    }
    router.push(`/rechercher?${params.toString()}`)
  }

  async function toggleNearMe(checked: boolean) {
    setNearMe(checked)
    setGeoError(null)
    if (checked && userLat == null && userLng == null) {
      setGeoLoading(true)
      try {
        const { lat, lng } = await requestPosition()
        setUserLat(lat)
        setUserLng(lng)
      } catch (err: unknown) {
        setNearMe(false)
        const posErr = err as { code?: number }
        if (posErr?.code === 1) setGeoError("refused")
        else if (posErr?.code === 2) setGeoError("unavailable")
        else setGeoError("error")
      } finally {
        setGeoLoading(false)
      }
    }
  }

  async function retryGeolocation() {
    setGeoError(null)
    setGeoLoading(true)
    try {
      const { lat, lng } = await requestPosition()
      setUserLat(lat)
      setUserLng(lng)
      setNearMe(true)
    } catch (err: unknown) {
      const posErr = err as { code?: number }
      if (posErr?.code === 1) setGeoError("refused")
      else if (posErr?.code === 2) setGeoError("unavailable")
      else setGeoError("error")
    } finally {
      setGeoLoading(false)
    }
  }

  return (
    <form onSubmit={handleSearch} className="w-full" suppressHydrationWarning>
      <div className="flex flex-col gap-3 rounded-2xl bg-card p-4 shadow-xl transition-shadow duration-200 lg:flex-row lg:items-end lg:gap-2 lg:p-3" suppressHydrationWarning>
        {/* Departure: near me */}
        <div className="flex-1" suppressHydrationWarning>
          <Label className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
            <MapPin className="h-3.5 w-3.5" />
            Depart
          </Label>
          <div className="flex flex-col gap-2" suppressHydrationWarning>
            <label className="flex h-11 cursor-pointer items-center gap-2 rounded-md border border-input bg-secondary/50 px-3 py-2 transition-colors duration-200 hover:bg-secondary/70">
              <Checkbox
                checked={nearMe}
                onCheckedChange={(v) => toggleNearMe(v === true)}
                disabled={geoLoading}
              />
              <span className="text-sm">
                {geoLoading ? (
                  <span className="flex items-center gap-2">
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    Localisation...
                  </span>
                ) : nearMe && userLat != null ? (
                  "Départ près de ma position"
                ) : (
                  "Départ près de ma position"
                )}
              </span>
            </label>
            {nearMe && userLat != null && (
              <div className="flex items-center gap-2" suppressHydrationWarning>
                <Label className="text-xs text-muted-foreground">Rayon (km)</Label>
                <Select value={String(radiusKm)} onValueChange={(v) => setRadiusKm(Number(v))}>
                  <SelectTrigger className="h-9 w-24 transition-colors duration-200">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {[5, 10, 20, 50].map((km) => (
                      <SelectItem key={km} value={String(km)}>{km} km</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            )}
            {geoError && (
              <GeoPermissionMessage
                errorType={geoError}
                onRetry={retryGeolocation}
                loading={geoLoading}
              />
            )}
          </div>
        </div>

        {/* Arrow */}
        <div className="hidden items-center px-1 lg:flex" suppressHydrationWarning>
          <ArrowRight className="h-4 w-4 text-muted-foreground" />
        </div>

        {/* Destination: university only */}
        <div className="flex-1" suppressHydrationWarning>
          <Label htmlFor="destination" className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
            <MapPin className="h-3.5 w-3.5" />
            Université d&apos;arrivée
          </Label>
          <PlaceCombobox
            id="destination"
            value={destinationPlaceId}
            onValueChange={(id) => setDestinationPlaceId(id)}
            placeholder="Choisir une université"
            kinds={["university"]}
            triggerClassName="h-11 border-input bg-secondary/50 transition-colors duration-200"
          />
        </div>

        {/* Date */}
        <div className="flex-1 lg:max-w-[180px]" suppressHydrationWarning>
          <Label htmlFor="date" className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
            <Calendar className="h-3.5 w-3.5" />
            Date
          </Label>
          <Input
            id="date"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="h-11 bg-secondary/50 transition-colors duration-200"
          />
        </div>

        {/* Passengers */}
        <div className="flex-1 lg:max-w-[140px]" suppressHydrationWarning>
          <Label htmlFor="passengers" className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
            <Users className="h-3.5 w-3.5" />
            Passagers
          </Label>
          <Select value={passengers} onValueChange={setPassengers}>
            <SelectTrigger id="passengers" className="h-11 bg-secondary/50 transition-colors duration-200">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {[1, 2, 3, 4].map((n) => (
                <SelectItem key={n} value={String(n)}>
                  {n} {n === 1 ? "passager" : "passagers"}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Search Button */}
        <div className="flex flex-col items-center gap-1">
          <Button
            type="submit"
            size="lg"
            className="h-11 gap-2 transition-transform duration-150 active:scale-[0.98] lg:px-8"
            disabled={!destinationPlaceId}
            title={!destinationPlaceId ? "Choisissez une université d'arrivée pour rechercher" : undefined}
          >
            <Search className="h-4 w-4" />
            <span>Rechercher</span>
          </Button>
          {!destinationPlaceId && (
            <p className="text-xs text-muted-foreground">
              Choisissez une université d&apos;arrivée.
            </p>
          )}
        </div>
      </div>
    </form>
  )
}
