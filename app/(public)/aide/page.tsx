"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowLeft, MapPin } from "lucide-react"

export default function AidePage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-8 lg:px-8">
      <Link href="/">
        <Button variant="ghost" className="mb-6 gap-2 text-muted-foreground">
          <ArrowLeft className="h-4 w-4" />
          Retour à l&apos;accueil
        </Button>
      </Link>

      <h1
        className="text-3xl font-bold text-foreground"
        style={{ fontFamily: "var(--font-heading)" }}
      >
        Aide
      </h1>
      <p className="mt-2 text-muted-foreground">
        Questions fréquentes et guides d&apos;utilisation de Blasira.
      </p>

      <Card id="localisation" className="mt-8 border-border scroll-mt-24">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <MapPin className="h-5 w-5 text-primary" />
            Autoriser la localisation
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-sm text-muted-foreground">
          <p>
            Pour utiliser la recherche « Départ près de moi » ou enregistrer votre position au départ d&apos;un trajet,
            le navigateur doit avoir l&apos;autorisation d&apos;accéder à votre position.
          </p>
          <p className="font-medium text-foreground">Méthode rapide (tous navigateurs) :</p>
          <ol className="list-decimal space-y-1 pl-5">
            <li>Cliquez sur l&apos;icône à gauche de la barre d&apos;adresse (cadenas ou icône de position).</li>
            <li>Repérez la ligne « Localisation » ou « Position ».</li>
            <li>Passez le réglage sur « Autoriser » ou « Autoriser pour cette session ».</li>
            <li>Rechargez la page si besoin, puis cliquez sur « Réessayer » sur Blasira.</li>
          </ol>
          <p className="font-medium text-foreground pt-2">Paramètres du navigateur :</p>
          <ul className="list-disc space-y-1 pl-5">
            <li>
              <strong>Chrome / Edge :</strong> Paramètres → Confidentialité et sécurité → Paramètres des sites →
              Localisation. Vérifiez que Blasira est autorisé ou ajoutez l&apos;URL du site.
            </li>
            <li>
              <strong>Firefox :</strong> Paramètres → Vie privée et sécurité → Permissions → Localisation →
              Paramètres. Vérifiez que le site Blasira n&apos;est pas bloqué.
            </li>
            <li>
              <strong>Safari (iOS/macOS) :</strong> Réglages → Safari → Paramètres des sites → Localisation, ou
              Réglages → Confidentialité → Service de localisation → Safari.
            </li>
          </ul>
        </CardContent>
      </Card>
    </div>
  )
}
