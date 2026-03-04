/**
 * Service trajets (mock) : logique métier extraite du store.
 * Pour l'instant lit/écrit via les state/setters passés (même source que BlasiraStore).
 * Phase 4 : bascule vers api.request() avec conservation des signatures.
 */

import type { Trip, Booking, User } from "@/lib/types"
import { MOCK_TRIPS } from "@/lib/mock-data"

export interface TripCreateInput {
  driver: User
  departure: string
  destination: string
  departurePlaceId?: string
  destinationPlaceId?: string
  departureLat?: number
  departureLng?: number
  departureLabel?: string
  departureDetail?: string
  destinationDetail?: string
  date: string
  time: string
  price: number
  seats: number
  vehicleType: "voiture" | "moto"
  vehicleName?: string
  description?: string
}

type SetStateTrips = (updater: (prev: Trip[]) => Trip[]) => void
type SetStateBookings = (updater: (prev: Booking[]) => Booking[]) => void

function nextId(prefix: string, existing: { id: string }[]): string {
  const max = existing.reduce((acc, x) => {
    const n = parseInt(x.id.replace(prefix, ""), 10)
    return isNaN(n) ? acc : Math.max(acc, n)
  }, 0)
  return `${prefix}${max + 1}`
}

/** Lecture : retourne la liste des trajets (pour cohérence avec le store). */
export function getTrips(trips: Trip[]): Trip[] {
  return trips
}

/** Lecture : trajet par id. */
export function getTripById(trips: Trip[], id: string): Trip | undefined {
  return trips.find((t) => t.id === id)
}

/** Lecture : trajets d'un conducteur. */
export function getTripsForDriver(trips: Trip[], driverId: string): Trip[] {
  return trips.filter((t) => t.driver.id === driverId)
}

/** Création : ajoute un trajet et appelle setTrips. */
export function createTrip(
  data: TripCreateInput,
  trips: Trip[],
  setTrips: SetStateTrips
): Trip {
  const id = nextId("t", trips)
  const trip: Trip = {
    id,
    driver: data.driver,
    departure: data.departure,
    destination: data.destination,
    departurePlaceId: data.departurePlaceId,
    destinationPlaceId: data.destinationPlaceId,
    departureLat: data.departureLat,
    departureLng: data.departureLng,
    departureLabel: data.departureLabel,
    departureDetail: data.departureDetail,
    destinationDetail: data.destinationDetail,
    date: data.date,
    time: data.time,
    price: data.price,
    seats: data.seats,
    seatsAvailable: data.seats,
    vehicleType: data.vehicleType,
    vehicleName: data.vehicleName,
    status: "actif",
    description: data.description,
    passengers: [],
    createdAt: new Date().toISOString().slice(0, 10),
  }
  setTrips((prev) => [...prev, trip])
  return trip
}

/** Mise à jour partielle. */
export function updateTrip(
  id: string,
  data: Partial<Trip>,
  setTrips: SetStateTrips
): void {
  setTrips((prev) =>
    prev.map((t) => (t.id === id ? { ...t, ...data } : t))
  )
}

/** Suppression si aucune réservation confirmée. */
export function deleteTrip(
  id: string,
  trips: Trip[],
  bookings: Booking[],
  setTrips: SetStateTrips,
  setBookings: SetStateBookings
): boolean {
  const hasConfirmed = bookings.some(
    (b) => b.trip.id === id && b.status === "confirme"
  )
  if (hasConfirmed) return false
  setTrips((prev) => prev.filter((t) => t.id !== id))
  setBookings((prev) => prev.filter((b) => b.trip.id !== id))
  return true
}

/** Annulation du trajet et des réservations associées. */
export function cancelTrip(
  id: string,
  trips: Trip[],
  bookings: Booking[],
  setTrips: SetStateTrips,
  setBookings: SetStateBookings
): void {
  const trip = trips.find((t) => t.id === id)
  const confirmedForTrip = bookings.filter(
    (b) => b.trip.id === id && b.status === "confirme"
  )
  setBookings((prev) =>
    prev.map((b) =>
      b.trip.id === id && (b.status === "en_attente" || b.status === "confirme")
        ? { ...b, status: "annule" as const }
        : b
    )
  )
  setTrips((prev) =>
    prev.map((t) => {
      if (t.id !== id) return t
      return {
        ...t,
        status: "annule" as const,
        seatsAvailable: t.seatsAvailable + (trip ? confirmedForTrip.length : 0),
        passengers: t.passengers.filter(
          (p) => !confirmedForTrip.some((b) => b.passenger.id === p.id)
        ),
      }
    })
  )
}

/** Données initiales (pour hydratation du store si besoin). */
export function getInitialTrips(): Trip[] {
  return [...MOCK_TRIPS]
}
