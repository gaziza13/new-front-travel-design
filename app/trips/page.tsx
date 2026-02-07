"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { 
  Calendar, 
  DollarSign, 
  Users, 
  MapPin, 
  Clock, 
  ChevronRight, 
  Plane, 
  Archive,
  Star,
  X,
  Check,
  Hotel,
  Utensils,
  Camera
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"

interface Trip {
  id: string
  title: string
  location: string
  country: string
  image: string
  startDate: string
  endDate: string
  budget: number
  spent: number
  currency: string
  travelers: number
  status: "active" | "upcoming" | "completed"
  rating?: number
  highlights: string[]
  timeline?: TimelineItem[]
}

interface TimelineItem {
  id: string
  day: number
  date: string
  title: string
  activities: {
    time: string
    activity: string
    type: "transport" | "hotel" | "food" | "activity" | "sightseeing"
    location?: string
  }[]
}

const trips: Trip[] = [
  {
    id: "1",
    title: "Tokyo Adventure",
    location: "Tokyo",
    country: "Japan",
    image: "/images/trip-tokyo.jpg",
    startDate: "2024-03-15",
    endDate: "2024-03-25",
    budget: 3500,
    spent: 2800,
    currency: "USD",
    travelers: 2,
    status: "active",
    highlights: ["Shibuya Crossing", "Mt. Fuji Day Trip", "Tsukiji Market"],
    timeline: [
      {
        id: "d1",
        day: 1,
        date: "March 15",
        title: "Arrival & Shibuya",
        activities: [
          { time: "14:00", activity: "Arrive at Narita Airport", type: "transport" },
          { time: "16:30", activity: "Check-in at Shinjuku Hotel", type: "hotel", location: "Park Hyatt Tokyo" },
          { time: "19:00", activity: "Shibuya Crossing & Dinner", type: "food", location: "Ichiran Ramen" },
        ]
      },
      {
        id: "d2",
        day: 2,
        date: "March 16",
        title: "Traditional Tokyo",
        activities: [
          { time: "08:00", activity: "Tsukiji Outer Market", type: "food" },
          { time: "11:00", activity: "Senso-ji Temple", type: "sightseeing", location: "Asakusa" },
          { time: "14:00", activity: "Tokyo Skytree", type: "activity" },
          { time: "19:00", activity: "Izakaya Experience", type: "food", location: "Omoide Yokocho" },
        ]
      },
      {
        id: "d3",
        day: 3,
        date: "March 17",
        title: "Mt. Fuji Day Trip",
        activities: [
          { time: "07:00", activity: "Depart for Mt. Fuji", type: "transport" },
          { time: "10:00", activity: "Lake Kawaguchiko", type: "sightseeing" },
          { time: "13:00", activity: "Lunch with Fuji View", type: "food" },
          { time: "18:00", activity: "Return to Tokyo", type: "transport" },
        ]
      },
    ]
  },
  {
    id: "2",
    title: "Parisian Romance",
    location: "Paris",
    country: "France",
    image: "/images/trip-paris.jpg",
    startDate: "2024-04-10",
    endDate: "2024-04-17",
    budget: 4000,
    spent: 0,
    currency: "USD",
    travelers: 2,
    status: "upcoming",
    highlights: ["Eiffel Tower", "Louvre Museum", "Montmartre"],
    timeline: [
      {
        id: "d1",
        day: 1,
        date: "April 10",
        title: "Arrival in Paris",
        activities: [
          { time: "10:00", activity: "Land at CDG Airport", type: "transport" },
          { time: "12:30", activity: "Hotel Check-in", type: "hotel", location: "Le Marais District" },
          { time: "15:00", activity: "Explore Le Marais", type: "activity" },
          { time: "20:00", activity: "Dinner Cruise on Seine", type: "food" },
        ]
      },
    ]
  },
  {
    id: "3",
    title: "Bali Retreat",
    location: "Bali",
    country: "Indonesia",
    image: "/images/trip-bali.jpg",
    startDate: "2024-01-05",
    endDate: "2024-01-15",
    budget: 2500,
    spent: 2350,
    currency: "USD",
    travelers: 4,
    status: "completed",
    rating: 5,
    highlights: ["Tegallalang Rice Terraces", "Ubud Monkey Forest", "Beach Clubs"],
  },
  {
    id: "4",
    title: "NYC Weekend",
    location: "New York",
    country: "USA",
    image: "/images/trip-new-york.jpg",
    startDate: "2023-12-20",
    endDate: "2023-12-24",
    budget: 2000,
    spent: 1850,
    currency: "USD",
    travelers: 1,
    status: "completed",
    rating: 4,
    highlights: ["Central Park", "Broadway Show", "Times Square"],
  },
  {
    id: "5",
    title: "Santorini Escape",
    location: "Santorini",
    country: "Greece",
    image: "/images/trip-santorini.jpg",
    startDate: "2023-09-10",
    endDate: "2023-09-17",
    budget: 3000,
    spent: 2900,
    currency: "USD",
    travelers: 2,
    status: "completed",
    rating: 5,
    highlights: ["Oia Sunset", "Wine Tasting", "Volcano Tour"],
  },
]

const activityIcons = {
  transport: Plane,
  hotel: Hotel,
  food: Utensils,
  activity: Star,
  sightseeing: Camera,
}

function TripCard({ trip, onOpenDetails }: { trip: Trip; onOpenDetails: (trip: Trip) => void }) {
  const budgetProgress = (trip.spent / trip.budget) * 100

  return (
    <div 
      className="group relative bg-card rounded-2xl overflow-hidden border border-border hover:border-accent/50 hover:shadow-xl transition-all duration-500 cursor-pointer"
      onClick={() => onOpenDetails(trip)}
    >
      {/* Image */}
      <div className="relative h-52 overflow-hidden">
        <Image
          src={trip.image || "/placeholder.svg"}
          alt={trip.title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        
        {/* Status Badge */}
        <Badge 
          className={`absolute top-4 left-4 ${
            trip.status === "active" 
              ? "bg-accent text-accent-foreground" 
              : trip.status === "upcoming"
              ? "bg-blue-500 text-white"
              : "bg-muted text-muted-foreground"
          }`}
        >
          {trip.status === "active" && "Active Now"}
          {trip.status === "upcoming" && "Upcoming"}
          {trip.status === "completed" && "Completed"}
        </Badge>

        {/* Rating for completed trips */}
        {trip.status === "completed" && trip.rating && (
          <div className="absolute top-4 right-4 flex items-center gap-1 bg-white/90 backdrop-blur-sm rounded-full px-2 py-1">
            <Star className="h-3.5 w-3.5 text-yellow-500 fill-yellow-500" />
            <span className="text-xs font-medium text-foreground">{trip.rating}.0</span>
          </div>
        )}

        {/* Location */}
        <div className="absolute bottom-4 left-4 text-white">
          <h3 className="text-xl font-semibold mb-1">{trip.title}</h3>
          <div className="flex items-center gap-1 text-white/80 text-sm">
            <MapPin className="h-3.5 w-3.5" />
            <span>{trip.location}, {trip.country}</span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 space-y-4">
        {/* Dates & Travelers */}
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Calendar className="h-4 w-4" />
            <span>{new Date(trip.startDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} - {new Date(trip.endDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Users className="h-4 w-4" />
            <span>{trip.travelers} {trip.travelers === 1 ? 'traveler' : 'travelers'}</span>
          </div>
        </div>

        {/* Budget Progress */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Budget</span>
            <span className="font-medium">
              ${trip.spent.toLocaleString()} / ${trip.budget.toLocaleString()}
            </span>
          </div>
          <Progress value={budgetProgress} className="h-2" />
        </div>

        {/* Highlights */}
        <div className="flex flex-wrap gap-2">
          {trip.highlights.slice(0, 3).map((highlight, index) => (
            <span 
              key={index}
              className="text-xs px-2 py-1 bg-secondary rounded-full text-secondary-foreground"
            >
              {highlight}
            </span>
          ))}
        </div>

        {/* View Details Button */}
        <Button 
          variant="ghost" 
          className="w-full justify-between group-hover:bg-accent/10 transition-colors"
        >
          View Itinerary
          <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Button>
      </div>
    </div>
  )
}

function TripDetailsModal({ trip, onClose }: { trip: Trip; onClose: () => void }) {
  const [selectedDay, setSelectedDay] = useState(0)

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="relative w-full max-w-4xl max-h-[90vh] bg-card rounded-3xl overflow-hidden shadow-2xl">
        {/* Header Image */}
        <div className="relative h-64">
          <Image
            src={trip.image || "/placeholder.svg"}
            alt={trip.title}
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
          
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-colors"
          >
            <X className="h-5 w-5 text-white" />
          </button>

          <div className="absolute bottom-6 left-6 right-6">
            <Badge 
              className={`mb-3 ${
                trip.status === "active" 
                  ? "bg-accent text-accent-foreground" 
                  : trip.status === "upcoming"
                  ? "bg-blue-500 text-white"
                  : "bg-white/20 text-white"
              }`}
            >
              {trip.status === "active" && "Active Now"}
              {trip.status === "upcoming" && "Upcoming"}
              {trip.status === "completed" && "Completed"}
            </Badge>
            <h2 className="text-3xl font-serif font-bold text-white mb-2">{trip.title}</h2>
            <div className="flex items-center gap-4 text-white/80">
              <div className="flex items-center gap-1">
                <MapPin className="h-4 w-4" />
                <span>{trip.location}, {trip.country}</span>
              </div>
              <div className="flex items-center gap-1">
                <Calendar className="h-4 w-4" />
                <span>{new Date(trip.startDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} - {new Date(trip.endDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
              </div>
              <div className="flex items-center gap-1">
                <Users className="h-4 w-4" />
                <span>{trip.travelers} {trip.travelers === 1 ? 'person' : 'people'}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-16rem)]">
          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 mb-8">
            <div className="bg-secondary/50 rounded-2xl p-4 text-center">
              <DollarSign className="h-6 w-6 mx-auto mb-2 text-accent" />
              <p className="text-2xl font-bold">${trip.budget.toLocaleString()}</p>
              <p className="text-sm text-muted-foreground">Total Budget</p>
            </div>
            <div className="bg-secondary/50 rounded-2xl p-4 text-center">
              <Clock className="h-6 w-6 mx-auto mb-2 text-accent" />
              <p className="text-2xl font-bold">
                {Math.ceil((new Date(trip.endDate).getTime() - new Date(trip.startDate).getTime()) / (1000 * 60 * 60 * 24))}
              </p>
              <p className="text-sm text-muted-foreground">Days</p>
            </div>
            <div className="bg-secondary/50 rounded-2xl p-4 text-center">
              <Check className="h-6 w-6 mx-auto mb-2 text-accent" />
              <p className="text-2xl font-bold">{trip.highlights.length}</p>
              <p className="text-sm text-muted-foreground">Highlights</p>
            </div>
          </div>

          {/* Timeline */}
          {trip.timeline && trip.timeline.length > 0 && (
            <div>
              <h3 className="text-lg font-semibold mb-4">Trip Timeline</h3>
              
              {/* Day Tabs */}
              <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
                {trip.timeline.map((day, index) => (
                  <button
                    key={day.id}
                    onClick={() => setSelectedDay(index)}
                    className={`flex-shrink-0 px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
                      selectedDay === index
                        ? "bg-primary text-primary-foreground"
                        : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                    }`}
                  >
                    Day {day.day}
                  </button>
                ))}
              </div>

              {/* Selected Day Timeline */}
              <div className="space-y-1">
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-lg font-medium">{trip.timeline[selectedDay].title}</span>
                  <span className="text-sm text-muted-foreground">• {trip.timeline[selectedDay].date}</span>
                </div>
                
                <div className="relative pl-8 space-y-4">
                  {/* Timeline Line */}
                  <div className="absolute left-3 top-2 bottom-2 w-px bg-border" />
                  
                  {trip.timeline[selectedDay].activities.map((activity, index) => {
                    const Icon = activityIcons[activity.type]
                    return (
                      <div key={index} className="relative flex gap-4">
                        <div className="absolute left-[-20px] w-6 h-6 rounded-full bg-card border-2 border-accent flex items-center justify-center">
                          <Icon className="h-3 w-3 text-accent" />
                        </div>
                        <div className="flex-1 bg-secondary/30 rounded-xl p-4">
                          <div className="flex items-start justify-between">
                            <div>
                              <p className="font-medium">{activity.activity}</p>
                              {activity.location && (
                                <p className="text-sm text-muted-foreground mt-1">{activity.location}</p>
                              )}
                            </div>
                            <span className="text-sm text-muted-foreground bg-secondary px-2 py-1 rounded-lg">
                              {activity.time}
                            </span>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>
          )}

          {/* No timeline message */}
          {(!trip.timeline || trip.timeline.length === 0) && (
            <div className="text-center py-12 bg-secondary/30 rounded-2xl">
              <Clock className="h-12 w-12 mx-auto mb-4 text-muted-foreground/50" />
              <p className="text-muted-foreground">No detailed timeline available for this trip</p>
              <p className="text-sm text-muted-foreground mt-1">Highlights: {trip.highlights.join(", ")}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default function TripsPage() {
  const [selectedTrip, setSelectedTrip] = useState<Trip | null>(null)

  const activeTrips = trips.filter(t => t.status === "active" || t.status === "upcoming")
  const completedTrips = trips.filter(t => t.status === "completed")

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-xl border-b border-border">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <Link href="/" className="flex items-center gap-3">
              <div className="h-9 w-9 rounded-xl bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-serif text-lg font-bold">S</span>
              </div>
              <span className="text-lg font-semibold">Bizben Sayahat</span>
            </Link>
            <nav className="flex items-center gap-4">
              <Link href="/map" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                My Map
              </Link>
              <Link href="/trips" className="text-sm font-medium text-foreground">
                My Trips
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-6 lg:px-8 py-12">
        {/* Page Header */}
        <div className="mb-10">
          <h1 className="text-4xl font-serif font-bold mb-3">My Trips</h1>
          <p className="text-lg text-muted-foreground">
            Track your adventures, relive memories, and plan your next journey
          </p>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="active" className="space-y-8">
          <TabsList className="bg-secondary/50 p-1 rounded-xl">
            <TabsTrigger 
              value="active" 
              className="flex items-center gap-2 data-[state=active]:bg-card rounded-lg px-6"
            >
              <Plane className="h-4 w-4" />
              Active & Upcoming
              <Badge variant="secondary" className="ml-1">{activeTrips.length}</Badge>
            </TabsTrigger>
            <TabsTrigger 
              value="archive" 
              className="flex items-center gap-2 data-[state=active]:bg-card rounded-lg px-6"
            >
              <Archive className="h-4 w-4" />
              Trip Archive
              <Badge variant="secondary" className="ml-1">{completedTrips.length}</Badge>
            </TabsTrigger>
          </TabsList>

          {/* Active Trips */}
          <TabsContent value="active" className="space-y-6">
            {activeTrips.length > 0 ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {activeTrips.map((trip) => (
                  <TripCard 
                    key={trip.id} 
                    trip={trip} 
                    onOpenDetails={setSelectedTrip}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-20 bg-secondary/30 rounded-3xl">
                <Plane className="h-16 w-16 mx-auto mb-4 text-muted-foreground/30" />
                <h3 className="text-xl font-semibold mb-2">No active trips</h3>
                <p className="text-muted-foreground mb-6">Start planning your next adventure!</p>
                <Button className="gap-2">
                  Plan New Trip
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            )}
          </TabsContent>

          {/* Archived Trips */}
          <TabsContent value="archive" className="space-y-6">
            {completedTrips.length > 0 ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {completedTrips.map((trip) => (
                  <TripCard 
                    key={trip.id} 
                    trip={trip} 
                    onOpenDetails={setSelectedTrip}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-20 bg-secondary/30 rounded-3xl">
                <Archive className="h-16 w-16 mx-auto mb-4 text-muted-foreground/30" />
                <h3 className="text-xl font-semibold mb-2">No archived trips</h3>
                <p className="text-muted-foreground">Completed trips will appear here</p>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </main>

      {/* Trip Details Modal */}
      {selectedTrip && (
        <TripDetailsModal 
          trip={selectedTrip} 
          onClose={() => setSelectedTrip(null)} 
        />
      )}
    </div>
  )
}
