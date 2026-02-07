"use client"

import { useState } from "react"
import Image from "next/image"
import { ArrowRight, Star, MapPin, TrendingUp } from "lucide-react"
import { Button } from "@/components/ui/button"

const destinations = [
  {
    id: 1,
    name: "Kyoto",
    country: "Japan",
    image: "/images/destination-1.jpg",
    rating: 4.9,
    trips: "2.3K",
    tags: ["Culture", "Temples", "Cherry Blossom"],
    trending: true,
  },
  {
    id: 2,
    name: "Iceland",
    country: "Northern Lights",
    image: "/images/destination-2.jpg",
    rating: 4.8,
    trips: "1.8K",
    tags: ["Nature", "Geysers", "Waterfalls"],
    trending: false,
  },
  {
    id: 3,
    name: "Cinque Terre",
    country: "Italy",
    image: "/images/destination-3.jpg",
    rating: 4.7,
    trips: "3.1K",
    tags: ["Sea", "Food", "Romance"],
    trending: true,
  },
]

const categories = ["All", "Popular", "New", "Nearby"]

export function Destinations() {
  const [activeCategory, setActiveCategory] = useState("All")

  return (
    <section id="destinations" className="py-24 lg:py-32 bg-background">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-12">
          <div className="max-w-xl">
            <span className="text-sm font-medium text-accent uppercase tracking-widest">
              Destinations
            </span>
            <h2 className="mt-4 text-4xl sm:text-5xl font-serif font-medium tracking-tight text-foreground text-balance">
              Where to next?
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Popular destinations chosen by our community of travelers.
            </p>
          </div>

          {/* Categories */}
          <div className="flex items-center gap-2 flex-wrap">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  activeCategory === cat
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-muted-foreground hover:text-foreground"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Destinations Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {destinations.map((dest) => (
            <article
              key={dest.id}
              className="group relative bg-card rounded-3xl overflow-hidden border border-border hover:border-accent/50 transition-all duration-500 hover:shadow-xl hover:shadow-accent/5"
            >
              {/* Image */}
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={dest.image || "/placeholder.svg"}
                  alt={dest.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
                
                {/* Trending Badge */}
                {dest.trending && (
                  <div className="absolute top-4 left-4 flex items-center gap-1.5 px-3 py-1.5 bg-accent text-accent-foreground rounded-full text-xs font-medium">
                    <TrendingUp className="h-3 w-3" />
                    Trending
                  </div>
                )}

                {/* Rating */}
                <div className="absolute top-4 right-4 flex items-center gap-1 px-2.5 py-1.5 bg-background/80 backdrop-blur-sm rounded-full text-xs font-medium">
                  <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                  {dest.rating}
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div>
                    <h3 className="text-xl font-semibold text-foreground mb-1">
                      {dest.name}
                    </h3>
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                      <MapPin className="h-3.5 w-3.5" />
                      {dest.country}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-muted-foreground">Trips</div>
                    <div className="font-semibold text-foreground">{dest.trips}</div>
                  </div>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {dest.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 bg-secondary rounded-lg text-xs text-muted-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* CTA */}
                <Button variant="ghost" className="w-full justify-between group/btn hover:bg-accent hover:text-accent-foreground">
                  <span>Create itinerary</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                </Button>
              </div>
            </article>
          ))}
        </div>

        {/* View All */}
        <div className="text-center mt-12">
          <Button variant="outline" size="lg" className="rounded-full gap-2 bg-transparent">
            View all destinations
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </section>
  )
}
