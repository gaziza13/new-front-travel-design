"use client"

import { useState } from "react"
import Image from "next/image"
import { MessageSquare, Wand2, Plane, Check } from "lucide-react"

const steps = [
  {
    id: 1,
    icon: MessageSquare,
    title: "Tell us your dream",
    description: "Describe your ideal trip: destination, dates, budget, and interests. AI will ask clarifying questions.",
    preview: "chat",
  },
  {
    id: 2,
    icon: Wand2,
    title: "Get your itinerary",
    description: "In seconds, AI creates a detailed plan considering weather, events, logistics, and your preferences.",
    preview: "route",
  },
  {
    id: 3,
    icon: Plane,
    title: "Book and fly",
    description: "Book everything in one click or customize the plan. Get real-time recommendations during your trip.",
    preview: "booking",
  },
]

function ChatPreview() {
  return (
    <div className="bg-card rounded-2xl border border-border p-5 space-y-4">
      <div className="flex items-start gap-3">
        <div className="h-8 w-8 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0">
          <span className="text-xs font-medium text-accent">AI</span>
        </div>
        <div className="space-y-2">
          <p className="text-sm text-foreground">Hi! Where would you like to travel?</p>
        </div>
      </div>
      <div className="flex items-start gap-3 justify-end">
        <div className="bg-primary rounded-2xl rounded-br-sm px-4 py-2.5">
          <p className="text-sm text-primary-foreground">I want a beach vacation in February, budget up to $2000</p>
        </div>
      </div>
      <div className="flex items-start gap-3">
        <div className="h-8 w-8 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0">
          <span className="text-xs font-medium text-accent">AI</span>
        </div>
        <div className="space-y-2">
          <p className="text-sm text-foreground">
            Great choice! In February, Thailand, Vietnam, or Sri Lanka would be perfect. 
            What type of vacation do you prefer?
          </p>
          <div className="flex flex-wrap gap-2">
            <span className="px-3 py-1.5 bg-secondary rounded-full text-xs text-foreground">Beach</span>
            <span className="px-3 py-1.5 bg-secondary rounded-full text-xs text-foreground">Active</span>
            <span className="px-3 py-1.5 bg-secondary rounded-full text-xs text-foreground">Cultural</span>
          </div>
        </div>
      </div>
    </div>
  )
}

function RoutePreview() {
  const routeSteps = [
    { day: "Day 1-3", place: "Bangkok", highlight: "Temples, street food" },
    { day: "Day 4-7", place: "Krabi", highlight: "Beaches, islands" },
    { day: "Day 8-10", place: "Phuket", highlight: "Relax, sunsets" },
  ]

  return (
    <div className="bg-card rounded-2xl border border-border overflow-hidden">
      <div className="relative h-32">
        <Image
          src="/images/destination-1.jpg"
          alt="Route preview"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
        <div className="absolute bottom-4 left-4 right-4">
          <span className="text-xs text-muted-foreground">10 days</span>
          <h4 className="font-semibold text-foreground">Thailand: Temples & Beaches</h4>
        </div>
      </div>
      <div className="p-4 space-y-3">
        {routeSteps.map((step, i) => (
          <div key={i} className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-lg bg-accent/10 flex items-center justify-center text-xs font-medium text-accent">
              {i + 1}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <span className="font-medium text-sm text-foreground">{step.place}</span>
                <span className="text-xs text-muted-foreground">{step.day}</span>
              </div>
              <span className="text-xs text-muted-foreground">{step.highlight}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function BookingPreview() {
  const items = [
    { label: "Flights", status: "confirmed", price: "$450" },
    { label: "Hotels (10 nights)", status: "confirmed", price: "$680" },
    { label: "Transfers", status: "confirmed", price: "$120" },
    { label: "Tours", status: "pending", price: "$280" },
  ]

  return (
    <div className="bg-card rounded-2xl border border-border p-5 space-y-4">
      <div className="flex items-center justify-between pb-3 border-b border-border">
        <span className="font-semibold text-foreground">Booking</span>
        <span className="text-xs text-accent font-medium">3 of 4</span>
      </div>
      <div className="space-y-3">
        {items.map((item, i) => (
          <div key={i} className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className={`h-5 w-5 rounded-full flex items-center justify-center ${
                item.status === "confirmed" 
                  ? "bg-accent text-accent-foreground" 
                  : "border-2 border-border"
              }`}>
                {item.status === "confirmed" && <Check className="h-3 w-3" />}
              </div>
              <span className="text-sm text-foreground">{item.label}</span>
            </div>
            <span className="text-sm font-medium text-foreground">{item.price}</span>
          </div>
        ))}
      </div>
      <div className="flex items-center justify-between pt-3 border-t border-border">
        <span className="font-medium text-foreground">Total</span>
        <span className="text-lg font-semibold text-foreground">$1,530</span>
      </div>
    </div>
  )
}

export function HowItWorks() {
  const [activeStep, setActiveStep] = useState(0)

  const previews = {
    chat: <ChatPreview />,
    route: <RoutePreview />,
    booking: <BookingPreview />,
  }

  return (
    <section id="how-it-works" className="py-24 lg:py-32 bg-secondary/50">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-sm font-medium text-accent uppercase tracking-widest">
            How It Works
          </span>
          <h2 className="mt-4 text-4xl sm:text-5xl font-serif font-medium tracking-tight text-foreground text-balance">
            From idea to adventure in 3 steps
          </h2>
        </div>

        {/* Content */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Steps */}
          <div className="space-y-6">
            {steps.map((step, index) => {
              const Icon = step.icon
              const isActive = activeStep === index

              return (
                <button
                  key={step.id}
                  onClick={() => setActiveStep(index)}
                  className={`w-full text-left p-6 rounded-2xl border transition-all duration-300 ${
                    isActive
                      ? "bg-card border-accent shadow-lg shadow-accent/10"
                      : "bg-transparent border-border hover:border-accent/50"
                  }`}
                >
                  <div className="flex items-start gap-5">
                    <div className={`h-12 w-12 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors ${
                      isActive ? "bg-accent text-accent-foreground" : "bg-secondary text-muted-foreground"
                    }`}>
                      <Icon className="h-6 w-6" />
                    </div>
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <span className={`text-xs font-medium uppercase tracking-wider ${
                          isActive ? "text-accent" : "text-muted-foreground"
                        }`}>
                          Step {step.id}
                        </span>
                      </div>
                      <h3 className="text-xl font-semibold text-foreground mb-2">
                        {step.title}
                      </h3>
                      <p className="text-muted-foreground leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </button>
              )
            })}
          </div>

          {/* Preview */}
          <div className="relative">
            <div className="sticky top-32">
              {/* Decorative */}
              <div className="absolute -inset-4 bg-accent/5 rounded-3xl blur-2xl" />
              
              {/* Preview Content */}
              <div className="relative">
                {previews[steps[activeStep].preview as keyof typeof previews]}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
