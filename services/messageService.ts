/**
 * Service messagerie (mock) : logique métier extraite du store.
 */

import type { Message, Conversation, User } from "@/lib/types"
import { MOCK_MESSAGES } from "@/lib/mock-data"

type SetStateMessages = (updater: (prev: Message[]) => Message[]) => void

function nextId(prefix: string, existing: { id: string }[]): string {
  const max = existing.reduce((acc, x) => {
    const n = parseInt(x.id.replace(prefix, ""), 10)
    return isNaN(n) ? acc : Math.max(acc, n)
  }, 0)
  return `${prefix}${max + 1}`
}

function getConversationId(userId1: string, userId2: string): string {
  return `c_${[userId1, userId2].sort().join("_")}`
}

export function getConversations(userId: string, messages: Message[]): Conversation[] {
  const byOther = new Map<string, { otherUser: User; messages: Message[] }>()
  for (const m of messages) {
    if (m.sender.id !== userId && m.receiver.id !== userId) continue
    const otherId = m.sender.id === userId ? m.receiver.id : m.sender.id
    const otherUser = m.sender.id === userId ? m.receiver : m.sender
    if (!byOther.has(otherId)) {
      byOther.set(otherId, { otherUser, messages: [] })
    }
    byOther.get(otherId)!.messages.push(m)
  }
  return Array.from(byOther.entries())
    .map(([otherId, { otherUser, messages: msgs }]) => {
      const sorted = [...msgs].sort(
        (a, b) =>
          new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime()
      )
      const lastMessage = sorted[sorted.length - 1]
      const unreadCount = msgs.filter(
        (m) => m.receiver.id === userId && !m.isRead
      ).length
      return {
        id: getConversationId(userId, otherId),
        participants: [otherUser],
        lastMessage,
        unreadCount,
      } as Conversation
    })
    .sort(
      (a, b) =>
        new Date(b.lastMessage.timestamp).getTime() -
        new Date(a.lastMessage.timestamp).getTime()
    )
}

export function getMessages(convId: string, messages: Message[]): Message[] {
  if (!convId.startsWith("c_")) return []
  const parts = convId.slice(2).split("_")
  if (parts.length < 2) return []
  const [id1, id2] = parts
  return messages
    .filter(
      (m) =>
        (m.sender.id === id1 && m.receiver.id === id2) ||
        (m.sender.id === id2 && m.receiver.id === id1)
    )
    .sort(
      (a, b) =>
        new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime()
    )
}

export function sendMessage(
  sender: User,
  receiver: User,
  content: string,
  messages: Message[],
  setMessages: SetStateMessages
): Message {
  const id = nextId("m", messages)
  const message: Message = {
    id,
    sender,
    receiver,
    content: content.trim(),
    timestamp: new Date().toISOString(),
    isRead: false,
  }
  setMessages((prev) => [...prev, message])
  return message
}

export function markConversationAsRead(
  convId: string,
  userId: string,
  messages: Message[],
  setMessages: SetStateMessages
): void {
  const msgs = getMessages(convId, messages)
  const toMark = msgs.filter((m) => m.receiver.id === userId && !m.isRead)
  if (toMark.length === 0) return
  const ids = new Set(toMark.map((m) => m.id))
  setMessages((prev) =>
    prev.map((m) => (ids.has(m.id) ? { ...m, isRead: true } : m))
  )
}

export function getInitialMessages(): Message[] {
  return [...MOCK_MESSAGES]
}
