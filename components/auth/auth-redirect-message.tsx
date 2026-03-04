"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"

export function AuthRedirectMessage() {
  const router = useRouter()
  useEffect(() => {
    router.replace("/connexion")
  }, [router])
  return (
    <div className="flex min-h-[40vh] items-center justify-center" aria-live="polite">
      <p className="text-muted-foreground">Redirection…</p>
    </div>
  )
}
