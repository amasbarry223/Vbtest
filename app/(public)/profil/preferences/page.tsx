"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { ArrowLeft, Bell, Globe } from "lucide-react"
import { useAuth } from "@/contexts/AuthContext"
import { toast } from "sonner"
import { AuthRedirectMessage } from "@/components/auth/auth-redirect-message"

const PREFS_KEY = "blasira_preferences"

function getDefaultPrefs() {
  return {
    pushEnabled: true,
    emailEnabled: true,
    smsEnabled: false,
    lang: "fr",
  }
}

function loadPrefs() {
  if (typeof window === "undefined") return getDefaultPrefs()
  try {
    const raw = localStorage.getItem(PREFS_KEY)
    if (!raw) return getDefaultPrefs()
    const parsed = JSON.parse(raw)
    return { ...getDefaultPrefs(), ...parsed }
  } catch {
    return getDefaultPrefs()
  }
}

function savePrefs(prefs: ReturnType<typeof getDefaultPrefs>) {
  if (typeof window === "undefined") return
  try {
    localStorage.setItem(PREFS_KEY, JSON.stringify(prefs))
  } catch {
    // ignore
  }
}

export default function PreferencesPage() {
  const router = useRouter()
  const { user } = useAuth()
  const [pushEnabled, setPushEnabled] = useState(true)
  const [emailEnabled, setEmailEnabled] = useState(true)
  const [smsEnabled, setSmsEnabled] = useState(false)
  const [lang, setLang] = useState("fr")
  const [mounted, setMounted] = useState(false)
  const [isSaving, setIsSaving] = useState(false)

  useEffect(() => {
    const p = loadPrefs()
    queueMicrotask(() => {
      setPushEnabled(p.pushEnabled)
      setEmailEnabled(p.emailEnabled)
      setSmsEnabled(p.smsEnabled)
      setLang(p.lang)
      setMounted(true)
    })
  }, [])

  if (!user) return <AuthRedirectMessage />

  function handleSave() {
    setIsSaving(true)
    const prefs = { pushEnabled, emailEnabled, smsEnabled, lang }
    savePrefs(prefs)
    toast.success("Préférences enregistrées")
    setTimeout(() => setIsSaving(false), 300)
  }

  if (!mounted) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-8 lg:px-8">
        <p className="text-muted-foreground">Chargement…</p>
      </div>
    )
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
        Préférences
      </h1>
      <p className="mt-2 text-muted-foreground">
        Gérez vos notifications et la langue de l’interface.
      </p>

      <Card className="mt-8 border-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <Bell className="h-5 w-5" />
            Notifications
          </CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-6">
          <div className="flex items-center justify-between">
            <Label htmlFor="push" className="flex-1">
              Notifications push (navigateur)
            </Label>
            <Switch
              id="push"
              checked={pushEnabled}
              onCheckedChange={setPushEnabled}
            />
          </div>
          <div className="flex items-center justify-between">
            <Label htmlFor="email" className="flex-1">
              Notifications par email
            </Label>
            <Switch
              id="email"
              checked={emailEnabled}
              onCheckedChange={setEmailEnabled}
            />
          </div>
          <div className="flex items-center justify-between">
            <Label htmlFor="sms" className="flex-1">
              Notifications par SMS
            </Label>
            <Switch id="sms" checked={smsEnabled} onCheckedChange={setSmsEnabled} />
          </div>
        </CardContent>
      </Card>

      <Card className="mt-6 border-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <Globe className="h-5 w-5" />
            Langue
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Select value={lang} onValueChange={setLang}>
            <SelectTrigger id="lang" className="w-full max-w-xs">
              <SelectValue placeholder="Langue" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="fr">Français</SelectItem>
              <SelectItem value="bm">Bambara (bientôt)</SelectItem>
            </SelectContent>
          </Select>
        </CardContent>
      </Card>

      <Button className="mt-8" onClick={handleSave} disabled={isSaving}>
        {isSaving ? "Enregistrement…" : "Enregistrer les préférences"}
      </Button>
    </div>
  )
}
