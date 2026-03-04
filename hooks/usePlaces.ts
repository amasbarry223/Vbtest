"use client"

import { searchPlaces, getPlaceLabel, getUniversities } from "@/lib/place-helpers"

/**
 * Hook lieux : délégation à place-helpers (pas de state global).
 */
export function usePlaces() {
  return {
    searchPlaces,
    getPlaceLabel,
    getUniversities,
  }
}
