"use client"

import { Suspense, useState } from "react"
import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Car, Mail, ArrowLeft } from "lucide-react"
import { useAuth } from "@/contexts/AuthContext"
import { toast } from "sonner"

function MotDePasseOublieForm() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const returnUrl = searchParams.get("returnUrl")
  const { requestPasswordReset } = useAuth()
  const [isLoading, setIsLoading] = useState(false)
  const [sent, setSent] = useState(false)
  const [emailOrPhone, setEmailOrPhone] = useState("")

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setIsLoading(true)
    const result = await requestPasswordReset(emailOrPhone)
    setIsLoading(false)
    if (result.success) {
      setSent(true)
      toast.success(
        "Un lien de réinitialisation a été envoyé par email/SMS (simulation). Vérifiez votre boîte de réception."
      )
    } else {
      toast.error(result.error ?? "Demande impossible")
    }
  }

  if (sent) {
    return (
      <div className="flex min-h-screen">
        <div className="hidden flex-1 flex-col justify-between bg-foreground p-10 lg:flex">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
              <Car className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold text-background" style={{ fontFamily: "var(--font-heading)" }}>
              Blasira
            </span>
          </Link>
          <p className="text-sm text-background/40">2026 Blasira. Tous droits réservés.</p>
        </div>
        <div className="flex flex-1 items-center justify-center bg-background p-4">
          <Card className="w-full max-w-md border-border shadow-sm">
            <CardContent className="flex flex-col items-center gap-6 pt-8 pb-8 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                <Mail className="h-7 w-7 text-primary" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground" style={{ fontFamily: "var(--font-heading)" }}>
                  Vérifiez votre boîte
                </h1>
                <p className="mt-2 text-sm text-muted-foreground">
                  Si un compte existe pour {emailOrPhone}, vous recevrez un lien pour réinitialiser votre mot de passe (expiration 1 h).
                </p>
              </div>
              <Button asChild variant="outline" className="w-full gap-2">
                <Link href={returnUrl ? `/connexion?returnUrl=${encodeURIComponent(returnUrl)}` : "/connexion"}>
                  <ArrowLeft className="h-4 w-4" />
                  Retour à la connexion
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="flex min-h-screen">
      <div className="hidden flex-1 flex-col justify-between bg-foreground p-10 lg:flex">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
            <Car className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="text-xl font-bold text-background" style={{ fontFamily: "var(--font-heading)" }}>
            Blasira
          </span>
        </Link>
        <div>
          <h2 className="text-3xl font-bold text-background" style={{ fontFamily: "var(--font-heading)" }}>
            Mot de passe oublié ?
          </h2>
          <p className="mt-3 max-w-md text-lg leading-relaxed text-background/60">
            Entrez votre email ou numéro de téléphone. Nous vous enverrons un lien pour réinitialiser votre mot de passe.
          </p>
        </div>
        <p className="text-sm text-background/40">2026 Blasira. Tous droits réservés.</p>
      </div>

      <div className="flex flex-1 items-center justify-center bg-background p-4">
        <div className="w-full max-w-md">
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
              <h1 className="text-2xl font-bold text-foreground" style={{ fontFamily: "var(--font-heading)" }}>
                Réinitialiser le mot de passe
              </h1>
              <p className="text-sm text-muted-foreground">
                Email ou numéro de téléphone associé à votre compte
              </p>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div className="flex flex-col gap-2">
                  <Label htmlFor="emailOrPhone">Email ou téléphone</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      id="emailOrPhone"
                      type="text"
                      placeholder="votre@email.ml ou +223 70 00 00 00"
                      className="pl-10"
                      value={emailOrPhone}
                      onChange={(e) => setEmailOrPhone(e.target.value)}
                      required
                    />
                  </div>
                </div>
                <Button type="submit" className="mt-2 w-full" disabled={isLoading}>
                  {isLoading ? "Envoi en cours..." : "Envoyer le lien"}
                </Button>
              </form>
            </CardContent>
            <CardFooter className="justify-center">
              <Link href={returnUrl ? `/connexion?returnUrl=${encodeURIComponent(returnUrl)}` : "/connexion"} className="text-sm text-muted-foreground hover:text-primary">
                <span className="flex items-center gap-1">
                  <ArrowLeft className="h-4 w-4" />
                  Retour à la connexion
                </span>
              </Link>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default function MotDePasseOubliePage() {
  return (
    <Suspense fallback={
      <div className="flex min-h-screen items-center justify-center bg-background">
        <p className="text-muted-foreground">Chargement...</p>
      </div>
    }>
      <MotDePasseOublieForm />
    </Suspense>
  )
}
