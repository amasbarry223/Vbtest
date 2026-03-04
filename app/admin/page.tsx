"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
import {
  Bar,
  BarChart,
  Line,
  LineChart,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts"
import {
  Users,
  Route,
  TrendingUp,
  Banknote,
  UserPlus,
  Car,
  ArrowUp,
  ArrowDown,
} from "lucide-react"
import { useBlasiraStore } from "@/contexts/BlasiraStoreContext"
import { formatPrice } from "@/lib/helpers"
import Link from "next/link"

// ---- Chart Data ----
const monthlyTrips = [
  { month: "Sep", trips: 420 },
  { month: "Oct", trips: 580 },
  { month: "Nov", trips: 650 },
  { month: "Dec", trips: 490 },
  { month: "Jan", trips: 720 },
  { month: "Fev", trips: 890 },
  { month: "Mar", trips: 1024 },
]

const monthlyUsers = [
  { month: "Sep", new: 95, active: 620 },
  { month: "Oct", new: 120, active: 710 },
  { month: "Nov", new: 145, active: 830 },
  { month: "Dec", new: 110, active: 780 },
  { month: "Jan", new: 160, active: 950 },
  { month: "Fev", new: 175, active: 1080 },
  { month: "Mar", new: 187, active: 1203 },
]

const vehicleDistribution = [
  { name: "Voiture", value: 65 },
  { name: "Moto", value: 35 },
]

const routePopularity = [
  { route: "Bamako-Koulikoro", count: 234 },
  { route: "ACI-Universite", count: 567 },
  { route: "Bamako-Segou", count: 189 },
  { route: "Kalaban-Centre", count: 412 },
  { route: "Bamako-Sikasso", count: 156 },
]

// Compute colors in JS
const PIE_COLORS = ["#2f9e6e", "#d4943a"]

function StatCard({
  title,
  value,
  icon: Icon,
  change,
  changeLabel,
  href,
}: {
  title: string
  value: string
  icon: React.ComponentType<{ className?: string }>
  change: number
  changeLabel: string
  href?: string
}) {
  const isPositive = change > 0
  const isNeutral = change === 0
  const content = (
    <Card className="border-border h-full">
      <CardContent className="p-5">
        <div className="flex items-start justify-between">
          <div className="flex flex-col gap-1">
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              {title}
            </span>
            <span
              className="text-2xl font-bold text-foreground"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              {value}
            </span>
          </div>
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
            <Icon className="h-5 w-5 text-primary" />
          </div>
        </div>
        <div className="mt-3 flex items-center gap-1 text-xs">
          {isNeutral ? (
            <span className="text-muted-foreground">{changeLabel}</span>
          ) : (
            <>
              {isPositive ? (
                <ArrowUp className="h-3 w-3 text-success" />
              ) : (
                <ArrowDown className="h-3 w-3 text-destructive" />
              )}
              <span
                className={isPositive ? "font-medium text-success" : "font-medium text-destructive"}
              >
                {isPositive ? "+" : ""}
                {change}%
              </span>
              <span className="text-muted-foreground">{changeLabel}</span>
            </>
          )}
        </div>
      </CardContent>
    </Card>
  )
  if (href) {
    return (
      <Link href={href} className="block transition-opacity hover:opacity-90">
        {content}
      </Link>
    )
  }
  return content
}

export default function AdminDashboard() {
  const { getAdminStats } = useBlasiraStore()
  const stats = getAdminStats()

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1
          className="text-2xl font-bold text-foreground"
          style={{ fontFamily: "var(--font-heading)" }}
        >
          Tableau de bord
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Vue d&apos;ensemble de la plateforme Blasira. Les graphiques ci-dessous utilisent des données de démonstration.
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Utilisateurs"
          value={stats.totalUsers.toLocaleString("fr-FR")}
          icon={Users}
          change={0}
          changeLabel="données en direct"
          href="/admin/utilisateurs"
        />
        <StatCard
          title="Trajets actifs"
          value={stats.activeTrips.toLocaleString("fr-FR")}
          icon={Route}
          change={0}
          changeLabel={`sur ${stats.totalTrips} total`}
          href="/admin/trajets"
        />
        <StatCard
          title="Réservations"
          value={stats.totalBookings.toLocaleString("fr-FR")}
          icon={TrendingUp}
          change={0}
          changeLabel="données en direct"
          href="/admin/trajets"
        />
        <StatCard
          title="Volume (estimation)"
          value={formatPrice(stats.totalRevenue)}
          icon={Banknote}
          change={0}
          changeLabel="prix × places confirmées"
        />
      </div>

      {/* Charts Row 1 */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Trips Chart */}
        <Card className="border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Car className="h-4 w-4 text-primary" />
              Trajets par mois
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                trips: {
                  label: "Trajets",
                  color: "#2f9e6e",
                },
              }}
              className="h-[280px]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={monthlyTrips}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis
                    dataKey="month"
                    axisLine={false}
                    tickLine={false}
                    className="text-xs"
                  />
                  <YAxis axisLine={false} tickLine={false} className="text-xs" />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar
                    dataKey="trips"
                    fill="var(--color-trips)"
                    radius={[6, 6, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Users Chart */}
        <Card className="border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <UserPlus className="h-4 w-4 text-primary" />
              Croissance des utilisateurs
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                new: {
                  label: "Nouveaux",
                  color: "#2f9e6e",
                },
                active: {
                  label: "Actifs",
                  color: "#d4943a",
                },
              }}
              className="h-[280px]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={monthlyUsers}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis
                    dataKey="month"
                    axisLine={false}
                    tickLine={false}
                    className="text-xs"
                  />
                  <YAxis axisLine={false} tickLine={false} className="text-xs" />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Line
                    type="monotone"
                    dataKey="active"
                    stroke="var(--color-active)"
                    strokeWidth={2}
                    dot={false}
                  />
                  <Line
                    type="monotone"
                    dataKey="new"
                    stroke="var(--color-new)"
                    strokeWidth={2}
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row 2 */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Vehicle Distribution */}
        <Card className="border-border">
          <CardHeader>
            <CardTitle className="text-base">Répartition véhicules</CardTitle>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                voiture: { label: "Voiture", color: "#2f9e6e" },
                moto: { label: "Moto", color: "#d4943a" },
              }}
              className="mx-auto h-[200px]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={vehicleDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={80}
                    dataKey="value"
                    nameKey="name"
                    strokeWidth={2}
                  >
                    {vehicleDistribution.map((_, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={PIE_COLORS[index % PIE_COLORS.length]}
                      />
                    ))}
                  </Pie>
                  <ChartTooltip content={<ChartTooltipContent />} />
                </PieChart>
              </ResponsiveContainer>
            </ChartContainer>
            <div className="mt-2 flex justify-center gap-4">
              {vehicleDistribution.map((item, i) => (
                <div key={item.name} className="flex items-center gap-1.5 text-sm">
                  <div
                    className="h-3 w-3 rounded-full"
                    style={{ backgroundColor: PIE_COLORS[i] }}
                  />
                  <span className="text-muted-foreground">
                    {item.name} ({item.value}%)
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Popular Routes */}
        <Card className="border-border lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-base">Routes populaires</CardTitle>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                count: {
                  label: "Trajets",
                  color: "#2f9e6e",
                },
              }}
              className="h-[240px]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={routePopularity} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                  <XAxis type="number" axisLine={false} tickLine={false} className="text-xs" />
                  <YAxis
                    type="category"
                    dataKey="route"
                    axisLine={false}
                    tickLine={false}
                    width={120}
                    className="text-xs"
                  />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar
                    dataKey="count"
                    fill="var(--color-count)"
                    radius={[0, 6, 6, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
