"use client"

import React from "react"

import { useState, useCallback, useRef, useEffect } from "react"
import Link from "next/link"
import { 
  MapPin, 
  Plus, 
  Download, 
  Sun, 
  Moon, 
  Cloud,
  Trophy,
  Globe,
  X,
  Check,
  Sparkles,
  ChevronRight,
  Layers,
  Target,
  ZoomIn,
  ZoomOut,
  Navigation
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"

// Types
interface VisitedPlace {
  id: string
  name: string
  country: string
  lat: number
  lng: number
  visitDate: string
  type: "city" | "country"
}

interface TravelerLevel {
  id: number
  name: string
  badge: string
  minCountries: number
  maxCountries: number
  color: string
}

// Data
const travelerLevels: TravelerLevel[] = [
  { id: 1, name: "Newcomer", badge: "Seedling", minCountries: 0, maxCountries: 5, color: "bg-gray-400" },
  { id: 2, name: "Explorer", badge: "Compass", minCountries: 6, maxCountries: 15, color: "bg-blue-500" },
  { id: 3, name: "Adventurer", badge: "Backpack", minCountries: 16, maxCountries: 30, color: "bg-green-500" },
  { id: 4, name: "Globetrotter", badge: "Globe", minCountries: 31, maxCountries: 50, color: "bg-purple-500" },
  { id: 5, name: "World Master", badge: "Crown", minCountries: 51, maxCountries: 100, color: "bg-yellow-500" },
  { id: 6, name: "Legend", badge: "Star", minCountries: 101, maxCountries: 195, color: "bg-accent" },
]

const initialVisitedPlaces: VisitedPlace[] = [
  { id: "1", name: "Tokyo", country: "Japan", lat: 35.6762, lng: 139.6503, visitDate: "2024-03", type: "city" },
  { id: "2", name: "Paris", country: "France", lat: 48.8566, lng: 2.3522, visitDate: "2023-07", type: "city" },
  { id: "3", name: "Bali", country: "Indonesia", lat: -8.3405, lng: 115.0920, visitDate: "2024-01", type: "city" },
  { id: "4", name: "New York", country: "USA", lat: 40.7128, lng: -74.0060, visitDate: "2023-12", type: "city" },
  { id: "5", name: "Santorini", country: "Greece", lat: 36.3932, lng: 25.4615, visitDate: "2023-09", type: "city" },
  { id: "6", name: "London", country: "UK", lat: 51.5074, lng: -0.1278, visitDate: "2022-06", type: "city" },
  { id: "7", name: "Dubai", country: "UAE", lat: 25.2048, lng: 55.2708, visitDate: "2023-02", type: "city" },
  { id: "8", name: "Singapore", country: "Singapore", lat: 1.3521, lng: 103.8198, visitDate: "2023-11", type: "city" },
  { id: "9", name: "Barcelona", country: "Spain", lat: 41.3851, lng: 2.1734, visitDate: "2022-08", type: "city" },
  { id: "10", name: "Sydney", country: "Australia", lat: -33.8688, lng: 151.2093, visitDate: "2022-01", type: "city" },
]

// World map countries with their approximate center coordinates and paths
const countries = [
  { name: "USA", lat: 37.0902, lng: -95.7129, width: 25, height: 12 },
  { name: "Canada", lat: 56.1304, lng: -106.3468, width: 30, height: 15 },
  { name: "Mexico", lat: 23.6345, lng: -102.5528, width: 12, height: 8 },
  { name: "Brazil", lat: -14.2350, lng: -51.9253, width: 18, height: 18 },
  { name: "Argentina", lat: -38.4161, lng: -63.6167, width: 8, height: 16 },
  { name: "UK", lat: 55.3781, lng: -3.4360, width: 3, height: 5 },
  { name: "France", lat: 46.2276, lng: 2.2137, width: 5, height: 5 },
  { name: "Germany", lat: 51.1657, lng: 10.4515, width: 4, height: 4 },
  { name: "Spain", lat: 40.4637, lng: -3.7492, width: 5, height: 4 },
  { name: "Italy", lat: 41.8719, lng: 12.5674, width: 3, height: 6 },
  { name: "Greece", lat: 39.0742, lng: 21.8243, width: 3, height: 3 },
  { name: "Russia", lat: 61.5240, lng: 105.3188, width: 45, height: 15 },
  { name: "China", lat: 35.8617, lng: 104.1954, width: 20, height: 15 },
  { name: "Japan", lat: 36.2048, lng: 138.2529, width: 4, height: 8 },
  { name: "India", lat: 20.5937, lng: 78.9629, width: 12, height: 12 },
  { name: "Australia", lat: -25.2744, lng: 133.7751, width: 18, height: 14 },
  { name: "South Africa", lat: -30.5595, lng: 22.9375, width: 8, height: 8 },
  { name: "Egypt", lat: 26.8206, lng: 30.8025, width: 6, height: 6 },
  { name: "UAE", lat: 23.4241, lng: 53.8478, width: 3, height: 2 },
  { name: "Thailand", lat: 15.8700, lng: 100.9925, width: 4, height: 6 },
  { name: "Indonesia", lat: -0.7893, lng: 113.9213, width: 15, height: 6 },
  { name: "Singapore", lat: 1.3521, lng: 103.8198, width: 1, height: 1 },
  { name: "South Korea", lat: 35.9078, lng: 127.7669, width: 3, height: 3 },
  { name: "Turkey", lat: 38.9637, lng: 35.2433, width: 8, height: 4 },
  { name: "Poland", lat: 51.9194, lng: 19.1451, width: 4, height: 3 },
  { name: "Netherlands", lat: 52.1326, lng: 5.2913, width: 2, height: 2 },
  { name: "Sweden", lat: 60.1282, lng: 18.6435, width: 3, height: 8 },
  { name: "Norway", lat: 60.4720, lng: 8.4689, width: 3, height: 10 },
  { name: "Portugal", lat: 39.3999, lng: -8.2245, width: 2, height: 4 },
  { name: "Switzerland", lat: 46.8182, lng: 8.2275, width: 2, height: 2 },
]

type MapTheme = "light" | "dark" | "fog"

export default function MapPage() {
  const [visitedPlaces, setVisitedPlaces] = useState<VisitedPlace[]>(initialVisitedPlaces)
  const [mapTheme, setMapTheme] = useState<MapTheme>("fog")
  const [showAddModal, setShowAddModal] = useState(false)
  const [newPlace, setNewPlace] = useState({ name: "", country: "" })
  const [zoom, setZoom] = useState(1)
  const [pan, setPan] = useState({ x: 0, y: 0 })
  const [isDragging, setIsDragging] = useState(false)
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 })
  const mapRef = useRef<HTMLDivElement>(null)

  // Get unique visited countries
  const visitedCountries = [...new Set(visitedPlaces.map(p => p.country))]
  const visitedCount = visitedCountries.length

  // Calculate current level
  const currentLevel = travelerLevels.find(
    level => visitedCount >= level.minCountries && visitedCount <= level.maxCountries
  ) || travelerLevels[0]

  const nextLevel = travelerLevels.find(level => level.id === currentLevel.id + 1)
  const progressToNextLevel = nextLevel 
    ? ((visitedCount - currentLevel.minCountries) / (nextLevel.minCountries - currentLevel.minCountries)) * 100
    : 100

  // Map coordinate conversion
  const latLngToXY = (lat: number, lng: number) => {
    const x = ((lng + 180) / 360) * 100
    const y = ((90 - lat) / 180) * 100
    return { x, y }
  }

  // Cluster nearby points
  const getClusteredMarkers = useCallback(() => {
    if (zoom > 1.5) return visitedPlaces.map(p => ({ ...p, count: 1, places: [p] }))
    
    const clusters: Array<{
      id: string
      lat: number
      lng: number
      count: number
      places: VisitedPlace[]
      name: string
      country: string
    }> = []
    const threshold = 10 / zoom

    visitedPlaces.forEach(place => {
      const { x, y } = latLngToXY(place.lat, place.lng)
      const existingCluster = clusters.find(c => {
        const { x: cx, y: cy } = latLngToXY(c.lat, c.lng)
        return Math.abs(x - cx) < threshold && Math.abs(y - cy) < threshold
      })

      if (existingCluster) {
        existingCluster.count++
        existingCluster.places.push(place)
        existingCluster.lat = (existingCluster.lat + place.lat) / 2
        existingCluster.lng = (existingCluster.lng + place.lng) / 2
      } else {
        clusters.push({
          id: place.id,
          lat: place.lat,
          lng: place.lng,
          count: 1,
          places: [place],
          name: place.name,
          country: place.country
        })
      }
    })

    return clusters
  }, [visitedPlaces, zoom])

  // Handle map click to add new place
  const handleMapClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isDragging) return
    const rect = e.currentTarget.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * 100
    const y = ((e.clientY - rect.top) / rect.height) * 100
    const lng = (x / 100) * 360 - 180
    const lat = 90 - (y / 100) * 180
    
    setNewPlace({ name: "", country: "" })
    setShowAddModal(true)
  }

  // Add new place
  const handleAddPlace = () => {
    if (!newPlace.name || !newPlace.country) return
    
    const newVisitedPlace: VisitedPlace = {
      id: Date.now().toString(),
      name: newPlace.name,
      country: newPlace.country,
      lat: Math.random() * 140 - 70,
      lng: Math.random() * 360 - 180,
      visitDate: new Date().toISOString().slice(0, 7),
      type: "city"
    }
    
    setVisitedPlaces([...visitedPlaces, newVisitedPlace])
    setShowAddModal(false)
    setNewPlace({ name: "", country: "" })
  }

  // Export map
  const handleExport = (format: "png" | "pdf") => {
    alert(`Exporting map as ${format.toUpperCase()}... (Demo)`)
  }

  // Pan handlers
  const handleMouseDown = (e: React.MouseEvent) => {
    if (e.button !== 0) return
    setIsDragging(true)
    setDragStart({ x: e.clientX - pan.x, y: e.clientY - pan.y })
  }

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return
    setPan({
      x: e.clientX - dragStart.x,
      y: e.clientY - dragStart.y
    })
  }

  const handleMouseUp = () => {
    setIsDragging(false)
  }

  // Zoom handlers
  const handleZoomIn = () => setZoom(Math.min(zoom + 0.25, 3))
  const handleZoomOut = () => setZoom(Math.max(zoom - 0.25, 0.5))
  const handleResetView = () => {
    setZoom(1)
    setPan({ x: 0, y: 0 })
  }

  // Check if country is visited
  const isCountryVisited = (countryName: string) => {
    return visitedCountries.includes(countryName)
  }

  const themeStyles = {
    light: {
      bg: "bg-blue-50",
      land: "fill-emerald-200",
      landVisited: "fill-emerald-500",
      water: "bg-blue-100",
      text: "text-foreground"
    },
    dark: {
      bg: "bg-slate-900",
      land: "fill-slate-700",
      landVisited: "fill-emerald-600",
      water: "bg-slate-800",
      text: "text-white"
    },
    fog: {
      bg: "bg-slate-800",
      land: "fill-slate-600/50",
      landVisited: "fill-emerald-500",
      water: "bg-slate-900",
      text: "text-white"
    }
  }

  const theme = themeStyles[mapTheme]

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-xl border-b border-border">
        <div className="mx-auto max-w-full px-6">
          <div className="flex h-16 items-center justify-between">
            <Link href="/" className="flex items-center gap-3">
              <div className="h-9 w-9 rounded-xl bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-serif text-lg font-bold">S</span>
              </div>
              <span className="text-lg font-semibold">Bizben Sayahat</span>
            </Link>
            <nav className="flex items-center gap-4">
              <Link href="/map" className="text-sm font-medium text-foreground">
                My Map
              </Link>
              <Link href="/trips" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                My Trips
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 flex">
        {/* Sidebar */}
        <aside className="w-80 border-r border-border bg-card p-6 flex flex-col gap-6 overflow-y-auto">
          {/* Traveler Level */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-semibold">Traveler Level</h2>
              <Trophy className="h-5 w-5 text-accent" />
            </div>
            
            <div className="bg-secondary/50 rounded-2xl p-4 space-y-4">
              <div className="flex items-center gap-3">
                <div className={`w-12 h-12 rounded-xl ${currentLevel.color} flex items-center justify-center`}>
                  <Sparkles className="h-6 w-6 text-white" />
                </div>
                <div>
                  <p className="font-semibold">{currentLevel.name}</p>
                  <p className="text-sm text-muted-foreground">{currentLevel.badge} Badge</p>
                </div>
              </div>
              
              {nextLevel && (
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Progress to {nextLevel.name}</span>
                    <span className="font-medium">{visitedCount}/{nextLevel.minCountries}</span>
                  </div>
                  <Progress value={progressToNextLevel} className="h-2" />
                  <p className="text-xs text-muted-foreground">
                    {nextLevel.minCountries - visitedCount} more countries to unlock
                  </p>
                </div>
              )}
            </div>

            {/* Level badges */}
            <div className="grid grid-cols-6 gap-2">
              {travelerLevels.map((level) => (
                <div
                  key={level.id}
                  className={`aspect-square rounded-lg flex items-center justify-center text-xs font-medium ${
                    level.id <= currentLevel.id
                      ? level.color + " text-white"
                      : "bg-muted text-muted-foreground"
                  }`}
                  title={level.name}
                >
                  {level.id <= currentLevel.id ? (
                    <Check className="h-4 w-4" />
                  ) : (
                    level.id
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Stats */}
          <div className="space-y-4">
            <h2 className="font-semibold">Your Statistics</h2>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-secondary/50 rounded-xl p-3 text-center">
                <Globe className="h-5 w-5 mx-auto mb-1 text-accent" />
                <p className="text-2xl font-bold">{visitedCount}</p>
                <p className="text-xs text-muted-foreground">Countries</p>
              </div>
              <div className="bg-secondary/50 rounded-xl p-3 text-center">
                <MapPin className="h-5 w-5 mx-auto mb-1 text-accent" />
                <p className="text-2xl font-bold">{visitedPlaces.length}</p>
                <p className="text-xs text-muted-foreground">Cities</p>
              </div>
            </div>
            <div className="text-center py-2 bg-accent/10 rounded-xl">
              <p className="text-sm">
                <span className="font-semibold text-accent">{Math.round((visitedCount / 195) * 100)}%</span>
                <span className="text-muted-foreground"> of the world explored</span>
              </p>
            </div>
          </div>

          {/* Visited Places List */}
          <div className="flex-1 space-y-4 overflow-hidden">
            <div className="flex items-center justify-between">
              <h2 className="font-semibold">Visited Places</h2>
              <Button size="sm" variant="ghost" onClick={() => setShowAddModal(true)} className="gap-1">
                <Plus className="h-4 w-4" />
                Add
              </Button>
            </div>
            
            <div className="space-y-2 overflow-y-auto max-h-[300px] pr-2">
              {visitedPlaces.map((place) => (
                <div 
                  key={place.id}
                  className="flex items-center gap-3 p-3 bg-secondary/30 rounded-xl hover:bg-secondary/50 transition-colors cursor-pointer"
                >
                  <div className="w-8 h-8 rounded-lg bg-accent/20 flex items-center justify-center">
                    <MapPin className="h-4 w-4 text-accent" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium truncate">{place.name}</p>
                    <p className="text-xs text-muted-foreground">{place.country}</p>
                  </div>
                  <span className="text-xs text-muted-foreground">{place.visitDate}</span>
                </div>
              ))}
            </div>
          </div>
        </aside>

        {/* Map Container */}
        <div className="flex-1 relative">
          {/* Map Controls */}
          <div className="absolute top-4 right-4 z-10 flex flex-col gap-2">
            {/* Theme Selector */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="secondary" size="icon" className="shadow-lg">
                  <Layers className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel>Map Theme</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => setMapTheme("light")} className="gap-2">
                  <Sun className="h-4 w-4" />
                  Light
                  {mapTheme === "light" && <Check className="h-4 w-4 ml-auto" />}
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setMapTheme("dark")} className="gap-2">
                  <Moon className="h-4 w-4" />
                  Dark
                  {mapTheme === "dark" && <Check className="h-4 w-4 ml-auto" />}
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setMapTheme("fog")} className="gap-2">
                  <Cloud className="h-4 w-4" />
                  Fog of War
                  {mapTheme === "fog" && <Check className="h-4 w-4 ml-auto" />}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Zoom Controls */}
            <Button variant="secondary" size="icon" className="shadow-lg" onClick={handleZoomIn}>
              <ZoomIn className="h-4 w-4" />
            </Button>
            <Button variant="secondary" size="icon" className="shadow-lg" onClick={handleZoomOut}>
              <ZoomOut className="h-4 w-4" />
            </Button>
            <Button variant="secondary" size="icon" className="shadow-lg" onClick={handleResetView}>
              <Navigation className="h-4 w-4" />
            </Button>

            {/* Export */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="secondary" size="icon" className="shadow-lg">
                  <Download className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel>Export Map</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => handleExport("png")}>
                  Export as PNG
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => handleExport("pdf")}>
                  Export as PDF
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          {/* Add Place Button */}
          <Button 
            className="absolute bottom-4 right-4 z-10 shadow-lg gap-2"
            onClick={() => setShowAddModal(true)}
          >
            <Plus className="h-4 w-4" />
            Add Place
          </Button>

          {/* Interactive Map */}
          <div 
            ref={mapRef}
            className={`w-full h-full ${theme.water} overflow-hidden cursor-grab active:cursor-grabbing`}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            onClick={handleMapClick}
          >
            <div 
              className="w-full h-full relative transition-transform duration-100"
              style={{
                transform: `scale(${zoom}) translate(${pan.x / zoom}px, ${pan.y / zoom}px)`,
                transformOrigin: "center center"
              }}
            >
              {/* World Map SVG */}
              <svg 
                viewBox="0 0 100 50" 
                className="w-full h-full"
                preserveAspectRatio="xMidYMid slice"
              >
                {/* Country shapes (simplified rectangles for demo) */}
                {countries.map((country) => {
                  const { x, y } = latLngToXY(country.lat, country.lng)
                  const visited = isCountryVisited(country.name)
                  
                  return (
                    <g key={country.name}>
                      <rect
                        x={x - country.width / 2}
                        y={y - country.height / 2}
                        width={country.width}
                        height={country.height}
                        rx={0.5}
                        className={`${visited ? theme.landVisited : theme.land} transition-all duration-300 hover:opacity-80`}
                        style={{
                          filter: mapTheme === "fog" && !visited ? "blur(1px)" : "none",
                          opacity: mapTheme === "fog" && !visited ? 0.3 : 1
                        }}
                      />
                      {visited && zoom > 0.8 && (
                        <text
                          x={x}
                          y={y}
                          textAnchor="middle"
                          dominantBaseline="middle"
                          className="fill-white text-[1px] font-medium pointer-events-none"
                        >
                          {country.name}
                        </text>
                      )}
                    </g>
                  )
                })}
              </svg>

              {/* Place Markers */}
              {getClusteredMarkers().map((marker) => {
                const { x, y } = latLngToXY(marker.lat, marker.lng)
                
                return (
                  <div
                    key={marker.id}
                    className="absolute transform -translate-x-1/2 -translate-y-1/2 group"
                    style={{ left: `${x}%`, top: `${y}%` }}
                  >
                    <div 
                      className={`
                        relative flex items-center justify-center
                        ${marker.count > 1 ? "w-8 h-8" : "w-6 h-6"}
                        rounded-full bg-accent text-accent-foreground
                        shadow-lg cursor-pointer transition-transform hover:scale-110
                        border-2 border-white
                      `}
                    >
                      {marker.count > 1 ? (
                        <span className="text-xs font-bold">{marker.count}</span>
                      ) : (
                        <MapPin className="h-3 w-3" />
                      )}
                    </div>
                    
                    {/* Tooltip */}
                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-20">
                      <div className="bg-card text-card-foreground px-3 py-2 rounded-lg shadow-xl text-sm whitespace-nowrap border border-border">
                        {marker.count > 1 ? (
                          <div>
                            <p className="font-medium">{marker.count} places</p>
                            <p className="text-xs text-muted-foreground">
                              {marker.places.map(p => p.name).join(", ")}
                            </p>
                          </div>
                        ) : (
                          <div>
                            <p className="font-medium">{marker.name}</p>
                            <p className="text-xs text-muted-foreground">{marker.country}</p>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )
              })}

              {/* Fog Overlay for unvisited areas */}
              {mapTheme === "fog" && (
                <div 
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background: "radial-gradient(ellipse at center, transparent 0%, rgba(15, 23, 42, 0.6) 100%)"
                  }}
                />
              )}
            </div>
          </div>

          {/* Map Legend */}
          <div className={`absolute bottom-4 left-4 z-10 bg-card/90 backdrop-blur-sm rounded-xl p-4 shadow-lg border border-border ${theme.text}`}>
            <h3 className="text-sm font-semibold mb-2">Legend</h3>
            <div className="space-y-2 text-xs">
              <div className="flex items-center gap-2">
                <div className={`w-4 h-4 rounded ${theme.landVisited.replace("fill-", "bg-")}`} />
                <span>Visited Countries</span>
              </div>
              <div className="flex items-center gap-2">
                <div className={`w-4 h-4 rounded ${mapTheme === "fog" ? "bg-slate-600/50" : theme.land.replace("fill-", "bg-")}`} />
                <span>Unexplored</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-full bg-accent flex items-center justify-center">
                  <MapPin className="h-2 w-2 text-white" />
                </div>
                <span>City Visited</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Add Place Modal */}
      <Dialog open={showAddModal} onOpenChange={setShowAddModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add New Place</DialogTitle>
            <DialogDescription>
              Mark a new city or country you have visited
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">City Name</label>
              <Input 
                placeholder="e.g., Rome"
                value={newPlace.name}
                onChange={(e) => setNewPlace({ ...newPlace, name: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Country</label>
              <Input 
                placeholder="e.g., Italy"
                value={newPlace.country}
                onChange={(e) => setNewPlace({ ...newPlace, country: e.target.value })}
              />
            </div>
          </div>

          <div className="flex justify-end gap-3">
            <Button variant="outline" onClick={() => setShowAddModal(false)} className="bg-transparent">
              Cancel
            </Button>
            <Button onClick={handleAddPlace} disabled={!newPlace.name || !newPlace.country}>
              Add Place
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
