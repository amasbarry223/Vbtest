"use client"

import { use, useState } from "react"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Separator } from "@/components/ui/separator"
import {
  MapPin,
  Clock,
  Users,
  Star,
  Car,
  Bike,
  ArrowLeft,
  MessageSquare,
  Shield,
  Info,
  Calendar,
  CheckCircle2,
  XCircle,
  Loader2,
} from "lucide-react"
import type { Trip } from "@/lib/types"
import {
  formatPrice,
  formatDate,
  formatTime,
  getInitials,
  getBadgeLabel,
  getStatusInfo,
} from "@/lib/helpers"
import { getPlaceLabel } from "@/lib/place-helpers"
import { useAuth } from "@/contexts/AuthContext"
import { useBlasiraStore } from "@/contexts/BlasiraStoreContext"
import { toast } from "sonner"

function getDepartureDisplayLabel(trip: Trip): string {
  if (trip.departureLat != null && trip.departureLng != null) {
    return trip.departureLabel ?? `Position (${trip.departureLat.toFixed(4)}, ${trip.departureLng.toFixed(4)})`
  }
  return getPlaceLabel(trip.departurePlaceId) || trip.departure
}

export default function TrajetDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = use(params)
  const { user } = useAuth()
  const { getTripById, createBooking, getBookingsForTrip, cancelTrip, getReviewsForUser, getEffectiveBadge } = useBlasiraStore()
  const [reserving, setReserving] = useState(false)
  const trip = getTripById(id)

  if (!trip) {
    notFound()
  }

  const tripBookings = getBookingsForTrip(trip.id)
  const myBooking = user ? tripBookings.find((b) => b.passenger.id === user.id) : null
  const isDriver = user?.id === trip.driver.id
  const canReserve = user && !isDriver && trip.seatsAvailable > 0 && trip.status === "actif" && !myBooking

  function handleReserve() {
    if (!user || !canReserve || reserving) return
    setReserving(true)
    const booking = createBooking(trip.id, user)
    if (booking) {
      toast.success("Demande envoyée au conducteur. Vous serez notifié de sa réponse.")
    } else {
      toast.error("Impossible de réserver (plus de place ou demande déjà envoyée).")
    }
    setTimeout(() => setReserving(false), 400)
  }

  const driverReviews = getReviewsForUser(trip.driver.id)
  const statusInfo = getStatusInfo(trip.status)
  const departureLabel = getDepartureDisplayLabel(trip)
  const destinationLabel = getPlaceLabel(trip.destinationPlaceId) || trip.destination

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
      {/* Back Button */}
      <Link href="/rechercher">
        <Button variant="ghost" className="mb-6 gap-2 text-muted-foreground">
          <ArrowLeft className="h-4 w-4" />
          Retour aux résultats
        </Button>
      </Link>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Main Content */}
        <div className="flex flex-col gap-6 lg:col-span-2">
          {/* Route Card */}
          <Card className="border-border">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <Badge variant={statusInfo.variant}>{statusInfo.label}</Badge>
                <Badge variant="outline" className="gap-1">
                  {trip.vehicleType === "moto" ? (
                    <Bike className="h-3.5 w-3.5" />
                  ) : (
                    <Car className="h-3.5 w-3.5" />
                  )}
                  {trip.vehicleType === "moto" ? "Moto" : "Voiture"}
                  {trip.vehicleName && ` - ${trip.vehicleName}`}
                </Badge>
              </div>

              {/* Route */}
              <div className="mt-6 flex items-start gap-4">
                <div className="flex flex-col items-center gap-1">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10">
                    <MapPin className="h-4 w-4 text-primary" />
                  </div>
                  <div className="h-12 w-px bg-border" />
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-destructive/10">
                    <MapPin className="h-4 w-4 text-destructive" />
                  </div>
                </div>
                <div className="flex flex-1 flex-col gap-6">
                  <div>
                    <p className="text-lg font-semibold text-foreground">
                      {departureLabel}
                    </p>
                    {trip.departureDetail && (
                      <p className="text-sm text-muted-foreground">
                        {trip.departureDetail}
                      </p>
                    )}
                  </div>
                  <div>
                    <p className="text-lg font-semibold text-foreground">
                      {destinationLabel}
                    </p>
                    {trip.destinationDetail && (
                      <p className="text-sm text-muted-foreground">
                        {trip.destinationDetail}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              <Separator className="my-6" />

              {/* Trip Details */}
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                <div className="flex flex-col items-center gap-1 rounded-lg bg-secondary/50 p-3">
                  <Calendar className="h-5 w-5 text-primary" />
                  <span className="text-xs text-muted-foreground">Date</span>
                  <span className="text-sm font-medium text-foreground">
                    {formatDate(trip.date)}
                  </span>
                </div>
                <div className="flex flex-col items-center gap-1 rounded-lg bg-secondary/50 p-3">
                  <Clock className="h-5 w-5 text-primary" />
                  <span className="text-xs text-muted-foreground">Heure</span>
                  <span className="text-sm font-medium text-foreground">
                    {formatTime(trip.time)}
                  </span>
                </div>
                <div className="flex flex-col items-center gap-1 rounded-lg bg-secondary/50 p-3">
                  <Users className="h-5 w-5 text-primary" />
                  <span className="text-xs text-muted-foreground">Places</span>
                  <span className="text-sm font-medium text-foreground">
                    {trip.seatsAvailable}/{trip.seats}
                  </span>
                </div>
                <div className="flex flex-col items-center gap-1 rounded-lg bg-primary/10 p-3">
                  <span
                    className="text-lg font-bold text-primary"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    {formatPrice(trip.price)}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    par place
                  </span>
                </div>
              </div>

              {/* Description */}
              {trip.description && (
                <div className="mt-6">
                  <div className="flex items-center gap-2 text-sm font-medium text-foreground">
                    <Info className="h-4 w-4" />
                    Détails du trajet
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {trip.description}
                  </p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Passengers */}
          {trip.passengers.length > 0 && (
            <Card className="border-border">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base">
                  <Users className="h-4 w-4" />
                  Passagers ({trip.passengers.length})
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col gap-3">
                  {trip.passengers.map((p) => (
                    <div key={p.id} className="flex items-center gap-3 rounded-lg bg-secondary/30 p-3">
                      <Avatar className="h-10 w-10">
                        <AvatarFallback className="bg-primary/10 text-primary text-sm">
                          {getInitials(p.firstName, p.lastName)}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-foreground">
                          {p.firstName} {p.lastName.charAt(0)}.
                        </p>
                        <div className="flex items-center gap-1">
                          <Star className="h-3 w-3 fill-accent text-accent" />
                          <span className="text-xs text-muted-foreground">
                            {p.rating}
                          </span>
                        </div>
                      </div>
                      {p.isVerified && (
                        <Badge variant="secondary" className="gap-1 text-xs">
                          <CheckCircle2 className="h-3 w-3" />
                          Vérifié
                        </Badge>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Driver Reviews */}
          {driverReviews.length > 0 && (
            <Card className="border-border">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base">
                  <Star className="h-4 w-4" />
                  Avis sur {trip.driver.firstName} ({driverReviews.length})
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col gap-4">
                  {driverReviews.map((review) => (
                    <div key={review.id} className="flex gap-3">
                      <Avatar className="h-8 w-8">
                        <AvatarFallback className="bg-primary/10 text-primary text-xs">
                          {getInitials(review.author.firstName, review.author.lastName)}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-medium text-foreground">
                            {review.author.firstName}
                          </span>
                          <div className="flex items-center gap-0.5">
                            {Array.from({ length: 5 }).map((_, i) => (
                              <Star
                                key={i}
                                className={`h-3 w-3 ${
                                  i < review.rating
                                    ? "fill-accent text-accent"
                                    : "text-border"
                                }`}
                              />
                            ))}
                          </div>
                        </div>
                        <p className="mt-1 text-sm text-muted-foreground">
                          {review.comment}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Sidebar */}
        <div className="flex flex-col gap-6">
          {/* Driver Card */}
          <Card className="border-border">
            <CardContent className="p-6">
              <div className="flex flex-col items-center gap-3 text-center">
                <Avatar className="h-20 w-20">
                  <AvatarFallback className="bg-primary/10 text-primary text-xl">
                    {getInitials(trip.driver.firstName, trip.driver.lastName)}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="text-lg font-semibold text-foreground">
                    {trip.driver.firstName} {trip.driver.lastName}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {trip.driver.university ?? "Membre Blasira"}
                  </p>
                </div>
                <div className="flex items-center gap-1">
                  <Star className="h-4 w-4 fill-accent text-accent" />
                  <span className="font-medium text-foreground">
                    {trip.driver.rating}
                  </span>
                  <span className="text-sm text-muted-foreground">
                    ({trip.driver.totalTrips} trajets)
                  </span>
                </div>
                <Badge variant="secondary" className="gap-1">
                  {trip.driver.isVerified ? (
                    <Shield className="h-3 w-3" />
                  ) : null}
                  {getBadgeLabel(getEffectiveBadge(trip.driver.id))}
                </Badge>
              </div>

              <Separator className="my-5" />

              {trip.driver.bio && (
                <p className="mb-5 text-center text-sm text-muted-foreground">
                  {trip.driver.bio}
                </p>
              )}

              <div className="flex flex-col gap-2">
                {isDriver && (
                  <Button className="w-full gap-2" asChild>
                    <Link href={`/mes-trajets/${trip.id}/demandes`}>
                      <Users className="h-4 w-4" />
                      Voir les demandes {tripBookings.filter((b) => b.status === "en_attente").length > 0 ? `(${tripBookings.filter((b) => b.status === "en_attente").length})` : ""}
                    </Link>
                  </Button>
                )}
                {isDriver && (trip.status === "actif" || trip.status === "complet") && (
                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button variant="outline" className="w-full gap-2 text-destructive hover:text-destructive">
                        <XCircle className="h-4 w-4" />
                        Annuler le trajet
                      </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>Annuler ce trajet ?</AlertDialogTitle>
                        <AlertDialogDescription>
                          Le trajet sera marqué comme annulé. Les passagers avec une réservation seront notifiés.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Garder</AlertDialogCancel>
                        <AlertDialogAction
                          onClick={() => {
                            cancelTrip(trip.id)
                            toast.success("Trajet annulé. Les passagers ont été notifiés.")
                          }}
                          className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                        >
                          Annuler le trajet
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                )}
                {canReserve && (
                  <Button className="w-full gap-2" onClick={handleReserve} disabled={reserving}>
                    {reserving ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Envoi en cours…
                      </>
                    ) : (
                      <>
                        <CheckCircle2 className="h-4 w-4" />
                        Réserver ce trajet
                      </>
                    )}
                  </Button>
                )}
                {myBooking && (
                  <Badge variant="secondary" className="w-full justify-center py-2">
                    Votre demande : {getStatusInfo(myBooking.status).label}
                  </Badge>
                )}
                {!user && (
                  <Link href={`/connexion?returnUrl=${encodeURIComponent(`/trajet/${trip.id}`)}`} className="inline-flex">
                    <Button variant="ghost" className="w-full gap-2">
                      <CheckCircle2 className="h-4 w-4" />
                      Connectez-vous pour réserver
                    </Button>
                  </Link>
                )}
                <Button variant="outline" className="w-full gap-2" asChild>
                  <Link
                    href={
                      user
                        ? `/messages/c_${[user.id, trip.driver.id].sort().join("_")}`
                        : `/connexion?returnUrl=${encodeURIComponent(`/trajet/${trip.id}`)}`
                    }
                  >
                    <MessageSquare className="h-4 w-4" />
                    Contacter {trip.driver.firstName}
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Safety Card */}
          <Card className="border-border bg-primary/5">
            <CardContent className="p-6">
              <div className="flex items-center gap-2 text-sm font-medium text-foreground">
                <Shield className="h-5 w-5 text-primary" />
                Voyagez en confiance
              </div>
              <ul className="mt-4 flex flex-col gap-2 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  Profil du conducteur vérifié
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  Avis de la communauté
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  Messagerie sécurisée
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  Système de signalement
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
