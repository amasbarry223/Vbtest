"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { MapPin,
  Calendar,
  Clock,
  Users,
  Banknote,
  Car,
  Bike,
  Info,
  PlusCircle,
  ArrowRight,
  CheckCircle2,
  Navigation,
  Loader2,
} from "lucide-react"
import { PlaceCombobox } from "@/components/places/place-combobox"
import { getPlaceLabel } from "@/lib/place-helpers"
import { GeoPermissionMessage, type GeoErrorType } from "@/components/geo/geo-permission-message"
import { useAuth } from "@/contexts/AuthContext"
import { useBlasiraStore } from "@/contexts/BlasiraStoreContext"
import { toast } from "sonner"

export default function PublierPage() {
  const router = useRouter()
  const { user } = useAuth()
  const { createTrip } = useBlasiraStore()
  const [step, setStep] = useState(1)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [geoStatus, setGeoStatus] = useState<"idle" | "loading" | "success" | "error">("idle")
  const [geoError, setGeoError] = useState<GeoErrorType | null>(null)
  const [formData, setFormData] = useState({
    departureLat: null as number | null,
    departureLng: null as number | null,
    departureLabel: "",
    destinationPlaceId: "",
    departureDetail: "",
    destinationDetail: "",
    date: "",
    time: "",
    vehicleType: "voiture",
    vehicleName: "",
    seats: "3",
    price: "",
    description: "",
  })

  function updateField(key: string, value: string) {
    setFormData((prev) => ({ ...prev, [key]: value }))
  }

  function setDestinationPlace(placeId: string) {
    setFormData((prev) => ({ ...prev, destinationPlaceId: placeId }))
  }

  function useMyPosition() {
    if (!navigator?.geolocation) {
      setGeoError("unsupported")
      setGeoStatus("error")
      return
    }
    setGeoStatus("loading")
    setGeoError(null)
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setFormData((prev) => ({
          ...prev,
          departureLat: pos.coords.latitude,
          departureLng: pos.coords.longitude,
          departureLabel: prev.departureLabel || "Ma position",
        }))
        setGeoStatus("success")
      },
      (err) => {
        setGeoStatus("error")
        if (err.code === 1) setGeoError("refused")
        else if (err.code === 2) setGeoError("unavailable")
        else setGeoError("error")
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 }
    )
  }

  function clearDeparture() {
    setFormData((prev) => ({
      ...prev,
      departureLat: null,
      departureLng: null,
      departureLabel: "",
    }))
    setGeoStatus("idle")
    setGeoError(null)
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!user) {
      toast.error("Connectez-vous pour publier un trajet.")
      router.push("/connexion")
      return
    }
    setIsSubmitting(true)
    const destinationLabel = getPlaceLabel(formData.destinationPlaceId) || formData.destinationDetail || "Destination"
    const departureLabel = formData.departureLabel || (formData.departureLat != null ? "Ma position" : "Départ")
    createTrip({
      driver: user,
      departure: departureLabel,
      destination: destinationLabel,
      departurePlaceId: formData.departureLat != null ? undefined : undefined,
      destinationPlaceId: formData.destinationPlaceId || undefined,
      departureLat: formData.departureLat ?? undefined,
      departureLng: formData.departureLng ?? undefined,
      departureLabel: formData.departureLabel || undefined,
      departureDetail: formData.departureDetail || undefined,
      destinationDetail: formData.destinationDetail || undefined,
      date: formData.date,
      time: formData.time,
      price: Number(formData.price) || 0,
      seats: Number(formData.seats) || 1,
      vehicleType: formData.vehicleType as "voiture" | "moto",
      vehicleName: formData.vehicleName || undefined,
      description: formData.description || undefined,
    })
    setIsSubmitting(false)
    toast.success("Trajet publié avec succès")
    setStep(3)
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 lg:px-8">
      <div className="mb-8">
        <h1
          className="text-3xl font-bold text-foreground"
          style={{ fontFamily: "var(--font-heading)" }}
        >
          <PlusCircle className="mr-2 inline h-7 w-7 text-primary" />
          Publier un trajet
        </h1>
        <p className="mt-2 text-muted-foreground">
          Proposez un trajet et partagez vos frais de route avec la communauté.
        </p>
      </div>

      {/* Progress Steps */}
      <div className="mb-8 flex items-center gap-2">
        {[1, 2, 3].map((s) => (
          <div key={s} className="flex flex-1 items-center gap-2">
            <div
              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-semibold ${
                s <= step
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-muted-foreground"
              }`}
            >
              {s < step ? <CheckCircle2 className="h-4 w-4" /> : s}
            </div>
            <span className="hidden text-sm font-medium text-muted-foreground sm:inline">
              {s === 1 ? "Itineraire" : s === 2 ? "Details" : "Confirmation"}
            </span>
            {s < 3 && <div className="h-px flex-1 bg-border" />}
          </div>
        ))}
      </div>

      {/* Step 1: Route */}
      {step === 1 && (
        <Card className="border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <MapPin className="h-5 w-5 text-primary" />
              Itineraire du trajet
            </CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-6">
            <div className="grid gap-6 sm:grid-cols-2">
              <div className="flex flex-col gap-2">
                <Label>Lieu de depart</Label>
                <p className="text-sm text-muted-foreground">
                  Le depart est votre position actuelle (géolocalisation).
                </p>
                {formData.departureLat != null && formData.departureLng != null ? (
                  <div className="flex flex-col gap-2 rounded-lg border border-border bg-muted/30 p-3">
                    <p className="text-sm font-medium text-foreground">
                      {formData.departureLabel || "Ma position"}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {formData.departureLat.toFixed(5)}, {formData.departureLng.toFixed(5)}
                    </p>
                    <div className="flex gap-2">
                      <Button type="button" variant="outline" size="sm" onClick={useMyPosition}>
                        Actualiser
                      </Button>
                      <Button type="button" variant="ghost" size="sm" onClick={clearDeparture}>
                        Effacer
                      </Button>
                    </div>
                    <Input
                      placeholder="Libellé (ex: Ma position, adresse)"
                      value={formData.departureLabel}
                      onChange={(e) => updateField("departureLabel", e.target.value)}
                      className="mt-1"
                    />
                  </div>
                ) : (
                  <div className="flex flex-col gap-2">
                    <Button
                      type="button"
                      variant="outline"
                      className="w-full gap-2"
                      onClick={useMyPosition}
                      disabled={geoStatus === "loading"}
                    >
                      {geoStatus === "loading" ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <Navigation className="h-4 w-4" />
                      )}
                      Utiliser ma position
                    </Button>
                    {geoStatus === "error" && geoError && (
                      <GeoPermissionMessage
                        errorType={geoError}
                        onRetry={useMyPosition}
                        loading={geoStatus === "loading"}
                      />
                    )}
                  </div>
                )}
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="departure-detail">
                  Point de depart precis (optionnel)
                </Label>
                <Input
                  id="departure-detail"
                  placeholder="Ex: Gare routiere de Sogoniko"
                  value={formData.departureDetail}
                  onChange={(e) =>
                    updateField("departureDetail", e.target.value)
                  }
                />
              </div>
            </div>

            <div className="flex items-center justify-center">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                <ArrowRight className="h-5 w-5 text-primary" />
              </div>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <div className="flex flex-col gap-2">
                <Label htmlFor="destination">Université d&apos;arrivée</Label>
                <PlaceCombobox
                  id="destination"
                  value={formData.destinationPlaceId}
                  onValueChange={(id) => setDestinationPlace(id)}
                  placeholder="Choisir une université"
                  kinds={["university"]}
                />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="destination-detail">
                  Point d{"'"}arrivee precis
                </Label>
                <Input
                  id="destination-detail"
                  placeholder="Ex: Marche central"
                  value={formData.destinationDetail}
                  onChange={(e) =>
                    updateField("destinationDetail", e.target.value)
                  }
                />
              </div>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <div className="flex flex-col gap-2">
                <Label htmlFor="date" className="flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5" />
                  Date du trajet
                </Label>
                <Input
                  id="date"
                  type="date"
                  min={new Date().toISOString().slice(0, 10)}
                  value={formData.date}
                  onChange={(e) => updateField("date", e.target.value)}
                />
                {formData.date && formData.date < new Date().toISOString().slice(0, 10) && (
                  <p className="text-xs text-destructive">La date ne peut pas être dans le passé.</p>
                )}
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="time" className="flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5" />
                  Heure de depart
                </Label>
                <Input
                  id="time"
                  type="time"
                  value={formData.time}
                  onChange={(e) => updateField("time", e.target.value)}
                />
              </div>
            </div>

            <div className="flex flex-col items-end gap-1">
              <Button
                onClick={() => setStep(2)}
                disabled={
                  formData.departureLat == null ||
                  formData.departureLng == null ||
                  !formData.destinationPlaceId ||
                  !formData.date ||
                  !formData.time ||
                  (formData.date !== "" && formData.date < new Date().toISOString().slice(0, 10))
                }
                className="gap-2"
              >
                Continuer
                <ArrowRight className="h-4 w-4" />
              </Button>
              {(
                formData.departureLat == null ||
                formData.departureLng == null ||
                !formData.destinationPlaceId ||
                !formData.date ||
                !formData.time ||
                (formData.date !== "" && formData.date < new Date().toISOString().slice(0, 10))
              ) && (
                <p className="text-xs text-muted-foreground">
                  Renseignez le lieu de départ (position), l’université d’arrivée, la date et l’heure.
                </p>
              )}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Step 2: Details */}
      {step === 2 && (
        <form onSubmit={handleSubmit}>
          <Card className="border-border">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Car className="h-5 w-5 text-primary" />
                Details du vehicule et du trajet
              </CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-6">
              {/* Vehicle Type */}
              <div className="flex flex-col gap-3">
                <Label>Type de vehicule</Label>
                <RadioGroup
                  value={formData.vehicleType}
                  onValueChange={(v) => updateField("vehicleType", v)}
                  className="grid grid-cols-2 gap-3"
                >
                  <Label
                    htmlFor="v-voiture"
                    className={`flex cursor-pointer flex-col items-center gap-2 rounded-xl border-2 p-4 transition-colors ${
                      formData.vehicleType === "voiture"
                        ? "border-primary bg-primary/5"
                        : "border-border hover:border-primary/30"
                    }`}
                  >
                    <RadioGroupItem
                      value="voiture"
                      id="v-voiture"
                      className="sr-only"
                    />
                    <Car className="h-8 w-8 text-primary" />
                    <span className="text-sm font-medium text-foreground">
                      Voiture
                    </span>
                    <span className="text-center text-xs text-muted-foreground">
                      Jusqu{"'"}a 4 passagers
                    </span>
                  </Label>
                  <Label
                    htmlFor="v-moto"
                    className={`flex cursor-pointer flex-col items-center gap-2 rounded-xl border-2 p-4 transition-colors ${
                      formData.vehicleType === "moto"
                        ? "border-primary bg-primary/5"
                        : "border-border hover:border-primary/30"
                    }`}
                  >
                    <RadioGroupItem
                      value="moto"
                      id="v-moto"
                      className="sr-only"
                    />
                    <Bike className="h-8 w-8 text-primary" />
                    <span className="text-sm font-medium text-foreground">
                      Moto
                    </span>
                    <span className="text-center text-xs text-muted-foreground">
                      1 passager
                    </span>
                  </Label>
                </RadioGroup>
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <Label htmlFor="vehicle-name">
                    Nom du vehicule (optionnel)
                  </Label>
                  <Input
                    id="vehicle-name"
                    placeholder="Ex: Toyota Corolla"
                    value={formData.vehicleName}
                    onChange={(e) =>
                      updateField("vehicleName", e.target.value)
                    }
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <Label
                    htmlFor="seats"
                    className="flex items-center gap-1.5"
                  >
                    <Users className="h-3.5 w-3.5" />
                    Places disponibles
                  </Label>
                  <Select
                    value={formData.seats}
                    onValueChange={(v) => updateField("seats", v)}
                  >
                    <SelectTrigger id="seats">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {(formData.vehicleType === "moto"
                        ? [1]
                        : [1, 2, 3, 4]
                      ).map((n) => (
                        <SelectItem key={n} value={String(n)}>
                          {n} place{n > 1 ? "s" : ""}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <Label htmlFor="price" className="flex items-center gap-1.5">
                  <Banknote className="h-3.5 w-3.5" />
                  Prix par place (FCFA)
                </Label>
                <Input
                  id="price"
                  type="number"
                  placeholder="Ex: 1500"
                  min={100}
                  max={50000}
                  step={100}
                  value={formData.price}
                  onChange={(e) => updateField("price", e.target.value)}
                  aria-invalid={
                    formData.price !== "" &&
                    (Number(formData.price) < 100 || Number(formData.price) > 50000)
                  }
                />
                <p className="text-xs text-muted-foreground">
                  Montant que chaque passager devra payer pour sa place.
                </p>
                {formData.price !== "" &&
                  (Number(formData.price) < 100 || Number(formData.price) > 50000) && (
                    <p className="text-xs text-destructive">
                      Entre 100 et 50 000 FCFA.
                    </p>
                  )}
              </div>

              <div className="flex flex-col gap-2">
                <Label htmlFor="description" className="flex items-center gap-1.5">
                  <Info className="h-3.5 w-3.5" />
                  Description (optionnel)
                </Label>
                <Textarea
                  id="description"
                  placeholder="Informations supplementaires : arrets prevus, conditions de voyage, bagages, etc."
                  rows={3}
                  value={formData.description}
                  onChange={(e) =>
                    updateField("description", e.target.value)
                  }
                />
              </div>

              <div className="flex justify-between">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setStep(1)}
                >
                  Retour
                </Button>
                <Button
                  type="submit"
                  disabled={!formData.price || !formData.seats || isSubmitting}
                  className="gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Publication…
                    </>
                  ) : (
                    <>
                      <CheckCircle2 className="h-4 w-4" />
                      Publier le trajet
                    </>
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>
        </form>
      )}

      {/* Step 3: Success */}
      {step === 3 && (
        <Card className="border-border">
          <CardContent className="flex flex-col items-center gap-6 py-12 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
              <CheckCircle2 className="h-8 w-8 text-primary" />
            </div>
            <div>
              <h2
                className="text-2xl font-bold text-foreground"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Trajet publie avec succes !
              </h2>
              <p className="mt-2 max-w-md text-muted-foreground">
                Votre trajet {formData.departureLabel || "Ma position"} vers {getPlaceLabel(formData.destinationPlaceId)} est
                maintenant visible par les passagers.
              </p>
            </div>
            <div className="flex gap-3">
              <Button variant="outline" onClick={() => router.push("/rechercher")}>
                Voir les trajets
              </Button>
              <Button
                onClick={() => {
                  setStep(1)
                  setFormData({
                    departureLat: null,
                    departureLng: null,
                    departureLabel: "",
                    destinationPlaceId: "",
                    departureDetail: "",
                    destinationDetail: "",
                    date: "",
                    time: "",
                    vehicleType: "voiture",
                    vehicleName: "",
                    seats: "3",
                    price: "",
                    description: "",
                  })
                  setGeoStatus("idle")
                  setGeoError(null)
                }}
              >
                Publier un autre trajet
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
