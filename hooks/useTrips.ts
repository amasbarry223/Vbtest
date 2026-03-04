"use client"

import { useBlasiraStore } from "@/contexts/BlasiraStoreContext"
import type { Trip } from "@/lib/types"
import type { TripCreateInput } from "@/services/tripService"

/**
 * Hook trajets : API trajets uniquement (délégation au store).
 * Phase 3+ : peut basculer sur tripService + état local.
 */
export function useTrips() {
  const store = useBlasiraStore()
  return {
    trips: store.trips,
    getTripById: store.getTripById,
    getTripsForDriver: store.getTripsForDriver,
    createTrip: store.createTrip as (data: TripCreateInput) => Trip,
    updateTrip: store.updateTrip,
    deleteTrip: store.deleteTrip,
    cancelTrip: store.cancelTrip,
  }
}
