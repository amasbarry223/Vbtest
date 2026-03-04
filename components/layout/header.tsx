"use client"

import Link from "next/link"
import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import {
  Car,
  Menu,
  Search,
  Plus,
  MessageSquare,
  User,
  LogIn,
  LogOut,
  MapPin,
  CalendarDays,
} from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { useAuth } from "@/contexts/AuthContext"
import { getInitials } from "@/lib/helpers"

const NAV_LINKS = [
  { href: "/rechercher", label: "Rechercher", icon: Search },
  { href: "/publier", label: "Publier un trajet", icon: Plus },
]

export function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [mounted, setMounted] = useState(false)
  const { user, isLoading, logout } = useAuth()
  const router = useRouter()
  const isLoggedIn = !!user

  useEffect(() => {
    queueMicrotask(() => setMounted(true))
  }, [])

  function handleLogout() {
    logout()
    router.push("/")
  }

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-card/95 shadow-none transition-[background-color,box-shadow] duration-300 supports-[backdrop-filter]:bg-card/80 supports-[backdrop-filter]:backdrop-blur" suppressHydrationWarning>
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 lg:px-8" suppressHydrationWarning>
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 transition-transform duration-200 hover:scale-105">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary" suppressHydrationWarning>
            <Car className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="text-xl font-bold tracking-tight text-foreground" style={{ fontFamily: "var(--font-heading)" }}>
            Blasira
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 md:flex" suppressHydrationWarning aria-label="Navigation principale">
          {NAV_LINKS.map((link) => (
            <Link key={link.href} href={link.href}>
              <Button variant="ghost" className="gap-2 text-muted-foreground transition-colors duration-200 hover:text-foreground">
                <link.icon className="h-4 w-4" />
                {link.label}
              </Button>
            </Link>
          ))}
        </nav>

        {/* Desktop Auth */}
        <div className="hidden items-center gap-2 md:flex" suppressHydrationWarning>
          {!mounted ? (
            <>
              <Link href="/connexion">
                <Button variant="ghost" className="gap-2">
                  <LogIn className="h-4 w-4" />
                  Connexion
                </Button>
              </Link>
              <Link href="/inscription">
                <Button className="gap-2">
                  Inscription
                </Button>
              </Link>
            </>
          ) : isLoading ? (
            <div className="h-9 w-24 animate-pulse rounded bg-muted" suppressHydrationWarning />
          ) : isLoggedIn && user ? (
            <>
              <Link href="/messages">
                <Button variant="ghost" size="icon" className="relative">
                  <MessageSquare className="h-5 w-5" />
                  <span className="absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] text-primary-foreground">
                    2
                  </span>
                </Button>
              </Link>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="gap-2 px-2">
                    <Avatar className="h-8 w-8">
                      <AvatarFallback className="bg-primary/10 text-primary text-sm">
                        {getInitials(user.firstName, user.lastName)}
                      </AvatarFallback>
                    </Avatar>
                    <span className="text-sm font-medium">{user.firstName}</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-48">
                  <DropdownMenuItem asChild>
                    <Link href="/profil">Mon profil</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/mes-trajets">Mes trajets</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/mes-reservations">Mes réservations</Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    className="text-destructive cursor-pointer"
                    onClick={handleLogout}
                  >
                    <LogOut className="mr-2 h-4 w-4" />
                    Se deconnecter
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </>
          ) : (
            <>
              <Link href="/connexion">
                <Button variant="ghost" className="gap-2">
                  <LogIn className="h-4 w-4" />
                  Connexion
                </Button>
              </Link>
              <Link href="/inscription">
                <Button className="gap-2">
                  Inscription
                </Button>
              </Link>
            </>
          )}
        </div>

        {/* Mobile Menu */}
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger asChild className="md:hidden">
            <Button variant="ghost" size="icon">
              <Menu className="h-5 w-5" />
              <span className="sr-only">Menu</span>
            </Button>
          </SheetTrigger>
              <SheetContent side="right" className="w-72">
            <nav className="mt-8 flex flex-col gap-2" aria-label="Navigation principale">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                >
                  <Button variant="ghost" className="w-full justify-start gap-3">
                    <link.icon className="h-5 w-5" />
                    {link.label}
                  </Button>
                </Link>
              ))}
              <div className="my-4 h-px bg-border" />
              {!mounted ? (
                <>
                  <Link href="/connexion" onClick={() => setIsOpen(false)}>
                    <Button variant="outline" className="w-full gap-2">
                      <LogIn className="h-4 w-4" />
                      Connexion
                    </Button>
                  </Link>
                  <Link href="/inscription" onClick={() => setIsOpen(false)}>
                    <Button className="w-full">Inscription</Button>
                  </Link>
                </>
              ) : isLoading ? null : isLoggedIn && user ? (
                <>
                  <Link href="/messages" onClick={() => setIsOpen(false)}>
                    <Button variant="ghost" className="w-full justify-start gap-3">
                      <MessageSquare className="h-5 w-5" />
                      Messages
                    </Button>
                  </Link>
                  <Link href="/mes-trajets" onClick={() => setIsOpen(false)}>
                    <Button variant="ghost" className="w-full justify-start gap-3">
                      <MapPin className="h-5 w-5" />
                      Mes trajets
                    </Button>
                  </Link>
                  <Link href="/mes-reservations" onClick={() => setIsOpen(false)}>
                    <Button variant="ghost" className="w-full justify-start gap-3">
                      <CalendarDays className="h-5 w-5" />
                      Mes réservations
                    </Button>
                  </Link>
                  <Link href="/profil" onClick={() => setIsOpen(false)}>
                    <Button variant="ghost" className="w-full justify-start gap-3">
                      <User className="h-5 w-5" />
                      Mon profil
                    </Button>
                  </Link>
                  <Button
                    variant="ghost"
                    className="w-full justify-start gap-3 text-destructive"
                    onClick={() => {
                      setIsOpen(false)
                      handleLogout()
                    }}
                  >
                    <LogOut className="h-5 w-5" />
                    Se deconnecter
                  </Button>
                </>
              ) : (
                <>
                  <Link href="/connexion" onClick={() => setIsOpen(false)}>
                    <Button variant="outline" className="w-full gap-2">
                      <LogIn className="h-4 w-4" />
                      Connexion
                    </Button>
                  </Link>
                  <Link href="/inscription" onClick={() => setIsOpen(false)}>
                    <Button className="w-full">Inscription</Button>
                  </Link>
                </>
              )}
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  )
}
