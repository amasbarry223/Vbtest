"use client"

import { Suspense } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { MessageSquare, ArrowLeft } from "lucide-react"
import { useAuth } from "@/contexts/AuthContext"
import { useBlasiraStore } from "@/contexts/BlasiraStoreContext"
import { getInitials, timeAgo } from "@/lib/helpers"
import { getPlaceLabel } from "@/lib/place-helpers"
import { AuthRedirectMessage } from "@/components/auth/auth-redirect-message"

function MessagesContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { user } = useAuth()
  const { getConversations } = useBlasiraStore()
  const tripId = searchParams.get("trip")

  if (!user) return <AuthRedirectMessage />

  const conversations = getConversations(user.id)
  const other = (conv: { participants: { id: string; firstName: string; lastName: string }[] }) =>
    conv.participants.find((p) => p.id !== user.id)!

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 lg:px-8">
      <h1
        className="text-3xl font-bold text-foreground"
        style={{ fontFamily: "var(--font-heading)" }}
      >
        Messages
      </h1>
      <p className="mt-2 text-muted-foreground">
        Échangez avec les conducteurs et passagers de vos trajets.
      </p>

      {conversations.length === 0 ? (
        <Card className="mt-8 border-border">
          <CardContent className="flex flex-col items-center justify-center py-16 text-center">
            <MessageSquare className="mb-4 h-12 w-12 text-muted-foreground/50" />
            <h3 className="text-lg font-semibold text-foreground">
              Aucun message
            </h3>
            <p className="mt-2 max-w-sm text-sm text-muted-foreground">
              Vos conversations avec les conducteurs et passagers apparaîtront ici.
            </p>
            <Button asChild className="mt-6" variant="outline">
              <Link href="/rechercher">Rechercher un trajet</Link>
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="mt-8 flex flex-col gap-2">
          {conversations.map((conv) => {
            const otherUser = other(conv)
            return (
              <Link key={conv.id} href={`/messages/${conv.id}`}>
                <Card className="border-border transition-colors hover:bg-muted/50">
                  <CardContent className="flex items-center gap-4 p-4">
                    <Avatar className="h-12 w-12">
                      <AvatarFallback className="bg-primary/10 text-primary">
                        {getInitials(otherUser.firstName, otherUser.lastName)}
                      </AvatarFallback>
                    </Avatar>
                    <div className="min-w-0 flex-1">
                      <p className="font-medium text-foreground">
                        {otherUser.firstName} {otherUser.lastName}
                      </p>
                      <p className="truncate text-sm text-muted-foreground">
                        {conv.lastMessage.content}
                      </p>
                      {"trip" in conv && conv.trip && (
                        <p className="text-xs text-muted-foreground">
                          Trajet : {conv.trip.departure} → {conv.trip.destination}
                        </p>
                      )}
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      <span className="text-xs text-muted-foreground">
                        {timeAgo(conv.lastMessage.timestamp)}
                      </span>
                      {conv.unreadCount > 0 && (
                        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[10px] text-primary-foreground">
                          {conv.unreadCount}
                        </span>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </Link>
            )
          })}
        </div>
      )}
    </div>
  )
}

export default function MessagesPage() {
  return (
    <Suspense fallback={
      <div className="mx-auto max-w-4xl px-4 py-8 lg:px-8">
        <p className="text-muted-foreground">Chargement...</p>
      </div>
    }>
      <MessagesContent />
    </Suspense>
  )
}
