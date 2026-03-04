// ============================================================
// Blasira - Mock Data for Frontend Development
// ============================================================

import type {
  User,
  Trip,
  Booking,
  Review,
  Conversation,
  Message,
  Incident,
  DashboardStats,
} from "./types"

// ---- Users ----
export const MOCK_USERS: User[] = [
  {
    id: "u1",
    firstName: "Amadou",
    lastName: "Diallo",
    email: "amadou.diallo@univ-bamako.ml",
    phone: "+223 76 12 34 56",
    avatar: "/avatars/amadou.jpg",
    university: "Universite de Bamako",
    bio: "Etudiant en informatique, je fais le trajet Bamako-Koulikoro tous les jours.",
    role: "conducteur",
    badge: "conducteur_confirme",
    rating: 4.8,
    totalTrips: 142,
    memberSince: "2024-03-15",
    isVerified: true,
  },
  {
    id: "u2",
    firstName: "Fatoumata",
    lastName: "Keita",
    email: "fatoumata.k@usttb.edu.ml",
    phone: "+223 65 98 76 54",
    avatar: "/avatars/fatoumata.jpg",
    university: "USTTB",
    bio: "Etudiante en medecine. Passagere reguliere sur Bamako.",
    role: "passager",
    badge: "etudiant_verifie",
    rating: 4.9,
    totalTrips: 67,
    memberSince: "2024-06-10",
    isVerified: true,
  },
  {
    id: "u3",
    firstName: "Ibrahim",
    lastName: "Traore",
    email: "ibrahim.t@iug.ml",
    phone: "+223 78 45 67 89",
    avatar: "/avatars/ibrahim.jpg",
    university: "IUG",
    bio: "Conducteur de moto, trajet quotidien Kalaban Coro - Centre-ville.",
    role: "conducteur",
    badge: "conducteur_confirme",
    rating: 4.6,
    totalTrips: 89,
    memberSince: "2024-01-20",
    isVerified: true,
  },
  {
    id: "u4",
    firstName: "Mariam",
    lastName: "Coulibaly",
    email: "mariam.c@gmail.com",
    phone: "+223 69 11 22 33",
    avatar: "/avatars/mariam.jpg",
    university: "Universite de Bamako",
    bio: "Nouvelle sur la plateforme, je cherche des trajets pour la fac.",
    role: "passager",
    badge: "nouveau",
    rating: 4.2,
    totalTrips: 5,
    memberSince: "2025-09-01",
    isVerified: false,
  },
  {
    id: "u5",
    firstName: "Ousmane",
    lastName: "Sangare",
    email: "ousmane.s@outlook.com",
    phone: "+223 77 33 44 55",
    avatar: "/avatars/ousmane.jpg",
    bio: "Particulier, je propose des trajets Bamako-Segou regulierement.",
    role: "conducteur",
    badge: "conducteur_confirme",
    rating: 4.7,
    totalTrips: 210,
    memberSince: "2023-11-05",
    isVerified: true,
  },
  {
    id: "u6",
    firstName: "Awa",
    lastName: "Sidibe",
    email: "awa.sidibe@univ-bamako.ml",
    phone: "+223 66 55 44 33",
    avatar: "/avatars/awa.jpg",
    university: "Universite de Bamako",
    bio: "Etudiante en droit, je cherche du covoiturage abordable.",
    role: "passager",
    badge: "etudiant_verifie",
    rating: 4.5,
    totalTrips: 32,
    memberSince: "2024-08-15",
    isVerified: true,
  },
]

export const CURRENT_USER = MOCK_USERS[0]

// ---- Trips ----
// Coordonnées approximatives (Bamako ~12.64,-8.00, Ségou ~13.43,-6.26, ACI 2000 ~12.58,-8.02, Kalaban ~12.52,-8.03)
export const MOCK_TRIPS: Trip[] = [
  {
    id: "t1",
    driver: MOCK_USERS[0],
    departure: "Bamako",
    destination: "USTTB (Université des Sciences, des Techniques et des Technologies de Bamako)",
    departurePlaceId: "place_bamako",
    destinationPlaceId: "place_usttb",
    departureLat: 12.62,
    departureLng: -8.05,
    departureLabel: "Gare routière de Sogoniko",
    departureDetail: "Gare routiere de Sogoniko",
    destinationDetail: "Campus USTTB",
    date: "2026-03-05",
    time: "07:30",
    price: 1500,
    seats: 3,
    seatsAvailable: 2,
    vehicleType: "voiture",
    vehicleName: "Toyota Corolla",
    status: "actif",
    description:
      "Depart ponctuel. Climatisation. Musique malienne en option !",
    passengers: [MOCK_USERS[1]],
    createdAt: "2026-03-01",
  },
  {
    id: "t2",
    driver: MOCK_USERS[2],
    departure: "Kalaban Coro",
    destination: "ULSHB (Université des Lettres et des Sciences Humaines de Bamako)",
    departurePlaceId: "place_kalaban_coro",
    destinationPlaceId: "place_ulshb",
    departureLat: 12.52,
    departureLng: -8.03,
    departureLabel: "Rond-point Kalaban",
    departureDetail: "Rond-point Kalaban",
    destinationDetail: "Campus FLSH",
    date: "2026-03-04",
    time: "06:45",
    price: 500,
    seats: 1,
    seatsAvailable: 1,
    vehicleType: "moto",
    vehicleName: "Jakarta 125",
    status: "actif",
    description: "Trajet rapide en moto. Casque fourni.",
    passengers: [],
    createdAt: "2026-03-01",
  },
  {
    id: "t3",
    driver: MOCK_USERS[4],
    departure: "Bamako",
    destination: "Université de Ségou",
    departurePlaceId: "place_bamako",
    destinationPlaceId: "place_univ_segou",
    departureLat: 12.64,
    departureLng: -8.0,
    departureLabel: "ACI 2000",
    departureDetail: "ACI 2000",
    destinationDetail: "Campus Université de Ségou",
    date: "2026-03-06",
    time: "08:00",
    price: 3500,
    seats: 4,
    seatsAvailable: 3,
    vehicleType: "voiture",
    vehicleName: "Renault Duster",
    status: "actif",
    description: "Voyage confortable. Arret possible a Fana.",
    passengers: [MOCK_USERS[5]],
    createdAt: "2026-03-02",
  },
  {
    id: "t4",
    driver: MOCK_USERS[0],
    departure: "Bamako",
    destination: "USTTB (Université des Sciences, des Techniques et des Technologies de Bamako)",
    departurePlaceId: "place_bamako",
    destinationPlaceId: "place_usttb",
    departureLat: 12.63,
    departureLng: -8.01,
    departureLabel: "Sogoniko",
    departureDetail: "Gare routiere de Sogoniko",
    destinationDetail: "Campus USTTB",
    date: "2026-03-07",
    time: "06:00",
    price: 800,
    seats: 3,
    seatsAvailable: 3,
    vehicleType: "voiture",
    vehicleName: "Toyota Corolla",
    status: "actif",
    description: "Trajet quotidien vers campus.",
    passengers: [],
    createdAt: "2026-03-02",
  },
  {
    id: "t5",
    driver: MOCK_USERS[2],
    departure: "ACI 2000",
    destination: "Université de Bamako",
    departurePlaceId: "place_aci2000",
    destinationPlaceId: "place_univ_bamako",
    departureLat: 12.58,
    departureLng: -8.02,
    departureLabel: "Pharmacie ACI",
    departureDetail: "Pharmacie ACI",
    destinationDetail: "Campus universitaire",
    date: "2026-03-04",
    time: "07:15",
    price: 300,
    seats: 1,
    seatsAvailable: 0,
    vehicleType: "moto",
    status: "complet",
    description: "Trajet direct campus. Casque fourni.",
    passengers: [MOCK_USERS[3]],
    createdAt: "2026-03-01",
  },
  {
    id: "t6",
    driver: MOCK_USERS[4],
    departure: "Bamako",
    destination: "IUG (Institut Universitaire de Gestion)",
    departurePlaceId: "place_bamako",
    destinationPlaceId: "place_iug",
    departureLat: 12.65,
    departureLng: -7.99,
    departureLabel: "Centre-ville",
    departureDetail: "Gare routiere de Sogoniko",
    destinationDetail: "Campus IUG",
    date: "2026-03-10",
    time: "05:30",
    price: 500,
    seats: 4,
    seatsAvailable: 4,
    vehicleType: "voiture",
    vehicleName: "Renault Duster",
    status: "actif",
    description: "Trajet vers IUG. Pauses possibles.",
    passengers: [],
    createdAt: "2026-03-03",
  },
]

// ---- Bookings ----
export const MOCK_BOOKINGS: Booking[] = [
  {
    id: "b1",
    trip: MOCK_TRIPS[0],
    passenger: MOCK_USERS[1],
    status: "confirme",
    bookedAt: "2026-03-01T10:30:00",
    seats: 1,
  },
  {
    id: "b2",
    trip: MOCK_TRIPS[2],
    passenger: MOCK_USERS[5],
    status: "confirme",
    bookedAt: "2026-03-02T14:00:00",
    seats: 1,
  },
  {
    id: "b3",
    trip: MOCK_TRIPS[4],
    passenger: MOCK_USERS[3],
    status: "en_attente",
    bookedAt: "2026-03-01T09:00:00",
    seats: 1,
  },
]

// ---- Reviews ----
export const MOCK_REVIEWS: Review[] = [
  {
    id: "r1",
    author: MOCK_USERS[1],
    target: MOCK_USERS[0],
    trip: MOCK_TRIPS[0],
    rating: 5,
    comment: "Excellent conducteur ! Ponctuel et tres agreable. La voiture etait propre et climatisee.",
    createdAt: "2026-02-28",
  },
  {
    id: "r2",
    author: MOCK_USERS[5],
    target: MOCK_USERS[4],
    trip: MOCK_TRIPS[2],
    rating: 4,
    comment: "Bon trajet, conducteur sympa. Un peu de retard au depart mais sinon RAS.",
    createdAt: "2026-02-25",
  },
  {
    id: "r3",
    author: MOCK_USERS[3],
    target: MOCK_USERS[2],
    trip: MOCK_TRIPS[4],
    rating: 5,
    comment: "Tres bien pour un trajet en moto. Casque propre, conduite prudente.",
    createdAt: "2026-02-20",
  },
  {
    id: "r4",
    author: MOCK_USERS[0],
    target: MOCK_USERS[1],
    trip: MOCK_TRIPS[0],
    rating: 5,
    comment: "Passagere ponctuelle et tres sympathique. Recommandee !",
    createdAt: "2026-02-28",
  },
]

// ---- Messages & Conversations ----
const msg1: Message = {
  id: "m1",
  sender: MOCK_USERS[1],
  receiver: MOCK_USERS[0],
  content: "Bonjour Amadou ! Est-ce que le trajet de demain est toujours prevu ?",
  timestamp: "2026-03-03T08:30:00",
  isRead: true,
}

const msg2: Message = {
  id: "m2",
  sender: MOCK_USERS[0],
  receiver: MOCK_USERS[1],
  content: "Oui Fatoumata, depart a 7h30 comme prevu. Soyez a l'arret 10 min avant.",
  timestamp: "2026-03-03T08:35:00",
  isRead: true,
}

const msg3: Message = {
  id: "m3",
  sender: MOCK_USERS[1],
  receiver: MOCK_USERS[0],
  content: "Parfait, merci ! A demain alors.",
  timestamp: "2026-03-03T08:37:00",
  isRead: false,
}

const msg4: Message = {
  id: "m4",
  sender: MOCK_USERS[5],
  receiver: MOCK_USERS[0],
  content: "Bonjour, il reste de la place pour Segou ?",
  timestamp: "2026-03-03T10:00:00",
  isRead: false,
}

export const MOCK_MESSAGES: Message[] = [msg1, msg2, msg3, msg4]

export const MOCK_CONVERSATIONS: Conversation[] = [
  {
    id: "c1",
    participants: [MOCK_USERS[0], MOCK_USERS[1]],
    lastMessage: msg3,
    unreadCount: 1,
    trip: MOCK_TRIPS[0],
  },
  {
    id: "c2",
    participants: [MOCK_USERS[0], MOCK_USERS[5]],
    lastMessage: msg4,
    unreadCount: 1,
    trip: MOCK_TRIPS[2],
  },
]

// ---- Incidents ----
export const MOCK_INCIDENTS: Incident[] = [
  {
    id: "i1",
    reporter: MOCK_USERS[3],
    reported: MOCK_USERS[2],
    trip: MOCK_TRIPS[4],
    reason: "Conduite dangereuse",
    description: "Le conducteur roulait trop vite dans les rues de Bamako.",
    status: "en_attente",
    createdAt: "2026-03-01",
  },
  {
    id: "i2",
    reporter: MOCK_USERS[5],
    reported: MOCK_USERS[4],
    trip: MOCK_TRIPS[2],
    reason: "Retard important",
    description: "Plus de 45 minutes de retard sans prevenir.",
    status: "en_cours",
    createdAt: "2026-02-28",
  },
  {
    id: "i3",
    reporter: MOCK_USERS[1],
    reported: MOCK_USERS[0],
    reason: "Vehicule non conforme",
    description: "La climatisation ne fonctionnait pas alors qu'elle etait annoncee.",
    status: "resolu",
    createdAt: "2026-02-15",
  },
]

// ---- Dashboard Stats ----
export const MOCK_DASHBOARD_STATS: DashboardStats = {
  totalUsers: 2847,
  activeUsers: 1203,
  totalTrips: 8456,
  activeTrips: 342,
  totalBookings: 15230,
  totalRevenue: 4520000,
  newUsersThisMonth: 187,
  tripsThisMonth: 1024,
}

// ---- Popular Routes ----
export const POPULAR_ROUTES = [
  { departurePlaceId: "place_bamako", destinationPlaceId: "place_koulikoro", price: 1500, count: 234 },
  { departurePlaceId: "place_bamako", destinationPlaceId: "place_segou", price: 3500, count: 189 },
  { departurePlaceId: "place_bamako", destinationPlaceId: "place_sikasso", price: 5000, count: 156 },
  { departurePlaceId: "place_bamako", destinationPlaceId: "place_mopti", price: 7500, count: 98 },
  { departurePlaceId: "place_kalaban_coro", destinationPlaceId: "place_centre_ville_bamako", price: 500, count: 412 },
  { departurePlaceId: "place_aci2000", destinationPlaceId: "place_univ_bamako", price: 300, count: 567 },
]

// ---- Cities (legacy: dérivées du référentiel places) ----
import { getAllPlaces, getUniversities } from "./place-helpers"

export const MALI_CITIES: string[] = getAllPlaces()
  .filter((p) => p.kind === "city" || p.kind === "district")
  .map((p) => p.label)

// ---- Universities (legacy: dérivées du référentiel places) ----
export const MALI_UNIVERSITIES: string[] = getUniversities().map((u) => u.label)
