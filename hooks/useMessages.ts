"use client"

import { useBlasiraStore } from "@/contexts/BlasiraStoreContext"
import type { User } from "@/lib/types"

/**
 * Hook messagerie : API conversations et messages (délégation au store).
 */
export function useMessages() {
  const store = useBlasiraStore()
  return {
    getConversations: store.getConversations,
    getMessages: store.getMessages,
    sendMessage: (sender: User, receiver: User, content: string) =>
      store.sendMessage(sender, receiver, content),
    markConversationAsRead: store.markConversationAsRead,
  }
}
