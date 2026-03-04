// ============================================================
// Blasira - Formatting & Utility Helpers
// ============================================================

import { format, formatDistanceToNow, parseISO } from "date-fns"
import { fr } from "date-fns/locale"

/** Format price in FCFA */
export function formatPrice(price: number): string {
  return new Intl.NumberFormat("fr-ML", {
    style: "decimal",
    maximumFractionDigits: 0,
  }).format(price) + " FCFA"
}

/** Format a date string to a readable French format */
export function formatDate(dateStr: string): string {
  return format(parseISO(dateStr), "d MMMM yyyy", { locale: fr })
}

/** Format a date string to a short format */
export function formatDateShort(dateStr: string): string {
  return format(parseISO(dateStr), "d MMM", { locale: fr })
}

/** Relative time from now */
export function timeAgo(dateStr: string): string {
  return formatDistanceToNow(parseISO(dateStr), { addSuffix: true, locale: fr })
}

/** Format time string */
export function formatTime(time: string): string {
  return time
}

/** Get initials from a name */
export function getInitials(firstName: string, lastName: string): string {
  return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase()
}

/** Generate star rating display data */
export function getStarRating(rating: number): { full: number; half: boolean; empty: number } {
  const full = Math.floor(rating)
  const half = rating % 1 >= 0.5
  const empty = 5 - full - (half ? 1 : 0)
  return { full, half, empty }
}

/** Get badge label in French */
export function getBadgeLabel(badge: string): string {
  const labels: Record<string, string> = {
    etudiant_verifie: "Étudiant vérifié",
    conducteur_confirme: "Conducteur confirmé",
    nouveau: "Nouveau membre",
  }
  return labels[badge] ?? badge
}

/** Get status label and color */
export function getStatusInfo(status: string): { label: string; variant: "default" | "secondary" | "destructive" | "outline" } {
  const map: Record<string, { label: string; variant: "default" | "secondary" | "destructive" | "outline" }> = {
    actif: { label: "Actif", variant: "default" },
    complet: { label: "Complet", variant: "secondary" },
    annule: { label: "Annulé", variant: "destructive" },
    termine: { label: "Terminé", variant: "outline" },
    en_attente: { label: "En attente", variant: "secondary" },
    confirme: { label: "Confirmé", variant: "default" },
    refuse: { label: "Refusé", variant: "destructive" },
    en_cours: { label: "En cours", variant: "secondary" },
    resolu: { label: "Résolu", variant: "default" },
    rejete: { label: "Rejeté", variant: "destructive" },
  }
  return map[status] ?? { label: status, variant: "outline" as const }
}

/** Trip has date (YYYY-MM-DD) and time (HH:mm or HH:mm:ss). Returns true if now + 24h <= departure. */
export function isAtLeast24hBeforeDeparture(trip: { date: string; time: string }): boolean {
  const [y, m, d] = trip.date.split("-").map(Number)
  const timePart = trip.time.slice(0, 5)
  const [hh, mm] = timePart.split(":").map(Number)
  const departure = new Date(y, m - 1, d, hh ?? 0, mm ?? 0, 0, 0)
  const now = new Date()
  const minDeparture = new Date(now.getTime() + 24 * 60 * 60 * 1000)
  return departure.getTime() >= minDeparture.getTime()
}
