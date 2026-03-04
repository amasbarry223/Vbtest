"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import { Separator } from "@/components/ui/separator"
import { Textarea } from "@/components/ui/textarea"
import {
  Settings,
  Shield,
  Bell,
  Banknote,
  Save,
  Globe,
} from "lucide-react"
import { toast } from "sonner"

export default function AdminParametresPage() {
  const [settings, setSettings] = useState({
    siteName: "Blasira",
    siteDescription: "Plateforme de covoiturage communautaire au Mali",
    contactEmail: "contact@blasira.ml",
    contactPhone: "+223 70 00 00 00",
    minPrice: "100",
    maxPrice: "50000",
    commissionRate: "5",
    enableRegistration: true,
    enableMoto: true,
    requireVerification: false,
    enableNotifications: true,
    enableSms: true,
    maintenanceMode: false,
    cgvText: "",
  })

  function updateSetting(key: string, value: string | boolean) {
    setSettings((s) => ({ ...s, [key]: value }))
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1
            className="text-2xl font-bold text-foreground"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Paramètres
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Configuration générale de la plateforme
          </p>
        </div>
        <Button
          className="gap-2"
          onClick={() => toast.success("Paramètres enregistrés (simulation)")}
        >
          <Save className="h-4 w-4" />
          Enregistrer
        </Button>
      </div>

      {/* General */}
      <Card className="border-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Globe className="h-4 w-4 text-primary" />
            Informations generales
          </CardTitle>
          <CardDescription>
            Parametres de base de la plateforme
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-2">
              <Label htmlFor="site-name">Nom du site</Label>
              <Input
                id="site-name"
                value={settings.siteName}
                onChange={(e) => updateSetting("siteName", e.target.value)}
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="contact-email">Email de contact</Label>
              <Input
                id="contact-email"
                type="email"
                value={settings.contactEmail}
                onChange={(e) => updateSetting("contactEmail", e.target.value)}
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="contact-phone">Téléphone</Label>
              <Input
                id="contact-phone"
                value={settings.contactPhone}
                onChange={(e) => updateSetting("contactPhone", e.target.value)}
              />
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="site-desc">Description</Label>
            <Textarea
              id="site-desc"
              value={settings.siteDescription}
              onChange={(e) => updateSetting("siteDescription", e.target.value)}
              rows={2}
            />
          </div>
        </CardContent>
      </Card>

      {/* Pricing */}
      <Card className="border-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Banknote className="h-4 w-4 text-primary" />
            Tarification
          </CardTitle>
          <CardDescription>
            Parametres de prix et de commission
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="flex flex-col gap-2">
              <Label htmlFor="min-price">Prix minimum (FCFA)</Label>
              <Input
                id="min-price"
                type="number"
                value={settings.minPrice}
                onChange={(e) => updateSetting("minPrice", e.target.value)}
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="max-price">Prix maximum (FCFA)</Label>
              <Input
                id="max-price"
                type="number"
                value={settings.maxPrice}
                onChange={(e) => updateSetting("maxPrice", e.target.value)}
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="commission">Commission (%)</Label>
              <Input
                id="commission"
                type="number"
                value={settings.commissionRate}
                onChange={(e) => updateSetting("commissionRate", e.target.value)}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Security & Features */}
      <Card className="border-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Shield className="h-4 w-4 text-primary" />
            Securite et fonctionnalites
          </CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-foreground">
                Inscriptions ouvertes
              </p>
              <p className="text-xs text-muted-foreground">
                Autoriser les nouvelles inscriptions
              </p>
            </div>
            <Switch
              checked={settings.enableRegistration}
              onCheckedChange={(v) => updateSetting("enableRegistration", v)}
            />
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-foreground">
                Trajets en moto
              </p>
              <p className="text-xs text-muted-foreground">
                Autoriser la publication de trajets en moto
              </p>
            </div>
            <Switch
              checked={settings.enableMoto}
              onCheckedChange={(v) => updateSetting("enableMoto", v)}
            />
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-foreground">
                Verification obligatoire
              </p>
              <p className="text-xs text-muted-foreground">
                Les conducteurs doivent etre verifies avant de publier
              </p>
            </div>
            <Switch
              checked={settings.requireVerification}
              onCheckedChange={(v) => updateSetting("requireVerification", v)}
            />
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-foreground">
                Mode maintenance
              </p>
              <p className="text-xs text-muted-foreground">
                Désactiver temporairement l&apos;accès à la plateforme
              </p>
            </div>
            <Switch
              checked={settings.maintenanceMode}
              onCheckedChange={(v) => updateSetting("maintenanceMode", v)}
            />
          </div>
        </CardContent>
      </Card>

      {/* Notifications */}
      <Card className="border-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Bell className="h-4 w-4 text-primary" />
            Notifications
          </CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-foreground">
                Notifications par email
              </p>
              <p className="text-xs text-muted-foreground">
                Envoyer des emails de notification
              </p>
            </div>
            <Switch
              checked={settings.enableNotifications}
              onCheckedChange={(v) => updateSetting("enableNotifications", v)}
            />
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-foreground">
                Notifications SMS
              </p>
              <p className="text-xs text-muted-foreground">
                Envoyer des SMS pour les confirmations
              </p>
            </div>
            <Switch
              checked={settings.enableSms}
              onCheckedChange={(v) => updateSetting("enableSms", v)}
            />
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
