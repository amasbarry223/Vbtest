"use client"

import React, { createContext, useCallback, useContext, useEffect, useState } from "react"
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

interface AuthContextValue {
  user: User | null
  isLoading: boolean
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>
  register: (profile: RegisterProfile) => Promise<{ success: boolean; error?: string }>
  logout: () => void
  requestPasswordReset: (emailOrPhone: string) => Promise<{ success: boolean; error?: string }>
  updateUser: (updates: Partial<Pick<User, "bio">>) => void
}

const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(() => typeof window !== "undefined")

  useEffect(() => {
    if (typeof window === "undefined") return
    const storedUserJson = localStorage.getItem(STORAGE_KEY_USER)
    let userToSet: User | null = null
    if (storedUserJson) {
      try {
        const u = JSON.parse(storedUserJson) as User
        if (u?.id) userToSet = u
      } catch {
        const storedId = localStorage.getItem(STORAGE_KEY)
        if (storedId) {
          const u = MOCK_USERS.find((x) => x.id === storedId)
          userToSet = u ?? null
        }
      }
    } else {
      const storedId = localStorage.getItem(STORAGE_KEY)
      if (storedId) {
        const u = MOCK_USERS.find((x) => x.id === storedId)
        userToSet = u ?? null
      }
    }
    queueMicrotask(() => {
      if (userToSet) setUser(userToSet)
      setIsLoading(false)
    })
  }, [])

  const login = useCallback(async (email: string, password: string) => {
    const normalizedEmail = email.trim().toLowerCase()
    const u = MOCK_USERS.find(
      (x) => x.email.toLowerCase() === normalizedEmail
    )
    if (!u) {
      return { success: false, error: "Email ou mot de passe incorrect." }
    }
    if (password !== "password") {
      return { success: false, error: "Email ou mot de passe incorrect." }
    }
    setUser(u)
    if (typeof window !== "undefined") {
      localStorage.setItem(STORAGE_KEY, u.id)
      localStorage.setItem(STORAGE_KEY_USER, JSON.stringify(u))
    }
    return { success: true }
  }, [])

  const register = useCallback(async (profile: RegisterProfile) => {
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
    setUser(newUser)
    if (typeof window !== "undefined") {
      localStorage.setItem(STORAGE_KEY, newUser.id)
      localStorage.setItem(STORAGE_KEY_USER, JSON.stringify(newUser))
    }
    return { success: true }
  }, [])

  const logout = useCallback(() => {
    setUser(null)
    if (typeof window !== "undefined") {
      localStorage.removeItem(STORAGE_KEY)
      localStorage.removeItem(STORAGE_KEY_USER)
    }
  }, [])

  const requestPasswordReset = useCallback(async (emailOrPhone: string) => {
    const found = MOCK_USERS.some(
      (x) =>
        x.email.toLowerCase() === emailOrPhone.trim().toLowerCase() ||
        x.phone.replace(/\s/g, "") === emailOrPhone.replace(/\s/g, "")
    )
    if (!found) {
      return { success: false, error: "Aucun compte associe a cet email ou numero." }
    }
    return { success: true }
  }, [])

  const updateUser = useCallback((updates: Partial<Pick<User, "bio">>) => {
    setUser((prev) => {
      if (!prev) return prev
      const next = { ...prev, ...updates }
      if (typeof window !== "undefined") {
        localStorage.setItem(STORAGE_KEY_USER, JSON.stringify(next))
      }
      return next
    })
  }, [])

  const value: AuthContextValue = {
    user,
    isLoading,
    login,
    register,
    logout,
    requestPasswordReset,
    updateUser,
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext)
  if (!ctx) {
    throw new Error("useAuth must be used within AuthProvider")
  }
  return ctx
}
