"use client"

import { useState, useMemo } from "react"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Star,
  Search,
  MapPin,
  ArrowRight,
  Trash2,
  Flag,
} from "lucide-react"
import { MOCK_REVIEWS } from "@/lib/mock-data"
import { getInitials, formatDate } from "@/lib/helpers"
import { toast } from "sonner"

export default function AdminReviewsPage() {
  const [search, setSearch] = useState("")
  const [ratingFilter, setRatingFilter] = useState("all")

  const filteredReviews = useMemo(() => {
    let reviews = [...MOCK_REVIEWS]
    if (search) {
      const q = search.toLowerCase()
      reviews = reviews.filter(
        (r) =>
          r.comment.toLowerCase().includes(q) ||
          r.author.firstName.toLowerCase().includes(q) ||
          r.target.firstName.toLowerCase().includes(q)
      )
    }
    if (ratingFilter !== "all") {
      reviews = reviews.filter((r) => r.rating === Number(ratingFilter))
    }
    return reviews
  }, [search, ratingFilter])

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1
          className="text-2xl font-bold text-foreground"
          style={{ fontFamily: "var(--font-heading)" }}
        >
          Gestion des avis
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {filteredReviews.length} avis au total
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Rechercher dans les avis..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <Select value={ratingFilter} onValueChange={setRatingFilter}>
          <SelectTrigger className="w-full sm:w-40">
            <SelectValue placeholder="Note" />
          </SelectTrigger>
            <SelectContent>
            <SelectItem value="all">Toutes les notes</SelectItem>
            {[5, 4, 3, 2, 1].map((n) => (
              <SelectItem key={n} value={String(n)}>
                {n} étoile{n > 1 ? "s" : ""}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Reviews List */}
      <div className="flex flex-col gap-3">
        {filteredReviews.map((review) => (
          <Card key={review.id} className="border-border">
            <CardContent className="p-4">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex gap-3">
                  <Avatar className="h-10 w-10 shrink-0">
                    <AvatarFallback className="bg-primary/10 text-primary text-sm">
                      {getInitials(review.author.firstName, review.author.lastName)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-foreground">
                        {review.author.firstName} {review.author.lastName.charAt(0)}.
                      </span>
                      <ArrowRight className="h-3 w-3 text-muted-foreground" />
                      <span className="text-sm text-muted-foreground">
                        {review.target.firstName} {review.target.lastName.charAt(0)}.
                      </span>
                    </div>
                    <div className="mt-1 flex items-center gap-2">
                      <div className="flex items-center gap-0.5">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className={`h-3.5 w-3.5 ${
                              i < review.rating
                                ? "fill-accent text-accent"
                                : "text-border"
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-xs text-muted-foreground">
                        {formatDate(review.createdAt)}
                      </span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-foreground">
                      {review.comment}
                    </p>
                    <div className="mt-2 flex items-center gap-1 text-xs text-muted-foreground">
                      <MapPin className="h-3 w-3" />
                      {review.trip.departure} → {review.trip.destination}
                    </div>
                  </div>
                </div>
                <div className="flex gap-2 sm:shrink-0">
                  <Button
                    variant="outline"
                    size="sm"
                    className="gap-1 text-xs"
                    onClick={() => toast.success("Avis signalé (simulation)")}
                  >
                    <Flag className="h-3 w-3" />
                    Signaler
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="gap-1 text-xs text-destructive hover:bg-destructive hover:text-destructive-foreground"
                    onClick={() => toast.success("Avis supprimé (simulation)")}
                  >
                    <Trash2 className="h-3 w-3" />
                    Supprimer
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}

        {filteredReviews.length === 0 && (
          <div className="py-12 text-center">
            <Star className="mx-auto mb-4 h-12 w-12 text-muted-foreground/20" />
            <p className="text-muted-foreground">Aucun avis trouvé</p>
          </div>
        )}
      </div>
    </div>
  )
}
