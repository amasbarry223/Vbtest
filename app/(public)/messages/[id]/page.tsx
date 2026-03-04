"use client"

import { use, useEffect, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { notFound } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { ArrowLeft, Send } from "lucide-react"
import { useAuth } from "@/contexts/AuthContext"
import { useBlasiraStore } from "@/contexts/BlasiraStoreContext"
import { getInitials } from "@/lib/helpers"
import { format } from "date-fns"
import { fr } from "date-fns/locale"
import { toast } from "sonner"
import type { User } from "@/lib/types"
import { AuthRedirectMessage } from "@/components/auth/auth-redirect-message"

function parseConvId(convId: string): [string, string] | null {
  if (!convId.startsWith("c_")) return null
  const parts = convId.slice(2).split("_")
  if (parts.length < 2) return null
  return [parts[0], parts[1]]
}

export default function ConversationPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id: convId } = use(params)
  const router = useRouter()
  const { user } = useAuth()
  const {
    getMessages,
    sendMessage,
    getUser,
    markConversationAsRead,
  } = useBlasiraStore()
  const [newMessage, setNewMessage] = useState("")

  useEffect(() => {
    if (user) markConversationAsRead(convId, user.id)
  }, [convId, user, markConversationAsRead])

  if (!user) return <AuthRedirectMessage />

  const ids = parseConvId(convId)
  if (!ids || !ids.includes(user.id)) notFound()

  const messages = getMessages(convId)
  const otherId = ids[0] === user.id ? ids[1] : ids[0]
  const otherFromMessage =
    messages.length > 0
      ? messages[0].sender.id === user.id
        ? messages[0].receiver
        : messages[0].sender
      : null
  const other: User | null = otherFromMessage ?? getUser(otherId) ?? null

  if (!other) notFound()

  function handleSend(e: React.FormEvent) {
    e.preventDefault()
    if (!newMessage.trim()) return
    sendMessage(user, other, newMessage.trim())
    setNewMessage("")
    toast.success("Message envoyé")
  }

  const conv = {
    id: convId,
    participants: [user, other],
    lastMessage: messages[messages.length - 1],
    trip: undefined as undefined | { departure: string; destination: string },
  }

  return (
    <div className="mx-auto flex max-w-2xl flex-col px-4 py-8 lg:px-8">
      <Link href="/messages">
        <Button variant="ghost" className="mb-6 gap-2 text-muted-foreground">
          <ArrowLeft className="h-4 w-4" />
          Retour aux messages
        </Button>
      </Link>

      <Card className="flex flex-1 flex-col border-border">
        <CardContent className="flex flex-col p-0">
          <div className="border-b border-border p-4">
            <div className="flex items-center gap-3">
              <Avatar className="h-10 w-10">
                <AvatarFallback className="bg-primary/10 text-primary">
                  {getInitials(other.firstName, other.lastName)}
                </AvatarFallback>
              </Avatar>
              <div>
                <p className="font-medium text-foreground">
                  {other.firstName} {other.lastName}
                </p>
                {conv.trip && (
                  <p className="text-xs text-muted-foreground">
                    Trajet : {conv.trip.departure} → {conv.trip.destination}
                  </p>
                )}
              </div>
            </div>
          </div>

          <div className="flex min-h-[300px] flex-1 flex-col gap-4 overflow-y-auto p-4">
            {messages.length === 0 ? (
              <p className="py-8 text-center text-sm text-muted-foreground">
                Aucun message. Envoyez le premier !
              </p>
            ) : (
              messages.map((msg) => {
                const isMe = msg.sender.id === user.id
                return (
                  <div
                    key={msg.id}
                    className={`flex ${isMe ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[80%] rounded-2xl px-4 py-2 ${
                        isMe
                          ? "bg-primary text-primary-foreground"
                          : "bg-muted text-foreground"
                      }`}
                    >
                      <p className="text-sm">{msg.content}</p>
                      <p
                        className={`mt-1 text-xs ${
                          isMe ? "text-primary-foreground/80" : "text-muted-foreground"
                        }`}
                      >
                        {format(new Date(msg.timestamp), "HH:mm · d MMM", {
                          locale: fr,
                        })}
                      </p>
                    </div>
                  </div>
                )
              })
            )}
          </div>

          <form
            onSubmit={handleSend}
            className="flex gap-2 border-t border-border p-4"
          >
            <Input
              placeholder="Écrire un message..."
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              className="flex-1"
            />
            <Button type="submit" size="icon" disabled={!newMessage.trim()}>
              <Send className="h-4 w-4" />
              <span className="sr-only">Envoyer</span>
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
