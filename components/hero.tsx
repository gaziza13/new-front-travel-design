"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"
import { ArrowRight, Play, Sparkles, MapPin, Calendar } from "lucide-react"
import { Button } from "@/components/ui/button"

const stats = [
  { value: "50+", label: "Countries" },
  { value: "10K+", label: "Routes" },
  { value: "98%", label: "Satisfied" },
]

export function Hero() {
  const parallaxRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      if (parallaxRef.current) {
        const scrolled = window.scrollY
        parallaxRef.current.style.transform = `translateY(${scrolled * 0.3}px)`
      }
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Parallax */}
      <div ref={parallaxRef} className="absolute inset-0 -z-10">
        <Image
          src="/images/hero-travel.jpg"
          alt="Stunning mountain landscape"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/40 to-background" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-transparent to-transparent" />
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-1/4 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8 pt-32 pb-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column - Text */}
          <div className="space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent/10 border border-accent/20 rounded-full text-sm text-foreground">
              <Sparkles className="h-4 w-4 text-accent" />
              <span>Powered by AI</span>
            </div>

            {/* Headline */}
            <div className="space-y-4">
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-serif font-medium leading-[1.1] tracking-tight text-balance">
                Journeys{" "}
                <span className="relative">
                  <span className="relative z-10">crafted</span>
                  <svg className="absolute -bottom-2 left-0 w-full h-3 text-accent/40" viewBox="0 0 200 12" preserveAspectRatio="none">
                    <path d="M0 10 Q50 0 100 10 T200 10" stroke="currentColor" strokeWidth="4" fill="none" />
                  </svg>
                </span>{" "}
                for you
              </h1>
              <p className="text-xl text-muted-foreground max-w-xl leading-relaxed">
                Our intelligent assistant analyzes your preferences and creates 
                perfect itineraries based on your budget, weather, and local events.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4">
              <Button size="lg" className="group gap-2 rounded-full px-8 h-14 text-base">
                Create Itinerary
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="gap-2 rounded-full px-8 h-14 text-base bg-background/50 backdrop-blur-sm"
              >
                <Play className="h-5 w-5" />
                Watch Demo
              </Button>
            </div>

            {/* Stats */}
            <div className="flex items-center gap-8 pt-8 border-t border-border/50">
              {stats.map((stat, index) => (
                <div key={index} className="space-y-1">
                  <div className="text-3xl font-serif font-semibold text-foreground">
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - Interactive Card */}
          <div className="relative hidden lg:block">
            {/* Main Card */}
            <div className="relative bg-card/80 backdrop-blur-xl rounded-3xl border border-border/50 p-6 shadow-2xl shadow-primary/5">
              {/* Chat Preview */}
              <div className="space-y-4">
                <div className="flex items-center gap-3 pb-4 border-b border-border">
                  <div className="h-10 w-10 rounded-full bg-accent/20 flex items-center justify-center">
                    <Sparkles className="h-5 w-5 text-accent" />
                  </div>
                  <div>
                    <div className="font-medium text-foreground">AI Assistant</div>
                    <div className="text-xs text-muted-foreground">Online</div>
                  </div>
                </div>

                {/* Messages */}
                <div className="space-y-4">
                  <div className="flex justify-end">
                    <div className="bg-primary text-primary-foreground rounded-2xl rounded-br-sm px-4 py-3 max-w-[80%]">
                      <p className="text-sm">I want to visit Japan for 10 days, budget $3000</p>
                    </div>
                  </div>
                  <div className="flex justify-start">
                    <div className="bg-secondary rounded-2xl rounded-bl-sm px-4 py-3 max-w-[85%]">
                      <p className="text-sm text-foreground">
                        Great choice! I have prepared an itinerary for you: Tokyo (4 days) 
                        — Kyoto (3 days) — Osaka (3 days). Includes accommodation, 
                        transport, and top attractions.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Quick Suggestions */}
                <div className="flex flex-wrap gap-2 pt-2">
                  <span className="px-3 py-1.5 bg-secondary rounded-full text-xs text-muted-foreground border border-border hover:border-accent hover:text-foreground cursor-pointer transition-colors">
                    Show on map
                  </span>
                  <span className="px-3 py-1.5 bg-secondary rounded-full text-xs text-muted-foreground border border-border hover:border-accent hover:text-foreground cursor-pointer transition-colors">
                    Add to wishlist
                  </span>
                </div>
              </div>
            </div>

            {/* Floating Cards */}
            <div className="absolute -top-6 -right-6 bg-card rounded-2xl border border-border p-4 shadow-xl animate-[float_3s_ease-in-out_infinite]">
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-xl overflow-hidden">
                  <Image
                    src="/images/destination-1.jpg"
                    alt="Kyoto"
                    width={48}
                    height={48}
                    className="object-cover w-full h-full"
                  />
                </div>
                <div>
                  <div className="font-medium text-sm text-foreground">Kyoto, Japan</div>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <MapPin className="h-3 w-3" />
                    <span>3 days</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-4 -left-8 bg-card rounded-2xl border border-border p-4 shadow-xl animate-[float_3s_ease-in-out_infinite_0.5s]">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-xl bg-accent/20 flex items-center justify-center">
                  <Calendar className="h-5 w-5 text-accent" />
                </div>
                <div>
                  <div className="font-medium text-sm text-foreground">Apr 15-25, 2026</div>
                  <div className="text-xs text-muted-foreground">Best time to visit</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground">
        <span className="text-xs uppercase tracking-widest">Scroll</span>
        <div className="w-6 h-10 rounded-full border-2 border-current flex justify-center pt-2">
          <div className="w-1.5 h-3 bg-current rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  )
}
