"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { MapPin } from "lucide-react"

export type GeoErrorType = "refused" | "unavailable" | "error" | "unsupported"

export interface GeoPermissionMessageProps {
  errorType: GeoErrorType
  onRetry: () => void
  loading?: boolean
  compact?: boolean
}

export function GeoPermissionMessage({
  errorType,
  onRetry,
  loading = false,
  compact = false,
}: GeoPermissionMessageProps) {
  const textSize = compact ? "text-xs" : "text-sm"
  const boxClass = compact
    ? "rounded-md border border-amber-200 bg-amber-50 p-2 dark:border-amber-800 dark:bg-amber-950/50"
    : "rounded-md border border-amber-200 bg-amber-50 p-2 text-sm dark:border-amber-800 dark:bg-amber-950/50"

  if (errorType === "refused") {
    return (
      <div className={boxClass}>
        <p className={`flex items-center gap-2 font-medium text-amber-800 dark:text-amber-200 ${textSize}`}>
          <MapPin className="h-4 w-4 shrink-0" aria-hidden />
          Localisation non autorisée
        </p>
        {compact ? (
          <p className={`mt-1 text-amber-700 dark:text-amber-300 ${textSize}`}>
            Pour utiliser « Départ près de moi », autorisez l&apos;accès à votre position.
          </p>
        ) : (
          <>
            <p className={`mt-1 text-amber-700 dark:text-amber-300 ${textSize}`}>
              Pour utiliser « Départ près de moi », autorisez l&apos;accès à votre position.
            </p>
            <p className={`mt-2 text-amber-700 dark:text-amber-300 ${textSize}`}>
              <span className="font-medium">Comment faire :</span> cliquez sur l&apos;icône (cadenas ou position) à
              gauche de l&apos;URL, puis activez « Localisation ». Vous pouvez aussi passer par les
              paramètres de votre navigateur.
            </p>
            <Link
              href="/aide#localisation"
              className={`mt-2 inline-block ${textSize} text-amber-800 underline underline-offset-2 hover:text-amber-900 dark:text-amber-200 dark:hover:text-amber-100`}
            >
              Aide : autoriser la localisation
            </Link>
          </>
        )}
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="mt-2 border-amber-300 text-amber-800 hover:bg-amber-100 dark:border-amber-700 dark:text-amber-200 dark:hover:bg-amber-900/50"
          onClick={onRetry}
          disabled={loading}
        >
          {loading ? "Demande en cours…" : "Réessayer"}
        </Button>
      </div>
    )
  }

  if (errorType === "unavailable") {
    return (
      <div className={boxClass}>
        <p className={`font-medium text-amber-800 dark:text-amber-200 ${textSize}`}>
          Position indisponible
        </p>
        <p className={`mt-1 text-amber-700 dark:text-amber-300 ${textSize}`}>
          Vérifiez le GPS ou la connexion.
        </p>
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="mt-2"
          onClick={onRetry}
          disabled={loading}
        >
          {loading ? "Demande en cours…" : "Réessayer"}
        </Button>
      </div>
    )
  }

  if (errorType === "error") {
    return (
      <div className={boxClass}>
        <p className={`font-medium text-amber-800 dark:text-amber-200 ${textSize}`}>
          Impossible d&apos;obtenir la position
        </p>
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="mt-2"
          onClick={onRetry}
          disabled={loading}
        >
          {loading ? "Demande en cours…" : "Réessayer"}
        </Button>
      </div>
    )
  }

  // unsupported
  return (
    <div className={boxClass}>
      <p className={`text-amber-800 dark:text-amber-200 ${textSize}`}>
        La géolocalisation n&apos;est pas supportée par votre navigateur.
      </p>
    </div>
  )
}
