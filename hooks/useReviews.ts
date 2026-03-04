"use client"

import { useBlasiraStore } from "@/contexts/BlasiraStoreContext"
import type { Trip, User } from "@/lib/types"

/**
 * Hook avis : API reviews uniquement (délégation au store).
 */
export function useReviews() {
  const store = useBlasiraStore()
  return {
    reviews: store.reviews,
    getReviewsForTrip: store.getReviewsForTrip,
    getReviewsForUser: store.getReviewsForUser,
    hasReviewed: store.hasReviewed,
    addReview: (
      author: User,
      target: User,
      trip: Trip,
      rating: number,
      comment: string
    ) => store.addReview(author, target, trip, rating, comment),
  }
}
