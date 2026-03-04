"use client"

import { useBlasiraStore } from "@/contexts/BlasiraStoreContext"
import type { BadgeType } from "@/lib/types"

/**
 * Hook stats admin et badges (délégation au store).
 */
export function useAdminStats() {
  const store = useBlasiraStore()
  return {
    getAdminStats: store.getAdminStats,
    getEffectiveBadge: store.getEffectiveBadge,
    setUserBadge: store.setUserBadge,
    getUser: store.getUser,
  }
}
