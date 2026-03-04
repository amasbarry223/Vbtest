"use client"

import { useState } from "react"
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
import { Slider } from "@/components/ui/slider"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { MapPin, Calendar, Users, Filter, X, Car, Bike, Loader2 } from "lucide-react"
import { formatPrice } from "@/lib/helpers"
import { PlaceCombobox } from "@/components/places/place-combobox"
import { Checkbox } from "@/components/ui/checkbox"
import { GeoPermissionMessage, type GeoErrorType } from "@/components/geo/geo-permission-message"

export type SearchFiltersState = {
  departure: string
  destination: string
  departurePlaceId: string
  destinationPlaceId: string
  nearMe: boolean
  userLat: number | null
  userLng: number | null
  radiusKm: number
  date: string
  passengers: string
  vehicleType: string
  maxPrice: number
  university: string
  universityPlaceId: string
}

interface SearchFiltersProps {
  filters: SearchFiltersState
  onFiltersChange: (filters: SearchFiltersState) => void
}

export function SearchFilters({ filters, onFiltersChange }: SearchFiltersProps) {
  const [showAdvanced, setShowAdvanced] = useState(false)
  const [geoLoading, setGeoLoading] = useState(false)
  const [geoError, setGeoError] = useState<GeoErrorType | null>(null)

  function updateFilter<K extends keyof SearchFiltersState>(key: K, value: SearchFiltersState[K]) {
    onFiltersChange({ ...filters, [key]: value })
  }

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

  async function toggleNearMe(checked: boolean) {
    updateFilter("nearMe", checked)
    setGeoError(null)
    if (checked && (filters.userLat == null || filters.userLng == null)) {
      setGeoLoading(true)
      try {
        const { lat, lng } = await requestPosition()
        updateFilter("userLat", lat)
        updateFilter("userLng", lng)
      } catch (err: unknown) {
        updateFilter("nearMe", false)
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
      onFiltersChange({
        ...filters,
        userLat: lat,
        userLng: lng,
        nearMe: true,
      })
    } catch (err: unknown) {
      const posErr = err as { code?: number }
      if (posErr?.code === 1) setGeoError("refused")
      else if (posErr?.code === 2) setGeoError("unavailable")
      else setGeoError("error")
    } finally {
      setGeoLoading(false)
    }
  }

  function resetFilters() {
    onFiltersChange({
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

  return (
    <Card className="border-border">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2 text-base">
            <Filter className="h-4 w-4" />
            Filtrer les trajets
          </CardTitle>
          <Button variant="ghost" size="sm" onClick={resetFilters} className="text-xs text-muted-foreground">
            <X className="mr-1 h-3 w-3" />
            Reinitialiser
          </Button>
        </div>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        {/* Departure: near me */}
        <div className="flex flex-col gap-1.5">
          <Label className="flex items-center gap-1.5 text-xs">
            <MapPin className="h-3.5 w-3.5" />
            Depart
          </Label>
          <div className="flex flex-col gap-2">
            <label className="flex cursor-pointer items-center gap-2 rounded-md border border-input px-3 py-2">
              <Checkbox
                checked={filters.nearMe}
                onCheckedChange={(v) => toggleNearMe(v === true)}
                disabled={geoLoading}
              />
              <span className="text-sm">
                {geoLoading ? (
                  <span className="flex items-center gap-2">
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    Localisation...
                  </span>
                ) : (
                  "Départ près de moi"
                )}
              </span>
            </label>
            {filters.nearMe && filters.userLat != null && (
              <div className="flex items-center gap-2">
                <Label className="text-xs text-muted-foreground">Rayon (km)</Label>
                <Select
                  value={String(filters.radiusKm)}
                  onValueChange={(v) => updateFilter("radiusKm", Number(v))}
                >
                  <SelectTrigger className="h-9 w-24">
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
                compact
              />
            )}
          </div>
        </div>

        {/* Destination: university only */}
        <div className="flex flex-col gap-1.5">
          <Label className="flex items-center gap-1.5 text-xs">
            <MapPin className="h-3.5 w-3.5" />
            Université d&apos;arrivée
          </Label>
          <PlaceCombobox
            value={filters.destinationPlaceId}
            onValueChange={(id, place) => {
              onFiltersChange({
                ...filters,
                destinationPlaceId: id,
                destination: place?.label ?? "",
              })
            }}
            placeholder="Choisir une université"
            kinds={["university"]}
            triggerClassName="h-9"
          />
        </div>

        {/* Date */}
        <div className="flex flex-col gap-1.5">
          <Label className="flex items-center gap-1.5 text-xs">
            <Calendar className="h-3.5 w-3.5" />
            Date
          </Label>
          <Input
            type="date"
            value={filters.date}
            onChange={(e) => updateFilter("date", e.target.value)}
            className="h-9"
          />
        </div>

        {/* Passengers */}
        <div className="flex flex-col gap-1.5">
          <Label className="flex items-center gap-1.5 text-xs">
            <Users className="h-3.5 w-3.5" />
            Passagers
          </Label>
          <Select value={filters.passengers} onValueChange={(v) => updateFilter("passengers", v)}>
            <SelectTrigger className="h-9">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {[1, 2, 3, 4].map((n) => (
                <SelectItem key={n} value={String(n)}>
                  {n} passager{n > 1 ? "s" : ""}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Advanced Filters Toggle */}
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setShowAdvanced(!showAdvanced)}
          className="text-xs text-primary"
        >
          {showAdvanced ? "Moins de filtres" : "Plus de filtres"}
        </Button>

        {showAdvanced && (
          <>
            {/* Vehicle Type */}
            <div className="flex flex-col gap-1.5">
              <Label className="text-xs">Type de transport</Label>
              <div className="grid grid-cols-3 gap-2">
                <Button
                  variant={filters.vehicleType === "" ? "default" : "outline"}
                  size="sm"
                  className="text-xs"
                  onClick={() => updateFilter("vehicleType", "")}
                >
                  Tous
                </Button>
                <Button
                  variant={filters.vehicleType === "voiture" ? "default" : "outline"}
                  size="sm"
                  className="gap-1 text-xs"
                  onClick={() => updateFilter("vehicleType", "voiture")}
                >
                  <Car className="h-3 w-3" />
                  Voiture
                </Button>
                <Button
                  variant={filters.vehicleType === "moto" ? "default" : "outline"}
                  size="sm"
                  className="gap-1 text-xs"
                  onClick={() => updateFilter("vehicleType", "moto")}
                >
                  <Bike className="h-3 w-3" />
                  Moto
                </Button>
              </div>
            </div>

            {/* Max Price */}
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <Label className="text-xs">Prix maximum</Label>
                <span className="text-xs font-medium text-primary">
                  {formatPrice(filters.maxPrice)}
                </span>
              </div>
              <Slider
                value={[filters.maxPrice]}
                onValueChange={([v]) => updateFilter("maxPrice", v)}
                max={10000}
                min={100}
                step={100}
                className="py-2"
              />
            </div>

            {/* University */}
            <div className="flex flex-col gap-1.5">
              <Label className="text-xs">Université</Label>
              <PlaceCombobox
                value={filters.universityPlaceId}
                onValueChange={(id, place) => {
                  onFiltersChange({
                    ...filters,
                    universityPlaceId: id,
                    university: place?.label ?? "",
                  })
                }}
                placeholder="Toutes les universites"
                triggerClassName="h-9"
                kinds={["university"]}
              />
            </div>
          </>
        )}
      </CardContent>
    </Card>
  )
}
