"use client"

import { useState, useMemo } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"
import { Separator } from "@/components/ui/separator"
import {
  AlertTriangle,
  Search,
  MapPin,
  ArrowRight,
  Calendar,
  User,
  CheckCircle,
  XCircle,
  Clock,
} from "lucide-react"
import { MOCK_INCIDENTS } from "@/lib/mock-data"
import { getInitials, formatDate, getStatusInfo } from "@/lib/helpers"
import type { Incident } from "@/lib/types"
import { toast } from "sonner"

export default function AdminIncidentsPage() {
  const [search, setSearch] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [selectedIncident, setSelectedIncident] = useState<Incident | null>(null)

  const filteredIncidents = useMemo(() => {
    let incidents = [...MOCK_INCIDENTS]
    if (search) {
      const q = search.toLowerCase()
      incidents = incidents.filter(
        (i) =>
          i.reason.toLowerCase().includes(q) ||
          i.reporter.firstName.toLowerCase().includes(q) ||
          i.reported.firstName.toLowerCase().includes(q)
      )
    }
    if (statusFilter !== "all") {
      incidents = incidents.filter((i) => i.status === statusFilter)
    }
    return incidents
  }, [search, statusFilter])

  const statCounts = {
    total: MOCK_INCIDENTS.length,
    enAttente: MOCK_INCIDENTS.filter((i) => i.status === "en_attente").length,
    enCours: MOCK_INCIDENTS.filter((i) => i.status === "en_cours").length,
    resolu: MOCK_INCIDENTS.filter((i) => i.status === "resolu").length,
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1
          className="text-2xl font-bold text-foreground"
          style={{ fontFamily: "var(--font-heading)" }}
        >
          Gestion des incidents
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Signalements et litiges de la communauté
        </p>
      </div>

      {/* Stats */}
      <div className="grid gap-3 sm:grid-cols-4">
        <Card className="border-border">
          <CardContent className="flex items-center gap-3 p-4">
            <AlertTriangle className="h-8 w-8 text-muted-foreground" />
            <div>
              <p className="text-2xl font-bold text-foreground">{statCounts.total}</p>
              <p className="text-xs text-muted-foreground">Total</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-border">
          <CardContent className="flex items-center gap-3 p-4">
            <Clock className="h-8 w-8 text-accent" />
            <div>
              <p className="text-2xl font-bold text-foreground">{statCounts.enAttente}</p>
              <p className="text-xs text-muted-foreground">En attente</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-border">
          <CardContent className="flex items-center gap-3 p-4">
            <AlertTriangle className="h-8 w-8 text-primary" />
            <div>
              <p className="text-2xl font-bold text-foreground">{statCounts.enCours}</p>
              <p className="text-xs text-muted-foreground">En cours</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-border">
          <CardContent className="flex items-center gap-3 p-4">
            <CheckCircle className="h-8 w-8 text-success" />
            <div>
              <p className="text-2xl font-bold text-foreground">{statCounts.resolu}</p>
              <p className="text-xs text-muted-foreground">Résolus</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Rechercher un incident..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-full sm:w-48">
            <SelectValue placeholder="Statut" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Tous les statuts</SelectItem>
            <SelectItem value="en_attente">En attente</SelectItem>
            <SelectItem value="en_cours">En cours</SelectItem>
            <SelectItem value="resolu">Résolu</SelectItem>
            <SelectItem value="rejete">Rejeté</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Incident Cards */}
      <div className="flex flex-col gap-3">
        {filteredIncidents.map((incident) => {
          const status = getStatusInfo(incident.status)
          return (
            <Card
              key={incident.id}
              className="cursor-pointer border-border transition-all hover:border-primary/30 hover:shadow-md"
              onClick={() => setSelectedIncident(incident)}
            >
              <CardContent className="p-4">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <Badge variant={status.variant} className="text-xs">
                        {status.label}
                      </Badge>
                      <span className="text-sm font-semibold text-foreground">
                        {incident.reason}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-muted-foreground line-clamp-1">
                      {incident.description}
                    </p>
                    <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <User className="h-3 w-3" />
                        Signale par: {incident.reporter.firstName}{" "}
                        {incident.reporter.lastName.charAt(0)}.
                      </span>
                      <span className="flex items-center gap-1">
                        <AlertTriangle className="h-3 w-3" />
                        Concerne: {incident.reported.firstName}{" "}
                        {incident.reported.lastName.charAt(0)}.
                      </span>
                      {incident.trip && (
                        <span className="flex items-center gap-1">
                          <MapPin className="h-3 w-3" />
                          {incident.trip.departure} → {incident.trip.destination}
                        </span>
                      )}
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {formatDate(incident.createdAt)}
                      </span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    {incident.status === "en_attente" && (
                      <>
                        <Button
                          size="sm"
                          variant="outline"
                          className="gap-1 text-xs"
                          onClick={(e) => {
                            e.stopPropagation()
                            toast.success("Incident rejeté (simulation)")
                            setSelectedIncident(null)
                          }}
                        >
                          <XCircle className="h-3 w-3" />
                          Rejeter
                        </Button>
                        <Button
                          size="sm"
                          className="gap-1 text-xs"
                          onClick={(e) => {
                            e.stopPropagation()
                            toast.success("Incident pris en charge (simulation)")
                            setSelectedIncident(null)
                          }}
                        >
                          <CheckCircle className="h-3 w-3" />
                          Traiter
                        </Button>
                      </>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}

        {filteredIncidents.length === 0 && (
          <div className="py-12 text-center">
            <AlertTriangle className="mx-auto mb-4 h-12 w-12 text-muted-foreground/20" />
            <p className="text-muted-foreground">Aucun incident trouvé</p>
          </div>
        )}
      </div>

      {/* Incident Detail Dialog */}
      <Dialog
        open={!!selectedIncident}
        onOpenChange={() => setSelectedIncident(null)}
      >
        <DialogContent className="sm:max-w-lg">
          {selectedIncident && (
            <>
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-destructive" />
                  {selectedIncident.reason}
                </DialogTitle>
                <DialogDescription>
                  Incident #{selectedIncident.id} - {formatDate(selectedIncident.createdAt)}
                </DialogDescription>
              </DialogHeader>

              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-2">
                  <Badge
                    variant={getStatusInfo(selectedIncident.status).variant}
                  >
                    {getStatusInfo(selectedIncident.status).label}
                  </Badge>
                </div>

                <div className="rounded-lg bg-secondary/50 p-4">
                  <p className="text-sm leading-relaxed text-foreground">
                    {selectedIncident.description}
                  </p>
                </div>

                <Separator />

                {/* Reporter */}
                <div>
                  <p className="mb-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    Signalé par
                  </p>
                  <div className="flex items-center gap-3">
                    <Avatar className="h-10 w-10">
                      <AvatarFallback className="bg-primary/10 text-primary text-sm">
                        {getInitials(
                          selectedIncident.reporter.firstName,
                          selectedIncident.reporter.lastName
                        )}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="text-sm font-medium text-foreground">
                        {selectedIncident.reporter.firstName}{" "}
                        {selectedIncident.reporter.lastName}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {selectedIncident.reporter.email}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Reported */}
                <div>
                  <p className="mb-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    Utilisateur concerné
                  </p>
                  <div className="flex items-center gap-3">
                    <Avatar className="h-10 w-10">
                      <AvatarFallback className="bg-destructive/10 text-destructive text-sm">
                        {getInitials(
                          selectedIncident.reported.firstName,
                          selectedIncident.reported.lastName
                        )}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="text-sm font-medium text-foreground">
                        {selectedIncident.reported.firstName}{" "}
                        {selectedIncident.reported.lastName}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {selectedIncident.reported.email}
                      </p>
                    </div>
                  </div>
                </div>

                {selectedIncident.trip && (
                  <div>
                    <p className="mb-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                      Trajet concerné
                    </p>
                    <div className="flex items-center gap-2 rounded-lg bg-secondary/50 p-3 text-sm">
                      <MapPin className="h-4 w-4 text-primary" />
                      <span className="font-medium">
                        {selectedIncident.trip.departure}
                      </span>
                      <ArrowRight className="h-3 w-3 text-muted-foreground" />
                      <span className="font-medium">
                        {selectedIncident.trip.destination}
                      </span>
                    </div>
                  </div>
                )}

                {selectedIncident.status === "en_attente" && (
                  <div className="flex gap-2 pt-2">
                    <Button
                      variant="outline"
                      className="flex-1 gap-1.5"
                      onClick={() => {
                        toast.success("Incident rejeté (simulation)")
                        setSelectedIncident(null)
                      }}
                    >
                      <XCircle className="h-4 w-4" />
                      Rejeter
                    </Button>
                    <Button
                      className="flex-1 gap-1.5"
                      onClick={() => {
                        toast.success("Incident pris en charge (simulation)")
                        setSelectedIncident(null)
                      }}
                    >
                      <CheckCircle className="h-4 w-4" />
                      Prendre en charge
                    </Button>
                  </div>
                )}
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
