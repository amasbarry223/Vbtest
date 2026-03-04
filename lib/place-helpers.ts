// ============================================================
// Blasira - Helpers pour les lieux (recherche, label, filtres)
// ============================================================

import type { Place, PlaceKind, UniversitySector } from "./types"
import { MALI_PLACES } from "./places"

const PLACES_BY_ID = new Map<string, Place>(MALI_PLACES.map((p) => [p.id, p]))

function normalizeForSearch(s: string): string {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .replace(/\s+/g, " ")
    .trim()
}

function placeMatchesQuery(place: Place, queryNorm: string): boolean {
  if (!queryNorm) return true
  const labelNorm = normalizeForSearch(place.label)
  if (labelNorm.includes(queryNorm)) return true
  if (place.synonyms?.some((syn) => normalizeForSearch(syn).includes(queryNorm))) return true
  return false
}

export interface SearchPlacesOptions {
  kinds?: PlaceKind[]
  cityId?: string
  excludePlaceIds?: string[]
}

/**
 * Recherche de lieux par texte (label + synonymes), avec filtres optionnels.
 */
export function searchPlaces(
  query: string,
  options: SearchPlacesOptions = {}
): Place[] {
  const { kinds, cityId, excludePlaceIds = [] } = options
  const queryNorm = normalizeForSearch(query)
  const excludeSet = new Set(excludePlaceIds)

  return MALI_PLACES.filter((p) => {
    if (excludeSet.has(p.id)) return false
    if (kinds && kinds.length > 0 && !kinds.includes(p.kind)) return false
    if (cityId && p.cityId !== cityId && p.id !== cityId) return false
    return placeMatchesQuery(p, queryNorm)
  })
}

/**
 * Retourne le libellé d'affichage d'un lieu à partir de son id.
 */
export function getPlaceLabel(placeId: string | undefined): string {
  if (!placeId) return ""
  const place = PLACES_BY_ID.get(placeId)
  return place?.label ?? placeId
}

/**
 * Retourne le lieu pour un id.
 */
export function getPlace(placeId: string | undefined): Place | undefined {
  if (!placeId) return undefined
  return PLACES_BY_ID.get(placeId)
}

/**
 * Liste des lieux par type (city, district, university, landmark).
 */
export function getPlacesByKind(kind: PlaceKind): Place[] {
  return MALI_PLACES.filter((p) => p.kind === kind)
}

export interface GetUniversitiesOptions {
  cityId?: string
  sector?: UniversitySector
}

/**
 * Liste des universités, optionnellement filtrées par ville et/ou secteur.
 */
export function getUniversities(options: GetUniversitiesOptions = {}): Place[] {
  const { cityId, sector } = options
  return MALI_PLACES.filter((p) => {
    if (p.kind !== "university") return false
    if (cityId && p.cityId !== cityId) return false
    if (sector && p.sector !== sector) return false
    return true
  })
}

/**
 * Résout un ancien libellé (MALI_CITIES / MALI_UNIVERSITIES) vers un placeId.
 * Utilisé pour compatibilité URL et données existantes.
 */
export function resolvePlaceIdFromLegacyLabel(label: string): string | undefined {
  if (!label || typeof label !== "string") return undefined
  const norm = normalizeForSearch(label)
  const found = MALI_PLACES.find((p) => {
    if (normalizeForSearch(p.label) === norm) return true
    if (p.synonyms?.some((s) => normalizeForSearch(s) === norm)) return true
    if (p.label.toLowerCase() === label.toLowerCase()) return true
    return false
  })
  return found?.id
}

/**
 * Tous les lieux (pour listes complètes).
 */
export function getAllPlaces(): Place[] {
  return [...MALI_PLACES]
}
