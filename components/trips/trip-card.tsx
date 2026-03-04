"use client"

import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { MapPin, Clock, Users, Star, Car, Bike, ArrowRight } from "lucide-react"
import type { Trip } from "@/lib/types"
import { formatPrice, formatDate, formatTime, getInitials, getBadgeLabel, getStatusInfo } from "@/lib/helpers"
import { getPlaceLabel } from "@/lib/place-helpers"
import { useBlasiraStore } from "@/contexts/BlasiraStoreContext"

function getDepartureDisplayLabel(trip: Trip): string {
  if (trip.departureLat != null && trip.departureLng != null) {
    return trip.departureLabel ?? `Position (${trip.departureLat.toFixed(4)}, ${trip.departureLng.toFixed(4)})`
  }
  return getPlaceLabel(trip.departurePlaceId) || trip.departure
}

interface TripCardProps {
  trip: Trip
}

export function TripCard({ trip }: TripCardProps) {
  const { getEffectiveBadge } = useBlasiraStore()
  const statusInfo = getStatusInfo(trip.status)
  const departureLabel = getDepartureDisplayLabel(trip)
  const destinationLabel = getPlaceLabel(trip.destinationPlaceId) || trip.destination
  const driverBadge = getEffectiveBadge(trip.driver.id)

  return (
    <Link href={`/trajet/${trip.id}`}>
      <Card className="group cursor-pointer border-border transition-all hover:border-primary/30 hover:shadow-lg">
        <CardContent className="p-5">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            {/* Left - Driver & Route */}
            <div className="flex flex-1 flex-col gap-3">
              {/* Route */}
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 text-lg font-semibold text-foreground">
                  <MapPin className="h-4 w-4 text-primary" />
                  <span>{departureLabel}</span>
                </div>
                <ArrowRight className="h-4 w-4 text-muted-foreground" />
                <div className="flex items-center gap-2 text-lg font-semibold text-foreground">
                  <MapPin className="h-4 w-4 text-destructive" />
                  <span>{destinationLabel}</span>
                </div>
              </div>

              {/* Details */}
              <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" />
                  {formatDate(trip.date)} a {formatTime(trip.time)}
                </span>
                <span className="flex items-center gap-1">
                  <Users className="h-3.5 w-3.5" />
                  {trip.seatsAvailable} place{trip.seatsAvailable > 1 ? "s" : ""} disponible{trip.seatsAvailable > 1 ? "s" : ""}
                </span>
                <Badge variant="outline" className="gap-1 text-xs">
                  {trip.vehicleType === "moto" ? (
                    <Bike className="h-3 w-3" />
                  ) : (
                    <Car className="h-3 w-3" />
                  )}
                  {trip.vehicleType === "moto" ? "Moto" : "Voiture"}
                </Badge>
                <Badge variant={statusInfo.variant} className="text-xs">
                  {statusInfo.label}
                </Badge>
              </div>

              {/* Driver Info */}
              <div className="flex items-center gap-2">
                <Avatar className="h-8 w-8">
                  <AvatarFallback className="bg-primary/10 text-primary text-xs">
                    {getInitials(trip.driver.firstName, trip.driver.lastName)}
                  </AvatarFallback>
                </Avatar>
                <div className="flex flex-col">
                  <span className="text-sm font-medium text-foreground">
                    {trip.driver.firstName} {trip.driver.lastName.charAt(0)}.
                  </span>
                  <div className="flex items-center gap-1">
                    <Star className="h-3 w-3 fill-accent text-accent" />
                    <span className="text-xs text-muted-foreground">
                      {trip.driver.rating} - {getBadgeLabel(driverBadge)}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right - Price & Action */}
            <div className="flex items-center gap-4 sm:flex-col sm:items-end">
              <p
                className="text-2xl font-bold text-primary"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                {formatPrice(trip.price)}
              </p>
              <p className="text-xs text-muted-foreground">par place</p>
              <Button
                variant="outline"
                size="sm"
                className="mt-1 gap-1 transition-colors group-hover:bg-primary group-hover:text-primary-foreground"
              >
                Voir le trajet
                <ArrowRight className="h-3.5 w-3.5" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}
