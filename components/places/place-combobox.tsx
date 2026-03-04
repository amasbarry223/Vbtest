"use client"

import * as React from "react"
import { Check, ChevronsUpDown, MapPin } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import type { Place } from "@/lib/types"
import {
  searchPlaces,
  getPlace,
  type SearchPlacesOptions,
} from "@/lib/place-helpers"

export interface PlaceComboboxProps {
  value: string
  onValueChange: (placeId: string, place: Place | undefined) => void
  placeholder?: string
  className?: string
  triggerClassName?: string
  /** Exclure ces lieux (ex: lieu de départ quand on choisit la destination) */
  excludePlaceIds?: string[]
  /** Limiter quartiers/universités à une ville */
  cityId?: string
  /** Afficher uniquement certains types (ex: uniquement universités pour un filtre) */
  kinds?: Place["kind"][]
  /** Id pour accessibilité */
  id?: string
}

export function PlaceCombobox({
  value,
  onValueChange,
  placeholder = "Choisir un lieu...",
  className,
  triggerClassName,
  excludePlaceIds = [],
  cityId,
  kinds,
  id,
}: PlaceComboboxProps) {
  const [open, setOpen] = React.useState(false)
  const [query, setQuery] = React.useState("")

  const options: SearchPlacesOptions = {
    excludePlaceIds,
    cityId,
    kinds,
  }
  const places = searchPlaces(query, options)

  const cities = places.filter((p) => p.kind === "city")
  const districts = places.filter((p) => p.kind === "district")
  const universitiesPublic = places.filter(
    (p) => p.kind === "university" && p.sector === "public"
  )
  const universitiesPrivate = places.filter(
    (p) => p.kind === "university" && p.sector === "private"
  )

  // Ordre d'affichage : universités d'abord (logique centrée sur les universités du Mali), puis villes, puis quartiers

  const selectedPlace = value ? getPlace(value) : undefined

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          id={id}
          variant="outline"
          role="combobox"
          aria-expanded={open}
          aria-haspopup="listbox"
          className={cn("w-full justify-between font-normal", triggerClassName)}
        >
          <span className="flex items-center gap-2 truncate">
            <MapPin className="h-4 w-4 shrink-0 opacity-50" />
            {selectedPlace ? selectedPlace.label : placeholder}
          </span>
          <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent
        className={cn("w-[var(--radix-popover-trigger-width)] p-0", className)}
        align="start"
      >
        <Command
          shouldFilter={false}
          onValueChange={(v) => {
            const place = getPlace(v)
            if (place) {
              onValueChange(place.id, place)
              setOpen(false)
            }
          }}
        >
          <CommandInput
            placeholder="Rechercher université, ville, quartier..."
            aria-label={kinds?.includes("university") && kinds?.length === 1 ? "Rechercher une université" : "Rechercher un lieu"}
            value={query}
            onValueChange={setQuery}
          />
          <CommandList>
            <CommandEmpty>Aucun lieu trouvé.</CommandEmpty>
            {universitiesPublic.length > 0 && (
              <CommandGroup heading="Universités (public)">
                {universitiesPublic.map((place) => (
                  <CommandItem key={place.id} value={place.id}>
                    <Check
                      className={cn(
                        "mr-2 h-4 w-4",
                        value === place.id ? "opacity-100" : "opacity-0"
                      )}
                    />
                    {place.label}
                  </CommandItem>
                ))}
              </CommandGroup>
            )}
            {universitiesPrivate.length > 0 && (
              <CommandGroup heading="Universités (privé)">
                {universitiesPrivate.map((place) => (
                  <CommandItem key={place.id} value={place.id}>
                    <Check
                      className={cn(
                        "mr-2 h-4 w-4",
                        value === place.id ? "opacity-100" : "opacity-0"
                      )}
                    />
                    {place.label}
                  </CommandItem>
                ))}
              </CommandGroup>
            )}
            {cities.length > 0 && (
              <CommandGroup heading="Villes">
                {cities.map((place) => (
                  <CommandItem key={place.id} value={place.id}>
                    <Check
                      className={cn(
                        "mr-2 h-4 w-4",
                        value === place.id ? "opacity-100" : "opacity-0"
                      )}
                    />
                    {place.label}
                  </CommandItem>
                ))}
              </CommandGroup>
            )}
            {districts.length > 0 && (
              <CommandGroup heading="Quartiers">
                {districts.map((place) => (
                  <CommandItem key={place.id} value={place.id}>
                    <Check
                      className={cn(
                        "mr-2 h-4 w-4",
                        value === place.id ? "opacity-100" : "opacity-0"
                      )}
                    />
                    {place.label}
                  </CommandItem>
                ))}
              </CommandGroup>
            )}
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  )
}
