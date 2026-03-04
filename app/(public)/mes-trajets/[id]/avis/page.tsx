"use client"

import { use, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { notFound } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { ArrowLeft, Star } from "lucide-react"
import { useAuth } from "@/contexts/AuthContext"
import { useBlasiraStore } from "@/contexts/BlasiraStoreContext"
import { getInitials } from "@/lib/helpers"
import { getPlaceLabel } from "@/lib/place-helpers"
import { toast } from "sonner"
import type { Trip, User } from "@/lib/types"
import { AuthRedirectMessage } from "@/components/auth/auth-redirect-message"

export default function AvisTrajetPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id: tripId } = use(params)
  const router = useRouter()
  const { user } = useAuth()
  const {
    getTripById,
    getBookingsForTrip,
    addReview,
    hasReviewed,
  } = useBlasiraStore()

  const trip = getTripById(tripId)
  if (!trip) notFound()
  if (!user) return <AuthRedirectMessage />

  const tripBookings = getBookingsForTrip(trip.id)
  const myBooking = tripBookings.find((b) => b.passenger.id === user.id)
  const isDriver = user.id === trip.driver.id
  const confirmedPassengers = tripBookings.filter((b) => b.status === "confirme")

  const canRateDriver =
    myBooking?.status === "confirme" && !hasReviewed(user.id, trip.id, trip.driver.id)
  const passengersToRate =
    isDriver
      ? confirmedPassengers.filter(
          (b) => !hasReviewed(user.id, trip.id, b.passenger.id)
        )
      : []

  const departureLabel =
    trip.departureLabel ?? getPlaceLabel(trip.departurePlaceId) ?? trip.departure
  const destinationLabel = getPlaceLabel(trip.destinationPlaceId) ?? trip.destination

  if (!isDriver && !myBooking) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-8 lg:px-8">
        <Link href="/mes-trajets">
          <Button variant="ghost" className="mb-6 gap-2 text-muted-foreground">
            <ArrowLeft className="h-4 w-4" />
            Retour
          </Button>
        </Link>
        <Card className="border-border">
          <CardContent className="py-8 text-center">
            <p className="text-muted-foreground">
              Vous n&apos;avez pas participé à ce trajet en tant que conducteur ou passager confirmé.
            </p>
            <Button asChild className="mt-4">
              <Link href="/mes-trajets">Mes trajets</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-8 lg:px-8">
      <Link href="/mes-trajets">
        <Button variant="ghost" className="mb-6 gap-2 text-muted-foreground">
          <ArrowLeft className="h-4 w-4" />
          Retour à mes trajets
        </Button>
      </Link>

      <h1
        className="text-2xl font-bold text-foreground"
        style={{ fontFamily: "var(--font-heading)" }}
      >
        Donner un avis
      </h1>
      <p className="mt-1 text-sm text-muted-foreground">
        {departureLabel} → {destinationLabel} · {trip.date}
      </p>

      <div className="mt-8 flex flex-col gap-6">
        {canRateDriver && (
          <ReviewForm
            target={trip.driver}
            trip={trip}
            author={user}
            onSuccess={() => toast.success("Avis enregistré")}
            addReview={addReview}
          />
        )}

        {passengersToRate.map((booking) => (
          <ReviewForm
            key={booking.id}
            target={booking.passenger}
            trip={trip}
            author={user}
            onSuccess={() => toast.success("Avis enregistré")}
            addReview={addReview}
          />
        ))}

        {!canRateDriver && passengersToRate.length === 0 && (
          <Card className="border-border">
            <CardContent className="py-8 text-center">
              <p className="text-muted-foreground">
                Vous avez déjà noté tous les participants de ce trajet.
              </p>
              <Button asChild variant="outline" className="mt-4">
                <Link href={`/trajet/${trip.id}`}>Voir le trajet</Link>
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}

function ReviewForm({
  target,
  trip,
  author,
  onSuccess,
  addReview,
}: {
  target: User
  trip: Trip
  author: User
  onSuccess: () => void
  addReview: (
    author: User,
    target: User,
    trip: Trip,
    rating: number,
    comment: string
  ) => { id: string } | null
}) {
  const [rating, setRating] = useState(0)
  const [comment, setComment] = useState("")
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (rating < 1 || rating > 5) return
    const review = addReview(author, target, trip, rating, comment.trim() || "Sans commentaire.")
    if (review) {
      setSubmitted(true)
      onSuccess()
    }
  }

  if (submitted) return null

  return (
    <Card className="border-border">
      <CardHeader>
        <CardTitle className="flex items-center gap-3 text-lg">
          <Avatar className="h-10 w-10">
            <AvatarFallback className="bg-primary/10 text-primary text-sm">
              {getInitials(target.firstName, target.lastName)}
            </AvatarFallback>
          </Avatar>
          Noter {target.firstName} {target.lastName}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <Label id="rating-label" className="text-muted-foreground">Note (1 à 5 étoiles)</Label>
            <div className="mt-2 flex gap-1" role="group" aria-labelledby="rating-label" aria-describedby={rating < 1 ? "rating-hint" : undefined}>
              {[1, 2, 3, 4, 5].map((value) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => setRating(value)}
                  className="rounded p-1 transition-colors hover:opacity-80"
                  aria-label={`${value} étoiles`}
                >
                  <Star
                    className={`h-8 w-8 ${
                      value <= rating
                        ? "fill-accent text-accent"
                        : "text-border"
                    }`}
                  />
                </button>
              ))}
            </div>
            {rating < 1 && (
              <p id="rating-hint" className="mt-1 text-xs text-muted-foreground">
                Choisissez une note de 1 à 5.
              </p>
            )}
          </div>
          <div>
            <Label htmlFor="comment" className="text-muted-foreground">
              Commentaire (optionnel)
            </Label>
            <Textarea
              id="comment"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Comment s'est passé le trajet ?"
              className="mt-2 min-h-[80px]"
              rows={3}
            />
          </div>
          <Button type="submit" disabled={rating < 1}>
            Envoyer l&apos;avis
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
