"use client"

import { useBlasiraStore } from "@/contexts/BlasiraStoreContext"
import type { User } from "@/lib/types"

type BookingStatus = "en_attente" | "confirme" | "refuse" | "annule"

/**
 * Hook réservations : API réservations uniquement (délégation au store).
 */
export function useBookings() {
  const store = useBlasiraStore()
  return {
    bookings: store.bookings,
    getBookingsForTrip: store.getBookingsForTrip,
    getBookingsForUser: store.getBookingsForUser,
    createBooking: (tripId: string, passenger: User) =>
      store.createBooking(tripId, passenger),
    setBookingStatus: (bookingId: string, status: BookingStatus) =>
      store.setBookingStatus(bookingId, status),
  }
}
