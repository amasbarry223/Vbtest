/**
 * Service admin / stats (mock) : agrégations à partir des données du store.
 */

import type { Trip, Booking } from "@/lib/types"
import type { BadgeType } from "@/lib/types"

export interface AdminStats {
  totalUsers: number
  activeTrips: number
  totalTrips: number
  totalBookings: number
  totalRevenue: number
}

export function getAdminStats(
  trips: Trip[],
  bookings: Booking[]
): AdminStats {
  const activeTrips = trips.filter((t) => t.status === "actif").length
  const userIds = new Set<string>()
  trips.forEach((t) => userIds.add(t.driver.id))
  bookings.forEach((b) => {
    userIds.add(b.passenger.id)
    userIds.add(b.trip.driver.id)
  })
  let totalRevenue = 0
  trips.forEach((t) => {
    const confirmed = bookings.filter(
      (b) => b.trip.id === t.id && b.status === "confirme"
    ).length
    totalRevenue += t.price * confirmed
  })
  return {
    totalUsers: userIds.size,
    activeTrips,
    totalTrips: trips.length,
    totalBookings: bookings.length,
    totalRevenue,
  }
}

/** Résolution du badge effectif (override ou badge utilisateur). */
export function getEffectiveBadge(
  userId: string,
  badgeOverrides: Record<string, BadgeType>,
  getUser: (userId: string) => { badge: BadgeType } | undefined
): BadgeType {
  if (badgeOverrides[userId]) return badgeOverrides[userId]
  const u = getUser(userId)
  return u?.badge ?? "nouveau"
}
