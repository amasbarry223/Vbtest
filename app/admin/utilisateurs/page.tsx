"use client"

import { useState, useMemo } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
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
  Users,
  Search,
  MoreHorizontal,
  Star,
  Shield,
  Eye,
  Ban,
  CheckCircle,
  Mail,
  Phone,
  GraduationCap,
  Calendar,
  Car,
  Award,
} from "lucide-react"
import { MOCK_USERS } from "@/lib/mock-data"
import { useBlasiraStore } from "@/contexts/BlasiraStoreContext"
import { getInitials, getBadgeLabel, formatDate } from "@/lib/helpers"
import type { User } from "@/lib/types"
import type { BadgeType } from "@/lib/types"
import { toast } from "sonner"

export default function AdminUsersPage() {
  const [search, setSearch] = useState("")
  const [roleFilter, setRoleFilter] = useState("all")
  const [selectedUser, setSelectedUser] = useState<User | null>(null)
  const [suspendTarget, setSuspendTarget] = useState<User | null>(null)
  const { getEffectiveBadge, setUserBadge } = useBlasiraStore()

  const filteredUsers = useMemo(() => {
    let users = [...MOCK_USERS]
    if (search) {
      const q = search.toLowerCase()
      users = users.filter(
        (u) =>
          u.firstName.toLowerCase().includes(q) ||
          u.lastName.toLowerCase().includes(q) ||
          u.email.toLowerCase().includes(q)
      )
    }
    if (roleFilter !== "all") {
      users = users.filter((u) => u.role === roleFilter)
    }
    return users
  }, [search, roleFilter])

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1
            className="text-2xl font-bold text-foreground"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Gestion des utilisateurs
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {filteredUsers.length} utilisateur{filteredUsers.length > 1 ? "s" : ""}
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Rechercher par nom ou email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <Select value={roleFilter} onValueChange={setRoleFilter}>
          <SelectTrigger className="w-full sm:w-48">
            <SelectValue placeholder="Filtrer par rôle" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Tous les rôles</SelectItem>
            <SelectItem value="passager">Passagers</SelectItem>
            <SelectItem value="conducteur">Conducteurs</SelectItem>
            <SelectItem value="admin">Admins</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Table */}
      <Card className="border-border">
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Utilisateur</TableHead>
                <TableHead className="hidden sm:table-cell">Role</TableHead>
                <TableHead className="hidden md:table-cell">Note</TableHead>
                <TableHead className="hidden lg:table-cell">Trajets</TableHead>
                <TableHead className="hidden lg:table-cell">Membre depuis</TableHead>
                <TableHead className="hidden md:table-cell">Statut</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredUsers.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} className="h-40 text-center">
                    <div className="flex flex-col items-center justify-center gap-2 text-muted-foreground">
                      <Users className="h-10 w-10 opacity-50" />
                      <p className="text-sm font-medium">Aucun utilisateur trouvé</p>
                      <p className="text-xs">
                        {search || roleFilter !== "all"
                          ? "Modifiez les filtres pour afficher plus de résultats."
                          : "Aucun utilisateur enregistré."}
                      </p>
                    </div>
                  </TableCell>
                </TableRow>
              ) : (
              filteredUsers.map((user) => (
                <TableRow
                  key={user.id}
                  className="cursor-pointer hover:bg-secondary/50"
                  onClick={() => setSelectedUser(user)}
                >
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar className="h-9 w-9">
                        <AvatarFallback className="bg-primary/10 text-primary text-xs">
                          {getInitials(user.firstName, user.lastName)}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="text-sm font-medium text-foreground">
                          {user.firstName} {user.lastName}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {user.email}
                        </p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="hidden sm:table-cell">
                    <Badge
                      variant={
                        user.role === "conducteur"
                          ? "default"
                          : user.role === "admin"
                            ? "destructive"
                            : "secondary"
                      }
                      className="text-xs"
                    >
                      {user.role === "conducteur"
                        ? "Conducteur"
                        : user.role === "admin"
                          ? "Admin"
                          : "Passager"}
                    </Badge>
                  </TableCell>
                  <TableCell className="hidden md:table-cell">
                    <div className="flex items-center gap-1">
                      <Star className="h-3.5 w-3.5 fill-accent text-accent" />
                      <span className="text-sm">{user.rating}</span>
                    </div>
                  </TableCell>
                  <TableCell className="hidden lg:table-cell text-sm">
                    {user.totalTrips}
                  </TableCell>
                  <TableCell className="hidden lg:table-cell text-sm text-muted-foreground">
                    {formatDate(user.memberSince)}
                  </TableCell>
                  <TableCell className="hidden md:table-cell">
                    {getEffectiveBadge(user.id) !== "nouveau" ? (
                      <Badge variant="outline" className="gap-1 text-xs text-primary border-primary/30">
                        <Shield className="h-3 w-3" />
                        {getBadgeLabel(getEffectiveBadge(user.id))}
                      </Badge>
                    ) : (
                      <Badge variant="outline" className="text-xs text-muted-foreground">
                        Nouveau
                      </Badge>
                    )}
                  </TableCell>
                    <TableCell className="text-right" onClick={(e) => e.stopPropagation()}>
                      <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <MoreHorizontal className="h-4 w-4" />
                          <span className="sr-only">Actions</span>
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem
                          onClick={() => setSelectedUser(user)}
                          className="gap-2"
                        >
                          <Eye className="h-3.5 w-3.5" />
                          Voir la fiche
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          className="gap-2"
                          onClick={() => {
                            toast.success(user.isVerified ? "Vérification retirée (simulation)" : "Utilisateur vérifié (simulation)")
                          }}
                        >
                          <CheckCircle className="h-3.5 w-3.5" />
                          {user.isVerified ? "Retirer la vérification" : "Vérifier"}
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          className="gap-2 text-destructive focus:text-destructive"
                          onClick={(e) => {
                            e.stopPropagation()
                            setSuspendTarget(user)
                          }}
                        >
                          <Ban className="h-3.5 w-3.5" />
                          Suspendre
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* User Detail Dialog */}
      <Dialog open={!!selectedUser} onOpenChange={() => setSelectedUser(null)}>
        <DialogContent className="sm:max-w-lg">
          {selectedUser && (
            <>
              <DialogHeader>
                <DialogTitle>Profil utilisateur</DialogTitle>
                <DialogDescription>
                  Details du compte de {selectedUser.firstName} {selectedUser.lastName}
                </DialogDescription>
              </DialogHeader>
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-4">
                  <Avatar className="h-16 w-16">
                    <AvatarFallback className="bg-primary/10 text-primary text-xl">
                      {getInitials(selectedUser.firstName, selectedUser.lastName)}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="text-lg font-semibold text-foreground">
                      {selectedUser.firstName} {selectedUser.lastName}
                    </p>
                    <Badge variant="secondary" className="gap-1 mt-1">
                      <Award className="h-3 w-3" />
                      {getBadgeLabel(getEffectiveBadge(selectedUser.id))}
                    </Badge>
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-foreground">Attribuer un badge</label>
                  <Select
                    value={getEffectiveBadge(selectedUser.id)}
                    onValueChange={(value: BadgeType) => {
                      setUserBadge(selectedUser.id, value)
                      toast.success("Badge mis à jour")
                    }}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="nouveau">Nouveau membre</SelectItem>
                      <SelectItem value="etudiant_verifie">Étudiant vérifié</SelectItem>
                      <SelectItem value="conducteur_confirme">Conducteur confirmé</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid gap-3 rounded-lg bg-secondary/50 p-4 text-sm">
                  <div className="flex items-center gap-2">
                    <Mail className="h-4 w-4 text-muted-foreground" />
                    <span>{selectedUser.email}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="h-4 w-4 text-muted-foreground" />
                    <span>{selectedUser.phone}</span>
                  </div>
                  {selectedUser.university && (
                    <div className="flex items-center gap-2">
                      <GraduationCap className="h-4 w-4 text-muted-foreground" />
                      <span>{selectedUser.university}</span>
                    </div>
                  )}
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <span>Membre depuis {formatDate(selectedUser.memberSince)}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Star className="h-4 w-4 fill-accent text-accent" />
                    <span>{selectedUser.rating} / 5</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Car className="h-4 w-4 text-muted-foreground" />
                    <span>{selectedUser.totalTrips} trajets</span>
                  </div>
                </div>

                {selectedUser.bio && (
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {selectedUser.bio}
                  </p>
                )}

                <div className="flex gap-2 pt-2">
                  <Button variant="outline" className="flex-1">
                    Envoyer un message
                  </Button>
                  <Button
                    variant="destructive"
                    className="gap-1.5"
                    onClick={() => setSuspendTarget(selectedUser)}
                  >
                    <Ban className="h-4 w-4" />
                    Suspendre
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      <AlertDialog open={!!suspendTarget} onOpenChange={(open) => !open && setSuspendTarget(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Suspendre cet utilisateur ?</AlertDialogTitle>
            <AlertDialogDescription>
              {suspendTarget && (
                <>
                  L&apos;utilisateur {suspendTarget.firstName} {suspendTarget.lastName} ne pourra plus se connecter.
                  Cette action peut être annulée depuis la gestion des comptes.
                </>
              )}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Annuler</AlertDialogCancel>
            <AlertDialogAction
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              onClick={() => {
                if (suspendTarget) {
                  toast.success("Utilisateur suspendu (simulation)")
                  setSuspendTarget(null)
                  setSelectedUser(null)
                }
              }}
            >
              Suspendre
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
