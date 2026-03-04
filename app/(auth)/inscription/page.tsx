"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Car, Eye, EyeOff, Mail, Lock, User, Phone, GraduationCap } from "lucide-react"
import { PlaceCombobox } from "@/components/places/place-combobox"
import { useAuth } from "@/contexts/AuthContext"
import { toast } from "sonner"

export default function InscriptionPage() {
  const router = useRouter()
  const { register } = useAuth()
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [acceptCharter, setAcceptCharter] = useState(false)
  const [triedSubmitWithoutCharter, setTriedSubmitWithoutCharter] = useState(false)
  const [formError, setFormError] = useState<string | null>(null)
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    password: "",
    universityPlaceId: "",
    university: "",
    role: "passager",
  })

  function updateField(field: string, value: string) {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  function setUniversity(placeId: string, place: { label: string } | undefined) {
    setFormData((prev) => ({
      ...prev,
      universityPlaceId: placeId,
      university: place?.label ?? "",
    }))
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!acceptCharter) {
      setTriedSubmitWithoutCharter(true)
      return
    }
    setTriedSubmitWithoutCharter(false)
    setFormError(null)
    setIsLoading(true)
    const result = await register({
      firstName: formData.firstName,
      lastName: formData.lastName,
      email: formData.email,
      phone: formData.phone,
      university: formData.university || undefined,
      universityPlaceId: formData.universityPlaceId || undefined,
      role: formData.role as "passager" | "conducteur",
    })
    setIsLoading(false)
    if (result.success) {
      toast.success("Compte créé. Vous êtes connecté.")
      router.push("/")
    } else {
      const msg = result.error ?? "Inscription impossible"
      setFormError(msg)
      toast.error(msg)
    }
  }

  return (
    <div className="flex min-h-screen">
      {/* Left Panel - Branding */}
      <div className="hidden flex-1 flex-col justify-between bg-foreground p-10 lg:flex">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
            <Car className="h-5 w-5 text-primary-foreground" />
          </div>
          <span
            className="text-xl font-bold text-background"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Blasira
          </span>
        </Link>
        <div>
          <h2
            className="text-3xl font-bold text-background"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Rejoignez la communauté
          </h2>
          <p className="mt-3 max-w-md text-lg leading-relaxed text-background/60">
            Créez votre compte et commencez à partager vos trajets avec des
            milliers d{"'"}étudiants et particuliers au Mali.
          </p>
          <div className="mt-8 flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/20 text-primary">
                <span className="text-sm font-bold">1</span>
              </div>
              <span className="text-sm text-background/70">Créez votre profil</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/20 text-primary">
                <span className="text-sm font-bold">2</span>
              </div>
              <span className="text-sm text-background/70">Vérifiez votre identité</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/20 text-primary">
                <span className="text-sm font-bold">3</span>
              </div>
              <span className="text-sm text-background/70">Commencez a voyager</span>
            </div>
          </div>
        </div>
        <p className="text-sm text-background/40">
          2026 Blasira. Tous droits réservés.
        </p>
      </div>

      {/* Right Panel - Form */}
      <div className="flex flex-1 items-center justify-center bg-background p-4">
        <div className="w-full max-w-md">
          {/* Mobile Logo */}
          <div className="mb-6 flex items-center justify-center lg:hidden">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
                <Car className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold text-foreground" style={{ fontFamily: "var(--font-heading)" }}>
                Blasira
              </span>
            </Link>
          </div>

          <Card className="border-border shadow-sm">
            <CardHeader className="pb-4 text-center">
              <h1
                className="text-2xl font-bold text-foreground"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Inscription
              </h1>
              <p className="text-sm text-muted-foreground">
                Créez votre compte Blasira en quelques minutes
              </p>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                {/* Name Row */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="flex flex-col gap-2">
                    <Label htmlFor="firstName">Prénom</Label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                      <Input
                        id="firstName"
                        placeholder="Amadou"
                        className="pl-10"
                        value={formData.firstName}
                        onChange={(e) => updateField("firstName", e.target.value)}
                        required
                      />
                    </div>
                  </div>
                  <div className="flex flex-col gap-2">
                    <Label htmlFor="lastName">Nom</Label>
                    <Input
                      id="lastName"
                      placeholder="Diallo"
                      value={formData.lastName}
                      onChange={(e) => updateField("lastName", e.target.value)}
                      required
                    />
                  </div>
                </div>

                {/* Email */}
                <div className="flex flex-col gap-2">
                  <Label htmlFor="email">Email</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      id="email"
                      type="email"
                      placeholder="votre@email.ml"
                      className="pl-10"
                      value={formData.email}
                      onChange={(e) => updateField("email", e.target.value)}
                      required
                    />
                  </div>
                </div>

                {/* Phone */}
                <div className="flex flex-col gap-2">
                  <Label htmlFor="phone">Téléphone</Label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="+223 70 00 00 00"
                      className="pl-10"
                      value={formData.phone}
                      onChange={(e) => updateField("phone", e.target.value)}
                      required
                    />
                  </div>
                </div>

                {/* University */}
                <div className="flex flex-col gap-2">
                  <Label htmlFor="university">
                    <span className="flex items-center gap-1.5">
                      <GraduationCap className="h-3.5 w-3.5" />
                      Université (optionnel)
                    </span>
                  </Label>
                  <PlaceCombobox
                    id="university"
                    value={formData.universityPlaceId}
                    onValueChange={setUniversity}
                    placeholder="Sélectionnez votre université"
                    kinds={["university"]}
                  />
                </div>

                {/* Role */}
                <div className="flex flex-col gap-2">
                  <Label>Je suis</Label>
                  <div className="grid grid-cols-2 gap-3">
                    <Button
                      type="button"
                      variant={formData.role === "passager" ? "default" : "outline"}
                      className="w-full"
                      onClick={() => updateField("role", "passager")}
                    >
                      Passager
                    </Button>
                    <Button
                      type="button"
                      variant={formData.role === "conducteur" ? "default" : "outline"}
                      className="w-full"
                      onClick={() => updateField("role", "conducteur")}
                    >
                      Conducteur
                    </Button>
                  </div>
                </div>

                {/* Password */}
                <div className="flex flex-col gap-2">
                  <Label htmlFor="password">Mot de passe</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="Min. 8 caractères"
                      className="pl-10 pr-10"
                      value={formData.password}
                      onChange={(e) => updateField("password", e.target.value)}
                      minLength={8}
                      required
                      aria-invalid={formData.password.length > 0 && formData.password.length < 8}
                      aria-describedby={formData.password.length > 0 && formData.password.length < 8 ? "password-hint" : undefined}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      <span className="sr-only">
                        {showPassword ? "Masquer" : "Afficher"} le mot de passe
                      </span>
                    </button>
                  </div>
                  {formData.password.length > 0 && formData.password.length < 8 && (
                    <p id="password-hint" className="text-xs text-destructive">
                      Minimum 8 caractères.
                    </p>
                  )}
                </div>

                {/* Charter */}
                <div className="flex items-start gap-2">
                  <Checkbox
                    id="charter"
                    checked={acceptCharter}
                    onCheckedChange={(v) => setAcceptCharter(v as boolean)}
                  />
                  <Label htmlFor="charter" className="text-xs leading-relaxed text-muted-foreground">
                    J{"'"}accepte la{" "}
                    <Link href="/charte" className="text-primary hover:underline">
                      charte de confiance
                    </Link>{" "}
                    et les{" "}
                    <Link href="/cgu" className="text-primary hover:underline">
                      conditions générales
                    </Link>{" "}
                    de Blasira.
                  </Label>
                </div>
                {triedSubmitWithoutCharter && (
                  <p role="alert" className="text-xs text-destructive">
                    Vous devez accepter la charte pour continuer.
                  </p>
                )}

                <Button
                  type="submit"
                  className="mt-1 w-full"
                  disabled={isLoading || !acceptCharter}
                >
                  {isLoading ? "Création du compte..." : "Créer mon compte"}
                </Button>
                {formError && (
                  <p role="alert" className="mt-2 text-center text-sm text-destructive">
                    {formError}
                  </p>
                )}
              </form>
            </CardContent>
            <CardFooter className="justify-center">
              <p className="text-sm text-muted-foreground">
                Déjà un compte ?{" "}
                <Link href="/connexion" className="font-medium text-primary hover:underline">
                  Connectez-vous
                </Link>
              </p>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  )
}
