"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { ArrowLeft, FileDown, Trash2 } from "lucide-react"
import { useAuth } from "@/contexts/AuthContext"
import { useBlasiraStore } from "@/contexts/BlasiraStoreContext"
import { toast } from "sonner"
import { AuthRedirectMessage } from "@/components/auth/auth-redirect-message"

export default function MesDonneesPage() {
  const router = useRouter()
  const { user, logout } = useAuth()
  const { getTripsForDriver, getBookingsForUser } = useBlasiraStore()
  const [isDeleting, setIsDeleting] = useState(false)

  if (!user) return <AuthRedirectMessage />

  function handleExport() {
    const myTrips = getTripsForDriver(user.id)
    const myBookings = getBookingsForUser(user.id).filter(
      (b) => b.passenger.id === user.id || b.trip.driver.id === user.id
    )
    const data = {
      exportDate: new Date().toISOString(),
      user: {
        id: user.id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        phone: user.phone,
        university: user.university,
        bio: user.bio,
        memberSince: user.memberSince,
      },
      tripsAsDriver: myTrips.map((t) => ({
        id: t.id,
        date: t.date,
        time: t.time,
        departure: t.departure,
        destination: t.destination,
        status: t.status,
        price: t.price,
        seats: t.seats,
      })),
      reservations: myBookings.map((b) => ({
        id: b.id,
        tripId: b.trip.id,
        tripDate: b.trip.date,
        role: b.passenger.id === user.id ? "passager" : "conducteur",
        status: b.status,
        bookedAt: b.bookedAt,
      })),
    }
    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: "application/json",
    })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `blasira-donnees-${user.id}-${new Date().toISOString().slice(0, 10)}.json`
    a.click()
    URL.revokeObjectURL(url)
    toast.success("Téléchargement des données démarré")
  }

  function handleDeleteAccount() {
    setIsDeleting(true)
    logout()
    toast.success("Compte supprimé (simulation). En production, les données seraient effacées.")
    router.push("/")
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-8 lg:px-8">
      <Link href="/profil">
        <Button variant="ghost" className="mb-6 gap-2 text-muted-foreground">
          <ArrowLeft className="h-4 w-4" />
          Retour au profil
        </Button>
      </Link>
      <h1
        className="text-3xl font-bold text-foreground"
        style={{ fontFamily: "var(--font-heading)" }}
      >
        Mes données
      </h1>
      <p className="mt-2 text-muted-foreground">
        Exportez vos données personnelles ou supprimez votre compte (RGPD).
      </p>

      <Card className="mt-8 border-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <FileDown className="h-5 w-5" />
            Export des données
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            Téléchargez une copie de vos données personnelles (profil, trajets proposés, réservations) au format JSON, conformément au droit d&apos;accès (RGPD).
          </p>
          <Button variant="outline" className="mt-4 gap-2" onClick={handleExport}>
            <FileDown className="h-4 w-4" />
            Télécharger mes données
          </Button>
        </CardContent>
      </Card>

      <Card className="mt-6 border-destructive/50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg text-destructive">
            <Trash2 className="h-5 w-5" />
            Supprimer mon compte
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            Cette action est irréversible. Toutes vos données seront effacées dans les délais légaux.
          </p>
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button
                variant="destructive"
                className="mt-4 gap-2"
                disabled={isDeleting}
              >
                <Trash2 className="h-4 w-4" />
                Supprimer mon compte
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Supprimer votre compte ?</AlertDialogTitle>
                <AlertDialogDescription>
                  Vous serez déconnecté et votre compte sera marqué pour suppression. En production, vos données personnelles seraient effacées dans les délais légaux (RGPD). Cette action est irréversible.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Annuler</AlertDialogCancel>
                <AlertDialogAction
                  onClick={handleDeleteAccount}
                  className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                >
                  Supprimer
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </CardContent>
      </Card>
    </div>
  )
}
