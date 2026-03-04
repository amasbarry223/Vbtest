"use client"

import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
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
import { MapPin, Calendar, ArrowRight, XCircle, Star, MessageSquare } from "lucide-react"
import { useAuth } from "@/contexts/AuthContext"
import { useBlasiraStore } from "@/contexts/BlasiraStoreContext"
import { formatPrice, formatDateShort, formatTime, getStatusInfo, isAtLeast24hBeforeDeparture } from "@/lib/helpers"
import { getPlaceLabel } from "@/lib/place-helpers"
import { toast } from "sonner"
import { AuthRedirectMessage } from "@/components/auth/auth-redirect-message"

export default function MesReservationsPage() {
  const router = useRouter()
  const { user } = useAuth()
  const { getBookingsForUser, setBookingStatus } = useBlasiraStore()

  if (!user) return <AuthRedirectMessage />

  const myBookings = getBookingsForUser(user.id).filter(
    (b) => b.passenger.id === user.id
  )

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 lg:px-8">
      <h1
        className="text-3xl font-bold text-foreground"
        style={{ fontFamily: "var(--font-heading)" }}
      >
        Mes réservations
      </h1>
      <p className="mt-2 text-muted-foreground">
        Suivez l’état de vos demandes et réservations.
      </p>

      {myBookings.length === 0 ? (
        <Card className="mt-8 border-border">
          <CardContent className="flex flex-col items-center justify-center py-16 text-center">
            <MapPin className="mb-4 h-12 w-12 text-muted-foreground/50" />
            <h3 className="text-lg font-semibold text-foreground">
              Aucune réservation
            </h3>
            <p className="mt-2 max-w-sm text-sm text-muted-foreground">
              Recherchez un trajet et réservez votre place.
            </p>
            <Button asChild className="mt-6">
              <Link href="/rechercher">Rechercher un trajet</Link>
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="mt-8 flex flex-col gap-4">
          {myBookings.map((booking) => {
            const trip = booking.trip
            const statusInfo = getStatusInfo(booking.status)
            const departureLabel = trip.departureLabel ?? getPlaceLabel(trip.departurePlaceId) ?? trip.departure
            const destinationLabel = getPlaceLabel(trip.destinationPlaceId) ?? trip.destination
            const isPassenger = booking.passenger.id === user.id
            const canCancelEnAttente = isPassenger && booking.status === "en_attente"
            const canCancelConfirme = isPassenger && booking.status === "confirme" && isAtLeast24hBeforeDeparture(trip)
            const canCancel = canCancelEnAttente || canCancelConfirme

            function handleCancel() {
              setBookingStatus(booking.id, "annule")
              toast.success("Réservation annulée")
            }

            return (
              <Card key={booking.id} className="border-border">
                <CardContent className="p-6">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex-1">
                      <Badge variant={statusInfo.variant} className="mb-2">
                        {statusInfo.label}
                      </Badge>
                      <div className="flex items-center gap-2 text-foreground">
                        <MapPin className="h-4 w-4 shrink-0 text-primary" />
                        <span>{departureLabel}</span>
                      </div>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <ArrowRight className="h-4 w-4 shrink-0" />
                        <span>{destinationLabel}</span>
                      </div>
                      <div className="mt-2 flex flex-wrap gap-4 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Calendar className="h-4 w-4" />
                          {formatDateShort(trip.date)} à {formatTime(trip.time)}
                        </span>
                        <span className="font-medium text-primary">
                          {formatPrice(trip.price)}
                        </span>
                        <span>Conducteur : {trip.driver.firstName} {trip.driver.lastName}</span>
                      </div>
                      {booking.status === "confirme" && (
                        <p className="mt-2 text-xs text-muted-foreground">
                          {isAtLeast24hBeforeDeparture(trip)
                            ? "Annulation possible jusqu'à 24 h avant le départ."
                            : "Annulation non possible : moins de 24 h avant le départ."}
                        </p>
                      )}
                    </div>
                    <Button variant="outline" size="sm" asChild>
                      <Link href={`/trajet/${trip.id}`}>Voir le trajet</Link>
                    </Button>
                    {user && (
                      <Button variant="outline" size="sm" asChild>
                        <Link
                          href={`/messages/c_${[user.id, trip.driver.id].sort().join("_")}`}
                          className="gap-1"
                        >
                          <MessageSquare className="h-3.5 w-3.5" />
                          Contacter le conducteur
                        </Link>
                      </Button>
                    )}
                    {booking.status === "confirme" && (
                      <Button variant="outline" size="sm" asChild>
                        <Link href={`/mes-trajets/${trip.id}/avis`} className="gap-1">
                          <Star className="h-3.5 w-3.5" />
                          Noter le conducteur
                        </Link>
                      </Button>
                    )}
                    {canCancel && (
                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <Button variant="outline" size="sm" className="text-destructive hover:text-destructive">
                            <XCircle className="h-3.5 w-3.5" />
                            Annuler
                          </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                          <AlertDialogHeader>
                            <AlertDialogTitle>Annuler cette réservation ?</AlertDialogTitle>
                            <AlertDialogDescription>
                              {booking.status === "confirme"
                                ? "Votre place sera libérée. Pensez à prévenir le conducteur si possible."
                                : "Votre demande en attente sera annulée."}
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel>Garder</AlertDialogCancel>
                            <AlertDialogAction
                              onClick={handleCancel}
                              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                            >
                              Annuler la réservation
                            </AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    )}
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      )}
    </div>
  )
}
