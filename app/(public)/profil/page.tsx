"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import {
  User,
  Mail,
  Phone,
  GraduationCap,
  Star,
  Edit3,
  Settings,
  FileDown,
  Trash2,
  Shield,
} from "lucide-react"
import { useAuth } from "@/contexts/AuthContext"
import { getInitials, getBadgeLabel } from "@/lib/helpers"
import { toast } from "sonner"
import { AuthRedirectMessage } from "@/components/auth/auth-redirect-message"

export default function ProfilPage() {
  const router = useRouter()
  const { user, updateUser } = useAuth()
  const [isEditing, setIsEditing] = useState(false)
  const [editBio, setEditBio] = useState("")

  if (!user) return <AuthRedirectMessage />

  function startEditing() {
    setEditBio(user?.bio ?? "")
    setIsEditing(true)
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 lg:px-8">
      <h1
        className="text-3xl font-bold text-foreground"
        style={{ fontFamily: "var(--font-heading)" }}
      >
        Mon profil
      </h1>
      <p className="mt-2 text-muted-foreground">
        Consultez et modifiez vos informations personnelles.
      </p>

      <Card className="mt-8 border-border">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="flex items-center gap-2 text-lg">
            <User className="h-5 w-5" />
            Informations personnelles
          </CardTitle>
          <Button
            variant="outline"
            size="sm"
            onClick={() => (isEditing ? setIsEditing(false) : startEditing())}
            className="gap-2"
          >
            <Edit3 className="h-4 w-4" />
            {isEditing ? "Annuler" : "Modifier"}
          </Button>
        </CardHeader>
        <CardContent className="flex flex-col gap-6">
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-start">
            <Avatar className="h-24 w-24">
              <AvatarFallback className="bg-primary/10 text-primary text-2xl">
                {getInitials(user.firstName, user.lastName)}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 space-y-1 text-center sm:text-left">
              <p className="text-xl font-semibold text-foreground">
                {user.firstName} {user.lastName}
              </p>
              <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-start">
                <Badge variant="secondary" className="gap-1">
                  <Shield className="h-3 w-3" />
                  {getBadgeLabel(user.badge)}
                </Badge>
                <span className="flex items-center gap-1 text-sm text-muted-foreground">
                  <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                  {user.rating} ({user.totalTrips} trajets)
                </span>
              </div>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-2">
              <Label className="text-muted-foreground">Email</Label>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-muted-foreground" />
                <span className="text-foreground">{user.email}</span>
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <Label className="text-muted-foreground">Téléphone</Label>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-muted-foreground" />
                <span className="text-foreground">{user.phone}</span>
              </div>
            </div>
            {user.university && (
              <div className="flex flex-col gap-2 sm:col-span-2">
                <Label className="text-muted-foreground">Université</Label>
                <div className="flex items-center gap-2">
                  <GraduationCap className="h-4 w-4 text-muted-foreground" />
                  <span className="text-foreground">{user.university}</span>
                </div>
              </div>
            )}
          </div>

          {isEditing && (
            <div className="flex flex-col gap-2">
              <Label htmlFor="bio">Bio (optionnel)</Label>
              <Textarea
                id="bio"
                placeholder="Présentez-vous en quelques mots..."
                rows={3}
                value={editBio}
                onChange={(e) => setEditBio(e.target.value)}
              />
              <Button
                size="sm"
                onClick={() => {
                  updateUser({ bio: editBio.trim() || undefined })
                  setIsEditing(false)
                  toast.success("Bio enregistrée")
                }}
              >
                Enregistrer
              </Button>
            </div>
          )}
          {!isEditing && user.bio && (
            <p className="text-sm text-muted-foreground">{user.bio}</p>
          )}
        </CardContent>
      </Card>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <Card className="border-border">
          <CardContent className="pt-6">
            <Link href="/profil/preferences" className="block">
              <Button variant="outline" className="w-full justify-start gap-3">
                <Settings className="h-5 w-5" />
                Préférences (notifications, langue)
              </Button>
            </Link>
          </CardContent>
        </Card>
        <Card className="border-border">
          <CardContent className="pt-6">
            <Link href="/profil/mes-donnees" className="block">
              <Button variant="outline" className="w-full justify-start gap-3">
                <FileDown className="h-5 w-5" />
                Mes données / Supprimer mon compte
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>

      <div className="mt-8 flex flex-wrap gap-4">
        <Button asChild className="gap-2">
          <Link href="/mes-trajets">Mes trajets</Link>
        </Button>
        <Button asChild variant="outline" className="gap-2">
          <Link href="/mes-reservations">Mes réservations</Link>
        </Button>
        <Button asChild variant="outline" className="gap-2">
          <Link href="/messages">Messages</Link>
        </Button>
      </div>
    </div>
  )
}
