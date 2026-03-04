/**
 * Service avis / reviews (mock) : logique métier extraite du store.
 */

import type { Trip, Review, User } from "@/lib/types"
import { MOCK_REVIEWS } from "@/lib/mock-data"

type SetStateReviews = (updater: (prev: Review[]) => Review[]) => void

function nextId(prefix: string, existing: { id: string }[]): string {
  const max = existing.reduce((acc, x) => {
    const n = parseInt(x.id.replace(prefix, ""), 10)
    return isNaN(n) ? acc : Math.max(acc, n)
  }, 0)
  return `${prefix}${max + 1}`
}

export function getReviewsForTrip(
  tripId: string,
  reviews: Review[],
  trips: Trip[]
): Review[] {
  const trip = trips.find((t) => t.id === tripId)
  return reviews
    .filter((r) => r.trip.id === tripId)
    .map((r) => ({ ...r, trip: trip ?? r.trip }))
}

export function getReviewsForUser(
  userId: string,
  reviews: Review[],
  trips: Trip[]
): Review[] {
  return reviews
    .filter((r) => r.target.id === userId)
    .map((r) => {
      const trip = trips.find((t) => t.id === r.trip.id)
      return { ...r, trip: trip ?? r.trip }
    })
}

export function hasReviewed(
  authorId: string,
  tripId: string,
  targetId: string,
  reviews: Review[]
): boolean {
  return reviews.some(
    (r) =>
      r.author.id === authorId &&
      r.trip.id === tripId &&
      r.target.id === targetId
  )
}

export function addReview(
  author: User,
  target: User,
  trip: Trip,
  rating: number,
  comment: string,
  reviews: Review[],
  setReviews: SetStateReviews
): Review | null {
  if (hasReviewed(author.id, trip.id, target.id, reviews)) return null
  const id = nextId("r", reviews)
  const review: Review = {
    id,
    author,
    target,
    trip,
    rating,
    comment,
    createdAt: new Date().toISOString().slice(0, 10),
  }
  setReviews((prev) => [...prev, review])
  return review
}

export function getInitialReviews(): Review[] {
  return [...MOCK_REVIEWS]
}
