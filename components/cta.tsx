"use client"

import React from "react"

import { useState } from "react"
import { ArrowRight, Sparkles, Check } from "lucide-react"
import { Button } from "@/components/ui/button"

const benefits = [
  "Free AI planner",
  "No hidden fees",
  "24/7 support",
]

export function CTA() {
  const [email, setEmail] = useState("")
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setIsSubmitted(true)
    }
  }

  return (
    <section className="py-24 lg:py-32 bg-background relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="relative bg-card rounded-[2.5rem] border border-border p-8 sm:p-12 lg:p-20 overflow-hidden">
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-[0.03]">
            <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
              <defs>
                <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
                  <circle cx="1" cy="1" r="1" fill="currentColor" />
                </pattern>
              </defs>
              <rect width="100" height="100" fill="url(#grid)" />
            </svg>
          </div>

          <div className="relative grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent/10 rounded-full text-sm text-foreground mb-6">
                <Sparkles className="h-4 w-4 text-accent" />
                <span>Start for free</span>
              </div>

              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-medium tracking-tight text-foreground text-balance mb-6">
                Your next adventure starts here
              </h2>

              <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                Join thousands of travelers who have already discovered 
                a new way to plan their trips.
              </p>

              {/* Benefits */}
              <div className="flex flex-wrap gap-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center gap-2 text-sm text-foreground">
                    <div className="h-5 w-5 rounded-full bg-accent/20 flex items-center justify-center">
                      <Check className="h-3 w-3 text-accent" />
                    </div>
                    {benefit}
                  </div>
                ))}
              </div>
            </div>

            {/* Right Content - Form */}
            <div className="lg:pl-8">
              {!isSubmitted ? (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-medium text-foreground">
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="your@email.com"
                      className="w-full h-14 px-5 bg-secondary border border-border rounded-2xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all"
                      required
                    />
                  </div>

                  <Button type="submit" size="lg" className="w-full h-14 rounded-2xl gap-2 text-base">
                    Create your first itinerary
                    <ArrowRight className="h-5 w-5" />
                  </Button>

                  <p className="text-xs text-center text-muted-foreground">
                    By signing up, you agree to our{" "}
                    <a href="#" className="underline hover:text-foreground">terms of service</a>
                    {" "}and{" "}
                    <a href="#" className="underline hover:text-foreground">privacy policy</a>
                  </p>
                </form>
              ) : (
                <div className="text-center py-12 space-y-4">
                  <div className="h-16 w-16 mx-auto rounded-full bg-accent/20 flex items-center justify-center">
                    <Check className="h-8 w-8 text-accent" />
                  </div>
                  <h3 className="text-2xl font-semibold text-foreground">
                    Welcome aboard!
                  </h3>
                  <p className="text-muted-foreground">
                    Check your email — we sent you a sign-in link.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
