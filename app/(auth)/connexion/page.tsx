"use client"

import { Suspense, useState } from "react"
import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Car, Eye, EyeOff, Mail, Lock } from "lucide-react"
import { useAuth } from "@/contexts/AuthContext"
import { toast } from "sonner"

function getSafeReturnUrl(returnUrl: string | null): string {
  if (!returnUrl) return "/"
  try {
    const path = new URL(returnUrl, "http://localhost").pathname
    if (path.startsWith("/") && !path.startsWith("//")) return path
  } catch {
    /* ignore */
  }
  return "/"
}

function ConnexionForm() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const returnUrl = searchParams.get("returnUrl")
  const { login } = useAuth()
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setErrorMessage(null)
    setIsLoading(true)
    const result = await login(email, password)
    setIsLoading(false)
    if (result.success) {
      toast.success("Connexion réussie")
      router.push(getSafeReturnUrl(returnUrl))
    } else {
      const msg = result.error ?? "Connexion impossible"
      setErrorMessage(msg)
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
            Bon retour parmi nous !
          </h2>
          <p className="mt-3 max-w-md text-lg leading-relaxed text-background/60">
            Connectez-vous pour retrouver vos trajets, vos messages et votre
            communauté de covoiturage.
          </p>
        </div>
        <p className="text-sm text-background/40">
          2026 Blasira. Tous droits réservés.
        </p>
      </div>

      {/* Right Panel - Form */}
      <div className="flex flex-1 items-center justify-center bg-background p-4">
        <div className="w-full max-w-md">
          {/* Mobile Logo */}
          <div className="mb-8 flex items-center justify-center lg:hidden">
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
                Connexion
              </h1>
              <p className="text-sm text-muted-foreground">
                Entrez vos identifiants pour accéder à votre compte
              </p>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div className="flex flex-col gap-2">
                  <Label htmlFor="email">Email</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      id="email"
                      type="email"
                      placeholder="votre@email.ml"
                      className="pl-10"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="password">Mot de passe</Label>
                    <Link href={returnUrl ? `/mot-de-passe-oublie?returnUrl=${encodeURIComponent(returnUrl)}` : "/mot-de-passe-oublie"} className="text-xs text-primary hover:underline">
                      Mot de passe oublié ?
                    </Link>
                  </div>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="Votre mot de passe"
                      className="pl-10 pr-10"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                      <span className="sr-only">
                        {showPassword ? "Masquer" : "Afficher"} le mot de passe
                      </span>
                    </button>
                  </div>
                </div>

                <Button type="submit" className="mt-2 w-full" disabled={isLoading}>
                  {isLoading ? "Connexion en cours..." : "Se connecter"}
                </Button>
                {errorMessage && (
                  <p role="alert" className="text-center text-sm text-destructive">
                    {errorMessage}
                  </p>
                )}
                <p className="text-center text-xs text-muted-foreground">
                  Démo : email (ex. amadou.diallo@univ-bamako.ml), mot de passe « password »
                </p>
              </form>
            </CardContent>
            <CardFooter className="justify-center">
              <p className="text-sm text-muted-foreground">
                Pas encore de compte ?{" "}
                <Link href="/inscription" className="font-medium text-primary hover:underline">
                  Inscrivez-vous
                </Link>
              </p>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default function ConnexionPage() {
  return (
    <Suspense fallback={
      <div className="flex min-h-screen items-center justify-center bg-background">
        <p className="text-muted-foreground">Chargement...</p>
      </div>
    }>
      <ConnexionForm />
    </Suspense>
  )
}
