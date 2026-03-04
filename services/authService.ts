/**
 * Service auth (mock) : délégation vers MOCK_USERS et localStorage.
 * Phase 4 : bascule vers api.request() pour login/register/logout.
 */

import type { User } from "@/lib/types"
import { MOCK_USERS } from "@/lib/mock-data"

const STORAGE_KEY = "blasira_user_id"
const STORAGE_KEY_USER = "blasira_user"

export interface RegisterProfile {
  firstName: string
  lastName: string
  email: string
  phone: string
  university?: string
  universityPlaceId?: string
  role: "passager" | "conducteur"
}

export async function login(
  email: string,
  password: string
): Promise<{ success: boolean; error?: string; user?: User }> {
  const normalizedEmail = email.trim().toLowerCase()
  const u = MOCK_USERS.find((x) => x.email.toLowerCase() === normalizedEmail)
  if (!u) {
    return { success: false, error: "Email ou mot de passe incorrect." }
  }
  if (password !== "password") {
    return { success: false, error: "Email ou mot de passe incorrect." }
  }
  if (typeof window !== "undefined") {
    localStorage.setItem(STORAGE_KEY, u.id)
    localStorage.setItem(STORAGE_KEY_USER, JSON.stringify(u))
  }
  return { success: true, user: u }
}

export async function register(
  profile: RegisterProfile
): Promise<{ success: boolean; error?: string; user?: User }> {
  const existing = MOCK_USERS.some(
    (x) => x.email.toLowerCase() === profile.email.trim().toLowerCase()
  )
  if (existing) {
    return { success: false, error: "Un compte existe déjà avec cet email." }
  }
  const newUser: User = {
    id: "u_new_" + Date.now(),
    firstName: profile.firstName,
    lastName: profile.lastName,
    email: profile.email,
    phone: profile.phone,
    avatar: "",
    university: profile.university,
    role: profile.role,
    badge: "nouveau",
    rating: 0,
    totalTrips: 0,
    memberSince: new Date().toISOString().slice(0, 10),
    isVerified: false,
  }
  if (typeof window !== "undefined") {
    localStorage.setItem(STORAGE_KEY, newUser.id)
    localStorage.setItem(STORAGE_KEY_USER, JSON.stringify(newUser))
  }
  return { success: true, user: newUser }
}

export function logout(): void {
  if (typeof window !== "undefined") {
    localStorage.removeItem(STORAGE_KEY)
    localStorage.removeItem(STORAGE_KEY_USER)
  }
}

export function getStoredUser(): User | null {
  if (typeof window === "undefined") return null
  const storedUserJson = localStorage.getItem(STORAGE_KEY_USER)
  if (storedUserJson) {
    try {
      const u = JSON.parse(storedUserJson) as User
      if (u?.id) return u
    } catch {
      const storedId = localStorage.getItem(STORAGE_KEY)
      if (storedId) {
        const u = MOCK_USERS.find((x) => x.id === storedId)
        return u ?? null
      }
    }
  } else {
    const storedId = localStorage.getItem(STORAGE_KEY)
    if (storedId) {
      const u = MOCK_USERS.find((x) => x.id === storedId)
      return u ?? null
    }
  }
  return null
}

export async function requestPasswordReset(
  emailOrPhone: string
): Promise<{ success: boolean; error?: string }> {
  const found = MOCK_USERS.some(
    (x) =>
      x.email.toLowerCase() === emailOrPhone.trim().toLowerCase() ||
      x.phone.replace(/\s/g, "") === emailOrPhone.replace(/\s/g, "")
  )
  if (!found) {
    return {
      success: false,
      error: "Aucun compte associé à cet email ou numéro.",
    }
  }
  return { success: true }
}
