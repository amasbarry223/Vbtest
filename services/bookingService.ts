/**
 * Service réservations (mock) : logique métier extraite du store.
 */

import type { Trip, Booking, User } from "@/lib/types"
import { MOCK_BOOKINGS } from "@/lib/mock-data"

export type BookingStatus = "en_attente" | "confirme" | "refuse" | "annule"

type SetStateBookings = (updater: (prev: Booking[]) => Booking[]) => void
type SetStateTrips = (updater: (prev: Trip[]) => Trip[]) => void

function nextId(prefix: string, existing: { id: string }[]): string {
  const max = existing.reduce((acc, x) => {
    const n = parseInt(x.id.replace(prefix, ""), 10)
    return isNaN(n) ? acc : Math.max(acc, n)
  }, 0)
  return `${prefix}${max + 1}`
}

export function getBookingsForTrip(
  tripId: string,
  bookings: Booking[],
  trips: Trip[]
): Booking[] {
  const list = bookings.filter((b) => b.trip.id === tripId)
  const trip = trips.find((t) => t.id === tripId)
  if (!trip) return list
  return list.map((b) => ({ ...b, trip }))
}

export function getBookingsForUser(
  userId: string,
  bookings: Booking[],
  trips: Trip[]
): Booking[] {
  return bookings
    .filter((b) => b.passenger.id === userId || b.trip.driver.id === userId)
    .map((b) => {
      const t = trips.find((x) => x.id === b.trip.id)
      return t ? { ...b, trip: t } : b
    })
}

export function createBooking(
  tripId: string,
  passenger: User,
  trips: Trip[],
  bookings: Booking[],
  setBookings: SetStateBookings
): Booking | null {
  const trip = trips.find((t) => t.id === tripId)
  if (!trip || trip.seatsAvailable < 1) return null
  const already = bookings.some(
    (b) => b.trip.id === tripId && b.passenger.id === passenger.id
  )
  if (already) return null
  const id = nextId("b", bookings)
  const booking: Booking = {
    id,
    trip,
    passenger,
    status: "en_attente",
    bookedAt: new Date().toISOString(),
    seats: 1,
  }
  setBookings((prev) => [...prev, booking])
  return booking
}

export function setBookingStatus(
  bookingId: string,
  status: BookingStatus,
  bookings: Booking[],
  trips: Trip[],
  setBookings: SetStateBookings,
  setTrips: SetStateTrips
): void {
  const b = bookings.find((x) => x.id === bookingId)
  setBookings((prev) =>
    prev.map((x) => (x.id === bookingId ? { ...x, status } : x))
  )
  if (!b) return
  if (status === "confirme" && b.status === "en_attente") {
    setTrips((prev) =>
      prev.map((t) =>
        t.id === b.trip.id
          ? {
              ...t,
              seatsAvailable: t.seatsAvailable - 1,
              passengers: [...t.passengers, b.passenger],
            }
          : t
      )
    )
  }
  if ((status === "refuse" || status === "annule") && b.status === "confirme") {
    setTrips((prev) =>
      prev.map((t) =>
        t.id === b.trip.id
          ? {
              ...t,
              seatsAvailable: t.seatsAvailable + 1,
              passengers: t.passengers.filter((p) => p.id !== b.passenger.id),
            }
          : t
      )
    )
  }
}

export function getInitialBookings(): Booking[] {
  return [...MOCK_BOOKINGS]
}
