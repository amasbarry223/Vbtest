"use client"

import React, { createContext, useCallback, useContext, useMemo, useState } from "react"
import type { Trip, Booking, User, Review, Message, Conversation } from "@/lib/types"
import type { BadgeType } from "@/lib/types"
import {
  MOCK_TRIPS,
  MOCK_BOOKINGS,
  MOCK_REVIEWS,
  MOCK_MESSAGES,
  MOCK_USERS,
} from "@/lib/mock-data"
type BookingStatus = "en_attente" | "confirme" | "refuse" | "annule"
type TripStatus = "actif" | "complet" | "annule" | "termine"

interface TripCreateInput {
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

interface BlasiraStoreValue {
  trips: Trip[]
  bookings: Booking[]
  getTripById: (id: string) => Trip | undefined
  getBookingsForTrip: (tripId: string) => Booking[]
  getBookingsForUser: (userId: string) => Booking[]
  getTripsForDriver: (driverId: string) => Trip[]
  createTrip: (data: TripCreateInput) => Trip
  updateTrip: (id: string, data: Partial<Trip>) => void
  deleteTrip: (id: string) => boolean
  cancelTrip: (id: string) => void
  createBooking: (tripId: string, passenger: User) => Booking | null
  setBookingStatus: (bookingId: string, status: BookingStatus) => void
  reviews: Review[]
  addReview: (author: User, target: User, trip: Trip, rating: number, comment: string) => Review | null
  getReviewsForTrip: (tripId: string) => Review[]
  getReviewsForUser: (userId: string) => Review[]
  hasReviewed: (authorId: string, tripId: string, targetId: string) => boolean
  getConversations: (userId: string) => Conversation[]
  getMessages: (convId: string) => Message[]
  sendMessage: (sender: User, receiver: User, content: string) => Message
  markConversationAsRead: (convId: string, userId: string) => void
  getUser: (userId: string) => User | undefined
  getAdminStats: () => {
    totalUsers: number
    activeTrips: number
    totalTrips: number
    totalBookings: number
    totalRevenue: number
  }
  getEffectiveBadge: (userId: string) => BadgeType
  setUserBadge: (userId: string, badge: BadgeType) => void
}

const BlasiraStoreContext = createContext<BlasiraStoreValue | null>(null)

function nextId(prefix: string, existing: { id: string }[]): string {
  const max = existing.reduce((acc, x) => {
    const n = parseInt(x.id.replace(prefix, ""), 10)
    return isNaN(n) ? acc : Math.max(acc, n)
  }, 0)
  return `${prefix}${max + 1}`
}

export function BlasiraStoreProvider({ children }: { children: React.ReactNode }) {
  const [trips, setTrips] = useState<Trip[]>(() => [...MOCK_TRIPS])
  const [bookings, setBookings] = useState<Booking[]>(() => [...MOCK_BOOKINGS])
  const [reviews, setReviews] = useState<Review[]>(() => [...MOCK_REVIEWS])
  const [messages, setMessages] = useState<Message[]>(() => [...MOCK_MESSAGES])
  const [badgeOverrides, setBadgeOverrides] = useState<Record<string, BadgeType>>({})

  const getTripById = useCallback(
    (id: string) => trips.find((t) => t.id === id),
    [trips]
  )

  const getBookingsForTrip = useCallback(
    (tripId: string) => {
      const list = bookings.filter((b) => b.trip.id === tripId)
      const trip = trips.find((t) => t.id === tripId)
      if (!trip) return list
      return list.map((b) => ({ ...b, trip }))
    },
    [bookings, trips]
  )

  const getBookingsForUser = useCallback(
    (userId: string) => {
      return bookings
        .filter(
          (b) => b.passenger.id === userId || b.trip.driver.id === userId
        )
        .map((b) => {
          const t = trips.find((x) => x.id === b.trip.id)
          return t ? { ...b, trip: t } : b
        })
    },
    [bookings, trips]
  )

  const getTripsForDriver = useCallback(
    (driverId: string) => trips.filter((t) => t.driver.id === driverId),
    [trips]
  )

  const createTrip = useCallback((data: TripCreateInput): Trip => {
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
  }, [trips])

  const updateTrip = useCallback((id: string, data: Partial<Trip>) => {
    setTrips((prev) =>
      prev.map((t) => (t.id === id ? { ...t, ...data } : t))
    )
  }, [])

  const deleteTrip = useCallback((id: string): boolean => {
    const hasConfirmed = bookings.some(
      (b) => b.trip.id === id && b.status === "confirme"
    )
    if (hasConfirmed) return false
    setTrips((prev) => prev.filter((t) => t.id !== id))
    setBookings((prev) => prev.filter((b) => b.trip.id !== id))
    return true
  }, [bookings])

  /** Annule le trajet (statut annulé) et toutes les réservations associées. Notification implicite aux passagers (toast côté UI). */
  const cancelTrip = useCallback((id: string) => {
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
  }, [bookings, trips])

  const createBooking = useCallback(
    (tripId: string, passenger: User): Booking | null => {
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
    },
    [trips, bookings]
  )

  const setBookingStatus = useCallback(
    (bookingId: string, status: BookingStatus) => {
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
      if ((status === "refuse" || status === "annule") && b.status === "en_attente") {
        // no seat change
      }
    },
    [bookings]
  )

  const getReviewsForTrip = useCallback(
    (tripId: string): Review[] => {
      const trip = trips.find((t) => t.id === tripId)
      return reviews
        .filter((r) => r.trip.id === tripId)
        .map((r) => ({ ...r, trip: trip ?? r.trip }))
    },
    [reviews, trips]
  )

  const getReviewsForUser = useCallback(
    (userId: string): Review[] => {
      return reviews
        .filter((r) => r.target.id === userId)
        .map((r) => {
          const trip = trips.find((t) => t.id === r.trip.id)
          return { ...r, trip: trip ?? r.trip }
        })
    },
    [reviews, trips]
  )

  const hasReviewed = useCallback(
    (authorId: string, tripId: string, targetId: string): boolean =>
      reviews.some(
        (r) =>
          r.author.id === authorId &&
          r.trip.id === tripId &&
          r.target.id === targetId
      ),
    [reviews]
  )

  const addReview = useCallback(
    (
      author: User,
      target: User,
      trip: Trip,
      rating: number,
      comment: string
    ): Review | null => {
      if (hasReviewed(author.id, trip.id, target.id)) return null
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
    },
    [reviews, hasReviewed]
  )

  function getConversationId(userId1: string, userId2: string): string {
    return `c_${[userId1, userId2].sort().join("_")}`
  }

  const getConversations = useCallback(
    (userId: string): Conversation[] => {
      const byOther = new Map<
        string,
        { otherUser: User; messages: Message[] }
      >()
      for (const m of messages) {
        if (m.sender.id !== userId && m.receiver.id !== userId) continue
        const otherId = m.sender.id === userId ? m.receiver.id : m.sender.id
        const otherUser = m.sender.id === userId ? m.receiver : m.sender
        if (!byOther.has(otherId)) {
          byOther.set(otherId, { otherUser, messages: [] })
        }
        byOther.get(otherId)!.messages.push(m)
      }
      return Array.from(byOther.entries()).map(([otherId, { otherUser, messages: msgs }]) => {
        const sorted = [...msgs].sort(
          (a, b) =>
            new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime()
        )
        const lastMessage = sorted[sorted.length - 1]
        const unreadCount = msgs.filter(
          (m) => m.receiver.id === userId && !m.isRead
        ).length
        return {
          id: getConversationId(userId, otherId),
          participants: [otherUser],
          lastMessage,
          unreadCount,
        } as Conversation
      }).sort(
        (a, b) =>
          new Date(b.lastMessage.timestamp).getTime() -
          new Date(a.lastMessage.timestamp).getTime()
      )
    },
    [messages]
  )

  const getMessages = useCallback(
    (convId: string): Message[] => {
      if (!convId.startsWith("c_")) return []
      const parts = convId.slice(2).split("_")
      if (parts.length < 2) return []
      const [id1, id2] = parts
      return messages
        .filter(
          (m) =>
            (m.sender.id === id1 && m.receiver.id === id2) ||
            (m.sender.id === id2 && m.receiver.id === id1)
        )
        .sort(
          (a, b) =>
            new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime()
        )
    },
    [messages]
  )

  const sendMessage = useCallback(
    (sender: User, receiver: User, content: string): Message => {
      const id = nextId("m", messages)
      const message: Message = {
        id,
        sender,
        receiver,
        content: content.trim(),
        timestamp: new Date().toISOString(),
        isRead: false,
      }
      setMessages((prev) => [...prev, message])
      return message
    },
    [messages]
  )

  const markConversationAsRead = useCallback(
    (convId: string, userId: string) => {
      const msgs = getMessages(convId)
      const toMark = msgs.filter((m) => m.receiver.id === userId && !m.isRead)
      if (toMark.length === 0) return
      const ids = new Set(toMark.map((m) => m.id))
      setMessages((prev) =>
        prev.map((m) => (ids.has(m.id) ? { ...m, isRead: true } : m))
      )
    },
    [getMessages]
  )

  const getUser = useCallback(
    (userId: string): User | undefined => {
      const byId = new Map<string, User>()
      MOCK_USERS.forEach((u) => byId.set(u.id, u))
      trips.forEach((t) => {
        byId.set(t.driver.id, t.driver)
        t.passengers.forEach((p) => byId.set(p.id, p))
      })
      bookings.forEach((b) => {
        byId.set(b.passenger.id, b.passenger)
        byId.set(b.trip.driver.id, b.trip.driver)
      })
      messages.forEach((m) => {
        byId.set(m.sender.id, m.sender)
        byId.set(m.receiver.id, m.receiver)
      })
      return byId.get(userId)
    },
    [trips, bookings, messages]
  )

  const getAdminStats = useCallback(() => {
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
  }, [trips, bookings])

  const getEffectiveBadge = useCallback(
    (userId: string): BadgeType => {
      if (badgeOverrides[userId]) return badgeOverrides[userId]
      const u = getUser(userId)
      return u?.badge ?? "nouveau"
    },
    [badgeOverrides, getUser]
  )

  const setUserBadge = useCallback((userId: string, badge: BadgeType) => {
    setBadgeOverrides((prev) => ({ ...prev, [userId]: badge }))
  }, [])

  const value = useMemo<BlasiraStoreValue>(
    () => ({
      trips,
      bookings,
      getTripById,
      getBookingsForTrip,
      getBookingsForUser,
      getTripsForDriver,
      createTrip,
      updateTrip,
      deleteTrip,
      cancelTrip,
      createBooking,
      setBookingStatus,
      reviews,
      addReview,
      getReviewsForTrip,
      getReviewsForUser,
      hasReviewed,
      getConversations,
      getMessages,
      sendMessage,
      markConversationAsRead,
      getUser,
      getAdminStats,
      getEffectiveBadge,
      setUserBadge,
    }),
    [
      trips,
      bookings,
      getTripById,
      getBookingsForTrip,
      getBookingsForUser,
      getTripsForDriver,
      createTrip,
      updateTrip,
      deleteTrip,
      cancelTrip,
      createBooking,
      setBookingStatus,
      reviews,
      addReview,
      getReviewsForTrip,
      getReviewsForUser,
      hasReviewed,
      getConversations,
      getMessages,
      sendMessage,
      markConversationAsRead,
      getUser,
      getAdminStats,
      getEffectiveBadge,
      setUserBadge,
    ]
  )

  return (
    <BlasiraStoreContext.Provider value={value}>
      {children}
    </BlasiraStoreContext.Provider>
  )
}

export function useBlasiraStore(): BlasiraStoreValue {
  const ctx = useContext(BlasiraStoreContext)
  if (!ctx) {
    throw new Error("useBlasiraStore must be used within BlasiraStoreProvider")
  }
  return ctx
}
