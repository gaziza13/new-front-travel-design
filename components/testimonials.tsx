"use client"

import { useState, useEffect } from "react"
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react"

const testimonials = [
  {
    id: 1,
    name: "Sarah Mitchell",
    role: "Designer, New York",
    avatar: "SM",
    rating: 5,
    text: "This changed how I approach travel. The AI suggested a route through Portugal that I would never have thought of myself. Every stop was perfectly tailored to my interests.",
    trip: "Portugal, 7 days",
  },
  {
    id: 2,
    name: "David Chen",
    role: "Entrepreneur, Singapore",
    avatar: "DC",
    rating: 5,
    text: "Saved hours on planning. I was going to Japan with my family — the AI considered the interests of my kids, wife, and myself. We got the perfect balance of culture and entertainment.",
    trip: "Japan, 14 days",
  },
  {
    id: 3,
    name: "Emma Wilson",
    role: "Marketing Manager, London",
    avatar: "EW",
    rating: 5,
    text: "Finally found a service that understands what I want. Not typical tourist spots, but real local discoveries. Italy opened up from a completely new perspective.",
    trip: "Italy, 10 days",
  },
]

const trustIndicators = [
  { value: "50K+", label: "Users" },
  { value: "4.9", label: "App Store Rating" },
  { value: "200K+", label: "Itineraries Created" },
]

export function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)

  useEffect(() => {
    if (!isAutoPlaying) return

    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [isAutoPlaying])

  const goToPrev = () => {
    setIsAutoPlaying(false)
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  const goToNext = () => {
    setIsAutoPlaying(false)
    setActiveIndex((prev) => (prev + 1) % testimonials.length)
  }

  return (
    <section id="testimonials" className="py-24 lg:py-32 bg-primary text-primary-foreground overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-sm font-medium text-primary-foreground/60 uppercase tracking-widest">
            Testimonials
          </span>
          <h2 className="mt-4 text-4xl sm:text-5xl font-serif font-medium tracking-tight text-balance">
            Stories from our travelers
          </h2>
        </div>

        {/* Testimonial Slider */}
        <div className="relative max-w-4xl mx-auto">
          {/* Quote Icon */}
          <Quote className="absolute -top-8 left-0 h-16 w-16 text-primary-foreground/10" />

          {/* Slides */}
          <div className="relative overflow-hidden">
            <div 
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${activeIndex * 100}%)` }}
            >
              {testimonials.map((testimonial) => (
                <div
                  key={testimonial.id}
                  className="w-full flex-shrink-0 px-4"
                >
                  <div className="text-center">
                    {/* Rating */}
                    <div className="flex items-center justify-center gap-1 mb-6">
                      {Array.from({ length: testimonial.rating }).map((_, i) => (
                        <Star key={i} className="h-5 w-5 fill-amber-400 text-amber-400" />
                      ))}
                    </div>

                    {/* Quote */}
                    <blockquote className="text-2xl sm:text-3xl font-serif leading-relaxed text-primary-foreground/90 mb-8">
                      {`"${testimonial.text}"`}
                    </blockquote>

                    {/* Author */}
                    <div className="flex items-center justify-center gap-4">
                      <div className="h-14 w-14 rounded-full bg-primary-foreground/20 flex items-center justify-center text-lg font-semibold">
                        {testimonial.avatar}
                      </div>
                      <div className="text-left">
                        <div className="font-semibold text-primary-foreground">
                          {testimonial.name}
                        </div>
                        <div className="text-sm text-primary-foreground/60">
                          {testimonial.role} | {testimonial.trip}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-12">
            <button
              onClick={goToPrev}
              className="h-12 w-12 rounded-full border border-primary-foreground/20 flex items-center justify-center hover:bg-primary-foreground/10 transition-colors"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            {/* Dots */}
            <div className="flex items-center gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setIsAutoPlaying(false)
                    setActiveIndex(index)
                  }}
                  className={`h-2 rounded-full transition-all ${
                    index === activeIndex
                      ? "w-8 bg-primary-foreground"
                      : "w-2 bg-primary-foreground/30"
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>

            <button
              onClick={goToNext}
              className="h-12 w-12 rounded-full border border-primary-foreground/20 flex items-center justify-center hover:bg-primary-foreground/10 transition-colors"
              aria-label="Next testimonial"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Trust Indicators */}
        <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto mt-20 pt-12 border-t border-primary-foreground/10">
          {trustIndicators.map((indicator, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl sm:text-4xl font-serif font-semibold text-primary-foreground">
                {indicator.value}
              </div>
              <div className="text-sm text-primary-foreground/60 mt-1">
                {indicator.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
