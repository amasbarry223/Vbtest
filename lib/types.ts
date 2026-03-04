// ============================================================
// Blasira - Type Definitions
// ============================================================

export type VehicleType = "voiture" | "moto"

export type PlaceKind = "city" | "district" | "university" | "landmark"
export type UniversitySector = "public" | "private"

export interface Place {
  id: string
  label: string
  kind: PlaceKind
  cityId?: string
  sector?: UniversitySector
  synonyms?: string[]
}

export type TripStatus = "actif" | "complet" | "annule" | "termine"

export type UserRole = "passager" | "conducteur" | "admin"

export type BadgeType = "etudiant_verifie" | "conducteur_confirme" | "nouveau"

export type IncidentStatus = "en_attente" | "en_cours" | "resolu" | "rejete"

export interface User {
  id: string
  firstName: string
  lastName: string
  email: string
  phone: string
  avatar: string
  university?: string
  bio?: string
  role: UserRole
  badge: BadgeType
  rating: number
  totalTrips: number
  memberSince: string
  isVerified: boolean
}

export interface Trip {
  id: string
  driver: User
  departure: string
  destination: string
  departurePlaceId?: string
  destinationPlaceId?: string
  /** Position GPS exacte du départ (géolocalisation). */
  departureLat?: number
  departureLng?: number
  /** Libellé d'affichage pour le départ (ex. "Ma position", adresse). */
  departureLabel?: string
  departureDetail?: string
  destinationDetail?: string
  date: string
  time: string
  price: number
  seats: number
  seatsAvailable: number
  vehicleType: VehicleType
  vehicleName?: string
  status: TripStatus
  description?: string
  passengers: User[]
  createdAt: string
}

export interface Booking {
  id: string
  trip: Trip
  passenger: User
  status: "en_attente" | "confirme" | "refuse" | "annule"
  bookedAt: string
  seats: number
}

export interface Review {
  id: string
  author: User
  target: User
  trip: Trip
  rating: number
  comment: string
  createdAt: string
}

export interface Message {
  id: string
  sender: User
  receiver: User
  content: string
  timestamp: string
  isRead: boolean
}

export interface Conversation {
  id: string
  participants: User[]
  lastMessage: Message
  unreadCount: number
  trip?: Trip
}

export interface Incident {
  id: string
  reporter: User
  reported: User
  trip?: Trip
  reason: string
  description: string
  status: IncidentStatus
  createdAt: string
}

export interface DashboardStats {
  totalUsers: number
  activeUsers: number
  totalTrips: number
  activeTrips: number
  totalBookings: number
  totalRevenue: number
  newUsersThisMonth: number
  tripsThisMonth: number
}

export interface SearchFilters {
  departure: string
  destination: string
  departurePlaceId?: string
  destinationPlaceId?: string
  /** Recherche "Départ près de moi" (géoloc + rayon). */
  nearMe?: boolean
  userLat?: number
  userLng?: number
  radiusKm?: number
  date: string
  passengers: number
  vehicleType?: VehicleType
  maxPrice?: number
  university?: string
  universityPlaceId?: string
}
