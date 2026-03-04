"use client"

import { use, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { notFound } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { ArrowLeft, Users, CheckCircle2, XCircle, Loader2 } from "lucide-react"
import { useAuth } from "@/contexts/AuthContext"
import { useBlasiraStore } from "@/contexts/BlasiraStoreContext"
import { getInitials, getStatusInfo } from "@/lib/helpers"
import { getPlaceLabel } from "@/lib/place-helpers"
import { toast } from "sonner"
import { AuthRedirectMessage } from "@/components/auth/auth-redirect-message"

export default function DemandesPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id: tripId } = use(params)
  const router = useRouter()
  const { user } = useAuth()
  const { getTripById, getBookingsForTrip, setBookingStatus } = useBlasiraStore()
  const [processingId, setProcessingId] = useState<string | null>(null)

  const trip = getTripById(tripId)
  if (!trip) notFound()
  if (!user) return <AuthRedirectMessage />
  if (user.id !== trip.driver.id) {
    router.replace("/mes-trajets")
    return null
  }

  const bookings = getBookingsForTrip(trip.id)
  const pending = bookings.filter((b) => b.status === "en_attente")

  function handleAccept(bookingId: string) {
    setProcessingId(bookingId)
    setBookingStatus(bookingId, "confirme")
    toast.success("Réservation acceptée")
    setTimeout(() => setProcessingId(null), 300)
  }

  function handleRefuse(bookingId: string) {
    setProcessingId(bookingId)
    setBookingStatus(bookingId, "refuse")
    toast.success("Demande refusée")
    setTimeout(() => setProcessingId(null), 300)
  }

  const departureLabel = trip.departureLabel ?? getPlaceLabel(trip.departurePlaceId) ?? trip.departure
  const destinationLabel = getPlaceLabel(trip.destinationPlaceId) ?? trip.destination

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 lg:px-8">
      <Link href="/mes-trajets">
        <Button variant="ghost" className="mb-6 gap-2 text-muted-foreground">
          <ArrowLeft className="h-4 w-4" />
          Retour à mes trajets
        </Button>
      </Link>

      <Card className="mb-8 border-border">
        <CardContent className="p-6">
          <p className="text-sm text-muted-foreground">Trajet</p>
          <p className="font-medium text-foreground">
            {departureLabel} → {destinationLabel}
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            {trip.date} à {trip.time} · {trip.seatsAvailable}/{trip.seats} places
          </p>
        </CardContent>
      </Card>

      <h2 className="mb-4 flex items-center gap-2 text-xl font-semibold">
        <Users className="h-5 w-5" />
        Demandes ({bookings.length})
      </h2>

      {bookings.length === 0 ? (
        <Card className="border-border">
          <CardContent className="py-12 text-center text-muted-foreground">
            Aucune demande pour ce trajet.
          </CardContent>
        </Card>
      ) : (
        <div className="flex flex-col gap-4">
          {bookings.map((booking) => {
            const statusInfo = getStatusInfo(booking.status)
            return (
              <Card key={booking.id} className="border-border">
                <CardContent className="flex flex-row items-center justify-between p-4">
                  <div className="flex items-center gap-4">
                    <Avatar className="h-12 w-12">
                      <AvatarFallback className="bg-primary/10 text-primary">
                        {getInitials(booking.passenger.firstName, booking.passenger.lastName)}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium text-foreground">
                        {booking.passenger.firstName} {booking.passenger.lastName}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {booking.passenger.email}
                      </p>
                      <Badge variant={statusInfo.variant} className="mt-1">
                        {statusInfo.label}
                      </Badge>
                    </div>
                  </div>
                  {booking.status === "en_attente" && (
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        className="gap-1"
                        onClick={() => handleAccept(booking.id)}
                        disabled={processingId !== null}
                      >
                        {processingId === booking.id ? (
                          <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                          <CheckCircle2 className="h-4 w-4" />
                        )}
                        Accepter
                      </Button>
                      <Button
                        size="sm"
                        variant="destructive"
                        className="gap-1"
                        onClick={() => handleRefuse(booking.id)}
                        disabled={processingId !== null}
                      >
                        {processingId === booking.id ? (
                          <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                          <XCircle className="h-4 w-4" />
                        )}
                        Refuser
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            )
          })}
        </div>
      )}
    </div>
  )
}
