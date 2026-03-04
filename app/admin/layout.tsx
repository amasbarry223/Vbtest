"use client"

import { useState, useEffect, type ReactNode } from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import {
  LayoutDashboard,
  Users,
  Route,
  AlertTriangle,
  MessageSquare,
  Settings,
  Car,
  Menu,
  LogOut,
  ChevronRight,
} from "lucide-react"
import { useAuth } from "@/contexts/AuthContext"

const ADMIN_LINKS = [
  {
    href: "/admin",
    label: "Tableau de bord",
    icon: LayoutDashboard,
  },
  {
    href: "/admin/utilisateurs",
    label: "Utilisateurs",
    icon: Users,
  },
  {
    href: "/admin/trajets",
    label: "Trajets",
    icon: Route,
  },
  {
    href: "/admin/incidents",
    label: "Incidents",
    icon: AlertTriangle,
  },
  {
    href: "/admin/avis",
    label: "Avis",
    icon: MessageSquare,
  },
  {
    href: "/admin/parametres",
    label: "Paramètres",
    icon: Settings,
  },
]

function SidebarContent({
  pathname,
  onLinkClick,
  onLogout,
}: {
  pathname: string
  onLinkClick?: () => void
  onLogout?: () => void
}) {
  return (
    <div className="flex h-full flex-col bg-sidebar text-sidebar-foreground">
      {/* Logo */}
      <div className="flex h-16 items-center gap-2 border-b border-sidebar-border px-4">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-sidebar-primary">
          <Car className="h-4 w-4 text-sidebar-primary-foreground" />
        </div>
        <span
          className="text-lg font-bold tracking-tight"
          style={{ fontFamily: "var(--font-heading)" }}
        >
          Blasira
        </span>
        <span className="ml-1 rounded-md bg-sidebar-accent px-1.5 py-0.5 text-[10px] font-semibold uppercase text-sidebar-accent-foreground">
          Admin
        </span>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto px-3 py-4">
        <div className="flex flex-col gap-1">
          {ADMIN_LINKS.map((link) => {
            const isActive =
              link.href === "/admin"
                ? pathname === "/admin"
                : pathname.startsWith(link.href)
            return (
              <Link key={link.href} href={link.href} onClick={onLinkClick}>
                <Button
                  variant="ghost"
                  className={`w-full justify-start gap-3 text-sm ${
                    isActive
                      ? "bg-sidebar-accent text-sidebar-accent-foreground font-medium"
                      : "text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-accent-foreground"
                  }`}
                >
                  <link.icon className="h-4 w-4" />
                  {link.label}
                </Button>
              </Link>
            )
          })}
        </div>
      </nav>

      {/* Footer */}
      <div className="border-t border-sidebar-border p-4">
        <div className="flex items-center gap-3">
          <Avatar className="h-9 w-9">
            <AvatarFallback className="bg-sidebar-primary text-sidebar-primary-foreground text-xs">
              AD
            </AvatarFallback>
          </Avatar>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium">Admin</p>
            <p className="truncate text-xs text-sidebar-foreground/50">
              admin@blasira.ml
            </p>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 text-sidebar-foreground/50 hover:text-sidebar-foreground"
            onClick={() => onLogout?.()}
            type="button"
          >
            <LogOut className="h-4 w-4" />
            <span className="sr-only">Déconnexion</span>
          </Button>
        </div>
      </div>
    </div>
  )
}

export default function AdminLayout({
  children,
}: {
  children: ReactNode
}) {
  const pathname = usePathname()
  const router = useRouter()
  const { logout } = useAuth()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [mounted, setMounted] = useState(false)

  const handleLogout = () => {
    logout()
    router.push("/")
  }

  // Montage client uniquement pour éviter le mismatch d'hydratation (extensions navigateur)
  // eslint-disable-next-line react-hooks/set-state-in-effect -- pattern volontaire pour rendu client-only
  useEffect(() => setMounted(true), [])

  if (!mounted) {
    return (
      <div className="flex h-screen items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-3 text-muted-foreground">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-sidebar-border border-t-sidebar-primary" />
          <p className="text-sm">Chargement...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex h-screen bg-background">
      {/* Desktop Sidebar */}
      <aside className="hidden w-64 shrink-0 lg:block">
        <SidebarContent pathname={pathname} onLogout={handleLogout} />
      </aside>

      {/* Main Area */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Top Bar */}
        <header className="flex h-14 items-center gap-3 border-b border-border bg-card px-4 lg:px-6">
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild className="lg:hidden">
              <Button variant="ghost" size="icon">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-64 p-0">
              <SidebarContent
                pathname={pathname}
                onLinkClick={() => setMobileOpen(false)}
                onLogout={handleLogout}
              />
            </SheetContent>
          </Sheet>

          <nav className="flex items-center gap-1.5 text-sm text-muted-foreground" aria-label="Fil d'Ariane">
            <Link href="/" className="hover:text-foreground">
              Accueil
            </Link>
            <ChevronRight className="h-4 w-4 shrink-0" />
            <span className="font-medium text-foreground">
              {ADMIN_LINKS.find(
                (l) =>
                  l.href === "/admin"
                    ? pathname === "/admin"
                    : pathname.startsWith(l.href)
              )?.label ?? "Administration"}
            </span>
          </nav>

          <div className="flex-1" />

          <span className="text-sm text-muted-foreground" aria-hidden>
            {ADMIN_LINKS.find(
              (l) =>
                l.href === "/admin"
                  ? pathname === "/admin"
                  : pathname.startsWith(l.href)
            )?.label ?? "Administration"}
          </span>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-4 lg:p-6">{children}</main>
      </div>
    </div>
  )
}
