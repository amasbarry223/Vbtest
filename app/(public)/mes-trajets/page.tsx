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
import { MapPin, Calendar, Users, Car, Bike, ArrowRight, Pencil, Trash2, XCircle, Star } from "lucide-react"
import { useAuth } from "@/hooks/useAuth"
import { useTrips, useBookings } from "@/hooks"
import { formatPrice, formatDateShort, formatTime, getStatusInfo } from "@/lib/helpers"
import { getPlaceLabel } from "@/lib/place-helpers"
import { toast } from "sonner"
import { AuthRedirectMessage } from "@/components/auth/auth-redirect-message"

export default function MesTrajetsPage() {
  const router = useRouter()
  const { user } = useAuth()
  const { getTripsForDriver, deleteTrip, cancelTrip } = useTrips()
  const { getBookingsForTrip } = useBookings()

  if (!user) return <AuthRedirectMessage />

  const myTrips = getTripsForDriver(user.id)

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 lg:px-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1
            className="text-3xl font-bold text-foreground"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Mes trajets
          </h1>
          <p className="mt-2 text-muted-foreground">
            Gérez les trajets que vous proposez et les demandes de réservation.
          </p>
        </div>
        <Button asChild>
          <Link href="/publier">Publier un trajet</Link>
        </Button>
      </div>

      {myTrips.length === 0 ? (
        <Card className="border-border">
          <CardContent className="flex flex-col items-center justify-center py-16 text-center">
            <MapPin className="mb-4 h-12 w-12 text-muted-foreground/50" />
            <h3 className="text-lg font-semibold text-foreground">
              Aucun trajet publié
            </h3>
            <p className="mt-2 max-w-sm text-sm text-muted-foreground">
              Proposez votre premier trajet pour partager vos frais avec la communauté.
            </p>
            <Button asChild className="mt-6">
              <Link href="/publier">Publier un trajet</Link>
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="flex flex-col gap-4">
          {myTrips.map((trip) => {
            const statusInfo = getStatusInfo(trip.status)
            const departureLabel = trip.departureLabel ?? getPlaceLabel(trip.departurePlaceId) ?? trip.departure
            const destinationLabel = getPlaceLabel(trip.destinationPlaceId) ?? trip.destination
            const tripBookings = getBookingsForTrip(trip.id)
            const pendingCount = tripBookings.filter((b) => b.status === "en_attente").length
            const hasConfirmed = tripBookings.some((b) => b.status === "confirme")
            const canEditOrDelete = !hasConfirmed
            const canCancelTrip = trip.status === "actif" || trip.status === "complet"

            return (
              <Card key={trip.id} className="border-border">
                <CardContent className="p-6">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge variant={statusInfo.variant}>{statusInfo.label}</Badge>
                        <Badge variant="outline" className="gap-1">
                          {trip.vehicleType === "moto" ? (
                            <Bike className="h-3.5 w-3.5" />
                          ) : (
                            <Car className="h-3.5 w-3.5" />
                          )}
                          {trip.vehicleType === "moto" ? "Moto" : "Voiture"}
                        </Badge>
                      </div>
                      <div className="mt-3 flex items-center gap-2 text-foreground">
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
                        <span className="flex items-center gap-1">
                          <Users className="h-4 w-4" />
                          {trip.seatsAvailable}/{trip.seats} places
                        </span>
                        <span className="font-medium text-primary">
                          {formatPrice(trip.price)}
                        </span>
                      </div>
                    </div>
                    <div className="flex shrink-0 flex-col gap-2 sm:flex-row">
                      <Button variant="outline" size="sm" asChild>
                        <Link href={`/mes-trajets/${trip.id}/demandes`}>
                          Demandes {pendingCount > 0 ? `(${pendingCount})` : ""}
                        </Link>
                      </Button>
                      <Button variant="outline" size="sm" asChild>
                        <Link href={`/trajet/${trip.id}`}>Voir</Link>
                      </Button>
                      <Button variant="outline" size="sm" asChild>
                        <Link href={`/mes-trajets/${trip.id}/avis`} className="gap-1">
                          <Star className="h-3.5 w-3.5" />
                          Donner un avis
                        </Link>
                      </Button>
                      {canCancelTrip && (
                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <Button variant="outline" size="sm" className="text-destructive hover:text-destructive">
                              <XCircle className="h-3.5 w-3.5" />
                              Annuler le trajet
                            </Button>
                          </AlertDialogTrigger>
                          <AlertDialogContent>
                            <AlertDialogHeader>
                              <AlertDialogTitle>Annuler ce trajet ?</AlertDialogTitle>
                              <AlertDialogDescription>
                                Le trajet sera marqué comme annulé. Les passagers avec une réservation (en attente ou confirmée) seront notifiés.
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
                      {canEditOrDelete && (
                        <>
                          <Button variant="outline" size="sm" asChild>
                            <Link href={`/mes-trajets/${trip.id}/modifier`}>
                              <Pencil className="h-3.5 w-3.5" />
                              Modifier
                            </Link>
                          </Button>
                          <AlertDialog>
                            <AlertDialogTrigger asChild>
                              <Button variant="outline" size="sm" className="text-destructive hover:text-destructive">
                                <Trash2 className="h-3.5 w-3.5" />
                                Supprimer
                              </Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                              <AlertDialogHeader>
                                <AlertDialogTitle>Supprimer ce trajet ?</AlertDialogTitle>
                                <AlertDialogDescription>
                                  Cette action est irréversible. Les demandes en attente seront annulées.
                                </AlertDialogDescription>
                              </AlertDialogHeader>
                              <AlertDialogFooter>
                                <AlertDialogCancel>Annuler</AlertDialogCancel>
                                <AlertDialogAction
                                  onClick={() => {
                                    const ok = deleteTrip(trip.id)
                                    if (ok) toast.success("Trajet supprimé")
                                    else toast.error("Impossible de supprimer : des réservations sont confirmées.")
                                  }}
                                  className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                                >
                                  Supprimer
                                </AlertDialogAction>
                              </AlertDialogFooter>
                            </AlertDialogContent>
                          </AlertDialog>
                        </>
                      )}
                    </div>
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
