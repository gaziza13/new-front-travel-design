"use client"

import Image from "next/image"
import { 
  Sparkles, 
  Map, 
  Heart, 
  Shield, 
  Calendar,
  Users,
  ArrowRight
} from "lucide-react"

const features = [
  {
    id: "ai-chat",
    icon: Sparkles,
    title: "AI Planner",
    description: "Smart assistant creates personalized itineraries based on your preferences, budget, and travel style.",
    size: "large",
  },
  {
    id: "map",
    icon: Map,
    title: "Interactive Map",
    description: "Visualize your route, mark visited places, and plan your next adventures.",
    size: "medium",
    image: "/images/destination-2.jpg",
  },
  {
    id: "wishlist",
    icon: Heart,
    title: "Wishlist",
    description: "Save favorite places and get notified about great deals.",
    size: "small",
  },
  {
    id: "safety",
    icon: Shield,
    title: "Safety Info",
    description: "Up-to-date information on visas, vaccinations, and local restrictions.",
    size: "small",
  },
  {
    id: "events",
    icon: Calendar,
    title: "Events & Weather",
    description: "Learn about festivals, concerts, and weather conditions on your travel dates.",
    size: "medium",
    image: "/images/destination-3.jpg",
  },
  {
    id: "community",
    icon: Users,
    title: "Community",
    description: "Share experiences with other travelers and find travel companions.",
    size: "small",
  },
]

function FeatureCard({ feature }: { feature: typeof features[0] }) {
  const Icon = feature.icon

  if (feature.size === "large") {
    return (
      <div className="group relative col-span-1 sm:col-span-2 row-span-2 bg-primary rounded-3xl p-8 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-64 h-64 bg-accent rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-primary-foreground rounded-full blur-3xl" />
        </div>

        <div className="relative z-10 h-full flex flex-col justify-between">
          <div>
            <div className="inline-flex items-center justify-center h-14 w-14 rounded-2xl bg-primary-foreground/20 mb-6">
              <Icon className="h-7 w-7 text-primary-foreground" />
            </div>
            <h3 className="text-3xl font-serif font-medium text-primary-foreground mb-4">
              {feature.title}
            </h3>
            <p className="text-primary-foreground/80 text-lg leading-relaxed max-w-md">
              {feature.description}
            </p>
          </div>

          <div className="flex items-center gap-2 text-primary-foreground group-hover:gap-4 transition-all cursor-pointer mt-8">
            <span className="font-medium">Try it out</span>
            <ArrowRight className="h-5 w-5" />
          </div>
        </div>
      </div>
    )
  }

  if (feature.size === "medium") {
    return (
      <div className="group relative col-span-1 sm:col-span-2 bg-card rounded-3xl overflow-hidden border border-border hover:border-accent/50 transition-colors">
        {feature.image && (
          <div className="absolute inset-0">
            <Image
              src={feature.image || "/placeholder.svg"}
              alt={feature.title}
              fill
              className="object-cover opacity-30 group-hover:opacity-40 group-hover:scale-105 transition-all duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-card via-card/80 to-transparent" />
          </div>
        )}

        <div className="relative z-10 p-6 h-full flex flex-col justify-end min-h-[200px]">
          <div className="inline-flex items-center justify-center h-12 w-12 rounded-xl bg-secondary mb-4">
            <Icon className="h-6 w-6 text-foreground" />
          </div>
          <h3 className="text-xl font-semibold text-foreground mb-2">
            {feature.title}
          </h3>
          <p className="text-muted-foreground text-sm leading-relaxed">
            {feature.description}
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="group relative bg-card rounded-3xl p-6 border border-border hover:border-accent/50 hover:shadow-lg hover:shadow-accent/5 transition-all duration-300">
      <div className="inline-flex items-center justify-center h-12 w-12 rounded-xl bg-secondary mb-4 group-hover:bg-accent/10 transition-colors">
        <Icon className="h-6 w-6 text-foreground group-hover:text-accent transition-colors" />
      </div>
      <h3 className="text-lg font-semibold text-foreground mb-2">
        {feature.title}
      </h3>
      <p className="text-muted-foreground text-sm leading-relaxed">
        {feature.description}
      </p>
    </div>
  )
}

export function Features() {
  return (
    <section id="features" className="py-24 lg:py-32 bg-background">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl mb-16">
          <span className="text-sm font-medium text-accent uppercase tracking-widest">
            Features
          </span>
          <h2 className="mt-4 text-4xl sm:text-5xl font-serif font-medium tracking-tight text-foreground text-balance">
            Everything for the perfect trip
          </h2>
          <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
            We combine cutting-edge technology and expertise to make every journey 
            unforgettable.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {features.map((feature) => (
            <FeatureCard key={feature.id} feature={feature} />
          ))}
        </div>
      </div>
    </section>
  )
}
