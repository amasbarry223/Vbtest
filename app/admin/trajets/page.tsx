"use client"

import { useState, useMemo } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Card, CardContent } from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Search,
  MoreHorizontal,
  Car,
  Bike,
  MapPin,
  ArrowRight,
  Eye,
  XCircle,
  Users,
  Route,
} from "lucide-react"
import { useBlasiraStore } from "@/contexts/BlasiraStoreContext"
import {
  getInitials,
  formatDate,
  formatTime,
  formatPrice,
  getStatusInfo,
} from "@/lib/helpers"
import { getPlaceLabel } from "@/lib/place-helpers"
import { toast } from "sonner"

export default function AdminTripsPage() {
  const [search, setSearch] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [vehicleFilter, setVehicleFilter] = useState("all")
  const [cancelTripId, setCancelTripId] = useState<string | null>(null)
  const { trips, cancelTrip } = useBlasiraStore()

  const filteredTrips = useMemo(() => {
    let list = [...trips]
    if (search) {
      const q = search.toLowerCase()
      list = list.filter(
        (t) =>
          (t.departureLabel ?? t.departure).toLowerCase().includes(q) ||
          (getPlaceLabel(t.destinationPlaceId) ?? t.destination).toLowerCase().includes(q) ||
          t.driver.firstName.toLowerCase().includes(q) ||
          t.driver.lastName.toLowerCase().includes(q)
      )
    }
    if (statusFilter !== "all") {
      list = list.filter((t) => t.status === statusFilter)
    }
    if (vehicleFilter !== "all") {
      list = list.filter((t) => t.vehicleType === vehicleFilter)
    }
    return list
  }, [trips, search, statusFilter, vehicleFilter])

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1
          className="text-2xl font-bold text-foreground"
          style={{ fontFamily: "var(--font-heading)" }}
        >
          Gestion des trajets
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {filteredTrips.length} trajet{filteredTrips.length > 1 ? "s" : ""}
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Rechercher par ville ou conducteur..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-full sm:w-44">
            <SelectValue placeholder="Statut" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Tous les statuts</SelectItem>
            <SelectItem value="actif">Actif</SelectItem>
            <SelectItem value="complet">Complet</SelectItem>
            <SelectItem value="annule">Annulé</SelectItem>
            <SelectItem value="termine">Terminé</SelectItem>
          </SelectContent>
        </Select>
        <Select value={vehicleFilter} onValueChange={setVehicleFilter}>
          <SelectTrigger className="w-full sm:w-40">
            <SelectValue placeholder="Véhicule" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Tous</SelectItem>
            <SelectItem value="voiture">Voiture</SelectItem>
            <SelectItem value="moto">Moto</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Table */}
      <Card className="border-border">
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Trajet</TableHead>
                <TableHead className="hidden sm:table-cell">Conducteur</TableHead>
                <TableHead className="hidden md:table-cell">Date</TableHead>
                <TableHead className="hidden md:table-cell">Type</TableHead>
                <TableHead className="hidden lg:table-cell">Places</TableHead>
                <TableHead className="hidden sm:table-cell">Prix</TableHead>
                <TableHead>Statut</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredTrips.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={8} className="h-40 text-center">
                    <div className="flex flex-col items-center justify-center gap-2 text-muted-foreground">
                      <Route className="h-10 w-10 opacity-50" />
                      <p className="text-sm font-medium">Aucun trajet trouvé</p>
                      <p className="text-xs">
                        {search || statusFilter !== "all" || vehicleFilter !== "all"
                          ? "Modifiez les filtres pour afficher plus de résultats."
                          : "Aucun trajet publié pour le moment."}
                      </p>
                    </div>
                  </TableCell>
                </TableRow>
              ) : (
              filteredTrips.map((trip) => {
                const status = getStatusInfo(trip.status)
                return (
                  <TableRow key={trip.id}>
                    <TableCell>
                      <div className="flex items-center gap-1.5 text-sm">
                        <MapPin className="h-3 w-3 shrink-0 text-primary" />
                        <span className="font-medium text-foreground">
                          {trip.departureLabel ?? getPlaceLabel(trip.departurePlaceId) ?? trip.departure}
                        </span>
                        <ArrowRight className="h-3 w-3 shrink-0 text-muted-foreground" />
                        <span className="font-medium text-foreground">
                          {getPlaceLabel(trip.destinationPlaceId) ?? trip.destination}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell className="hidden sm:table-cell">
                      <div className="flex items-center gap-2">
                        <Avatar className="h-7 w-7">
                          <AvatarFallback className="bg-primary/10 text-primary text-[10px]">
                            {getInitials(
                              trip.driver.firstName,
                              trip.driver.lastName
                            )}
                          </AvatarFallback>
                        </Avatar>
                        <span className="text-sm">
                          {trip.driver.firstName}{" "}
                          {trip.driver.lastName.charAt(0)}.
                        </span>
                      </div>
                    </TableCell>
                    <TableCell className="hidden md:table-cell text-sm text-muted-foreground">
                      {formatDate(trip.date)} {formatTime(trip.time)}
                    </TableCell>
                    <TableCell className="hidden md:table-cell">
                      <Badge variant="outline" className="gap-1 text-xs">
                        {trip.vehicleType === "moto" ? (
                          <Bike className="h-3 w-3" />
                        ) : (
                          <Car className="h-3 w-3" />
                        )}
                        {trip.vehicleType === "moto" ? "Moto" : "Voiture"}
                      </Badge>
                    </TableCell>
                    <TableCell className="hidden lg:table-cell">
                      <div className="flex items-center gap-1 text-sm">
                        <Users className="h-3.5 w-3.5 text-muted-foreground" />
                        {trip.seatsAvailable}/{trip.seats}
                      </div>
                    </TableCell>
                    <TableCell className="hidden sm:table-cell text-sm font-medium text-primary">
                      {formatPrice(trip.price)}
                    </TableCell>
                    <TableCell>
                      <Badge variant={status.variant} className="text-xs">
                        {status.label}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <MoreHorizontal className="h-4 w-4" />
                            <span className="sr-only">Actions</span>
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem asChild>
                            <Link href={`/trajet/${trip.id}`} className="gap-2">
                              <Eye className="h-3.5 w-3.5" />
                              Voir les détails
                            </Link>
                          </DropdownMenuItem>
                          {trip.status !== "annule" && (
                            <DropdownMenuItem
                              className="gap-2 text-destructive focus:text-destructive"
                              onClick={() => setCancelTripId(trip.id)}
                            >
                              <XCircle className="h-3.5 w-3.5" />
                              Annuler le trajet
                            </DropdownMenuItem>
                          )}
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                )
              })
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <AlertDialog open={!!cancelTripId} onOpenChange={(open) => !open && setCancelTripId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Annuler ce trajet ?</AlertDialogTitle>
            <AlertDialogDescription>
              Le trajet sera marqué comme annulé. Les passagers ayant réservé pourront être notifiés.
              Cette action est réversible depuis la modération.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Annuler</AlertDialogCancel>
            <AlertDialogAction
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              onClick={() => {
                if (cancelTripId) {
                  cancelTrip(cancelTripId)
                  toast.success("Trajet annulé par la modération")
                  setCancelTripId(null)
                }
              }}
            >
              Confirmer l&apos;annulation
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
