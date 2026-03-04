"use client"

import { use } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { notFound } from "next/navigation"
import { useState, useEffect, useMemo } from "react"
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
import { Calendar, Clock, Users, Banknote, Info, ArrowLeft, CheckCircle2, Loader2 } from "lucide-react"
import { useAuth } from "@/contexts/AuthContext"
import { useBlasiraStore } from "@/contexts/BlasiraStoreContext"
import { getPlaceLabel } from "@/lib/place-helpers"
import { toast } from "sonner"
import { AuthRedirectMessage } from "@/components/auth/auth-redirect-message"

export default function ModifierTrajetPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = use(params)
  const router = useRouter()
  const { user } = useAuth()
  const { getTripById, updateTrip, getBookingsForTrip } = useBlasiraStore()
  const trip = getTripById(id)

  const defaultForm = {
    date: "",
    time: "",
    price: "",
    seats: "",
    departureDetail: "",
    destinationDetail: "",
    description: "",
  }
  const [formData, setFormData] = useState(() =>
    trip
      ? {
          date: trip.date,
          time: trip.time,
          price: String(trip.price),
          seats: String(trip.seats),
          departureDetail: trip.departureDetail ?? "",
          destinationDetail: trip.destinationDetail ?? "",
          description: trip.description ?? "",
        }
      : defaultForm
  )
  const canEdit = useMemo(() => {
    if (!trip || !user || user.id !== trip.driver.id) return null
    const bookings = getBookingsForTrip(trip.id)
    const hasConfirmed = bookings.some((b) => b.status === "confirme")
    return !hasConfirmed
  }, [trip, user, getBookingsForTrip])
  useEffect(() => {
    if (canEdit === false && trip && user && user.id === trip.driver.id) {
      toast.error("Ce trajet a des réservations confirmées et ne peut plus être modifié.")
      router.replace("/mes-trajets")
    }
  }, [canEdit, trip, user, router])
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    if (trip) {
      queueMicrotask(() =>
        setFormData({
          date: trip.date,
          time: trip.time,
          price: String(trip.price),
          seats: String(trip.seats),
          departureDetail: trip.departureDetail ?? "",
          destinationDetail: trip.destinationDetail ?? "",
          description: trip.description ?? "",
        })
      )
    }
  }, [trip])

  if (!trip) notFound()
  if (!user) return <AuthRedirectMessage />
  if (user.id !== trip.driver.id) {
    router.replace("/connexion")
    return null
  }
  if (canEdit === false) return null
  if (canEdit !== true) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-8 lg:px-8">
        <p className="text-muted-foreground">Chargement…</p>
      </div>
    )
  }

  function updateField(key: string, value: string) {
    setFormData((prev) => ({ ...prev, [key]: value }))
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setIsSubmitting(true)
    const seats = Math.min(
      trip.vehicleType === "moto" ? 1 : 4,
      Math.max(1, Number(formData.seats) || 1)
    )
    const passengersCount = trip.passengers?.length ?? 0
    const seatsAvailable = Math.max(0, seats - passengersCount)
    updateTrip(trip.id, {
      date: formData.date,
      time: formData.time,
      price: Number(formData.price) || 0,
      seats,
      seatsAvailable,
      departureDetail: formData.departureDetail || undefined,
      destinationDetail: formData.destinationDetail || undefined,
      description: formData.description || undefined,
    })
    toast.success("Trajet mis à jour")
    router.push("/mes-trajets")
  }

  const departureLabel = trip.departureLabel ?? getPlaceLabel(trip.departurePlaceId) ?? trip.departure
  const destinationLabel = getPlaceLabel(trip.destinationPlaceId) ?? trip.destination

  return (
    <div className="mx-auto max-w-2xl px-4 py-8 lg:px-8">
      <Link href="/mes-trajets">
        <Button variant="ghost" className="mb-6 gap-2 text-muted-foreground">
          <ArrowLeft className="h-4 w-4" />
          Retour à mes trajets
        </Button>
      </Link>

      <h1
        className="text-3xl font-bold text-foreground"
        style={{ fontFamily: "var(--font-heading)" }}
      >
        Modifier le trajet
      </h1>
      <p className="mt-2 text-muted-foreground">
        {departureLabel} → {destinationLabel}
      </p>

      <form onSubmit={handleSubmit}>
        <Card className="mt-8 border-border">
          <CardHeader>
            <CardTitle className="text-lg">Détails modifiables</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="flex flex-col gap-2">
                <Label htmlFor="date" className="flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5" />
                  Date
                </Label>
                <Input
                  id="date"
                  type="date"
                  value={formData.date}
                  onChange={(e) => updateField("date", e.target.value)}
                  required
                />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="time" className="flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5" />
                  Heure
                </Label>
                <Input
                  id="time"
                  type="time"
                  value={formData.time}
                  onChange={(e) => updateField("time", e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="flex flex-col gap-2">
                <Label htmlFor="price" className="flex items-center gap-1.5">
                  <Banknote className="h-3.5 w-3.5" />
                  Prix par place (FCFA)
                </Label>
                <Input
                  id="price"
                  type="number"
                  min={100}
                  max={50000}
                  step={100}
                  value={formData.price}
                  onChange={(e) => updateField("price", e.target.value)}
                  required
                />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="seats" className="flex items-center gap-1.5">
                  <Users className="h-3.5 w-3.5" />
                  Nombre de places
                </Label>
                <Select
                  value={formData.seats}
                  onValueChange={(v) => updateField("seats", v)}
                >
                  <SelectTrigger id="seats">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {(trip.vehicleType === "moto" ? [1] : [1, 2, 3, 4]).map((n) => (
                      <SelectItem key={n} value={String(n)}>
                        {n} place{n > 1 ? "s" : ""}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <Label htmlFor="departureDetail">Point de départ précis (optionnel)</Label>
              <Input
                id="departureDetail"
                placeholder="Ex: Gare routière de Sogoniko"
                value={formData.departureDetail}
                onChange={(e) => updateField("departureDetail", e.target.value)}
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="destinationDetail">Point d&apos;arrivée précis (optionnel)</Label>
              <Input
                id="destinationDetail"
                placeholder="Ex: Campus USTTB"
                value={formData.destinationDetail}
                onChange={(e) => updateField("destinationDetail", e.target.value)}
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="description" className="flex items-center gap-1.5">
                <Info className="h-3.5 w-3.5" />
                Description (optionnel)
              </Label>
              <Textarea
                id="description"
                placeholder="Informations complémentaires..."
                rows={3}
                value={formData.description}
                onChange={(e) => updateField("description", e.target.value)}
              />
            </div>

            <div className="flex justify-between">
              <Button type="button" variant="outline" asChild>
                <Link href="/mes-trajets">Annuler</Link>
              </Button>
              <Button type="submit" className="gap-2" disabled={isSubmitting}>
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Enregistrement…
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="h-4 w-4" />
                    Enregistrer les modifications
                  </>
                )}
              </Button>
            </div>
          </CardContent>
        </Card>
      </form>
    </div>
  )
}
