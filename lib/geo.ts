// ============================================================
// Blasira - Helpers géo (distance Haversine)
// ============================================================

/**
 * Rayon de la Terre en km (approximation).
 */
const EARTH_RADIUS_KM = 6371

/**
 * Calcule la distance en km entre deux points GPS (formule de Haversine).
 */
export function distanceKm(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const dLat = toRad(lat2 - lat1)
  const dLon = toRad(lon2 - lon1)
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) *
      Math.cos(toRad(lat2)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2)
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
  return EARTH_RADIUS_KM * c
}

function toRad(deg: number): number {
  return (deg * Math.PI) / 180
}
