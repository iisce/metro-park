"use client"

import { useState } from "react"
import { AppHeader } from "@/components/layout/app-header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { MapPin, Clock, DollarSign, Navigation, Search } from "lucide-react"
import type { User } from "@/lib/types"
import { useRouter } from "next/navigation"

// Mock parking zones data
const parkingZones = [
  {
    id: "zone-a",
    name: "Zone A - Downtown Core",
    description: "Prime downtown location near business district",
    hourlyRate: 5.0,
    maxDuration: 8,
    availability: "high",
    distance: "0.2 km",
    features: ["Covered", "Security", "EV Charging"],
  },
  {
    id: "zone-b",
    name: "Zone B - Shopping District",
    description: "Near major shopping centers and restaurants",
    hourlyRate: 3.5,
    maxDuration: 12,
    availability: "medium",
    distance: "0.5 km",
    features: ["24/7 Access", "Well Lit"],
  },
  {
    id: "zone-c",
    name: "Zone C - Residential Area",
    description: "Quiet residential parking with easy access",
    hourlyRate: 2.0,
    maxDuration: 24,
    availability: "high",
    distance: "1.2 km",
    features: ["Long Term", "Affordable"],
  },
  {
    id: "zone-d",
    name: "Zone D - Entertainment District",
    description: "Close to theaters, bars, and nightlife",
    hourlyRate: 4.0,
    maxDuration: 6,
    availability: "low",
    distance: "0.8 km",
    features: ["Evening Rates", "Valet Available"],
  },
]

export default function FindParkingPage() {
  const router = useRouter()
  const [user] = useState<User>({
    id: "1",
    email: "john.doe@example.com",
    role: "motorist",
    firstName: "John",
    lastName: "Doe",
    createdAt: new Date(),
    updatedAt: new Date(),
  })

  const [searchQuery, setSearchQuery] = useState("")
  const [selectedZone, setSelectedZone] = useState<string | null>(null)

  const handleLogout = () => {
    router.push("/login")
  }

  const handleSelectZone = (zoneId: string) => {
    setSelectedZone(zoneId)
    router.push(`/motorist/select-dates?zone=${zoneId}`)
  }

  const getAvailabilityColor = (availability: string) => {
    switch (availability) {
      case "high":
        return "bg-green-100 text-green-800 border-green-200"
      case "medium":
        return "bg-yellow-100 text-yellow-800 border-yellow-200"
      case "low":
        return "bg-red-100 text-red-800 border-red-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const filteredZones = parkingZones.filter(
    (zone) =>
      zone.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      zone.description.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  return (
    <div className="min-h-screen bg-background">
      <AppHeader user={user} title="Find Parking" onLogout={handleLogout} />

      <main className="container mx-auto p-4 md:p-6 space-y-6">
        {/* Search Header */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MapPin className="h-5 w-5" />
              Find Parking Zones
            </CardTitle>
            <CardDescription>Choose from available parking zones near you</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search zones by name or location..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>

              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm">
                  <Navigation className="h-4 w-4 mr-2" />
                  Use My Location
                </Button>
                <Button variant="outline" size="sm">
                  Map View
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Parking Zones */}
        <div className="space-y-4">
          {filteredZones.map((zone) => (
            <Card key={zone.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="text-lg font-semibold">{zone.name}</h3>
                      <Badge className={getAvailabilityColor(zone.availability)}>
                        {zone.availability} availability
                      </Badge>
                    </div>
                    <p className="text-muted-foreground mb-3">{zone.description}</p>

                    <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                      <div className="flex items-center gap-1">
                        <Navigation className="h-4 w-4" />
                        <span>{zone.distance} away</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        <span>Max {zone.maxDuration}h</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <DollarSign className="h-4 w-4" />
                        <span>${zone.hourlyRate}/hour</span>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {zone.features.map((feature) => (
                        <Badge key={feature} variant="secondary" className="text-xs">
                          {feature}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="text-right ml-4">
                    <div className="text-2xl font-bold text-primary mb-2">${zone.hourlyRate}</div>
                    <div className="text-sm text-muted-foreground mb-4">per hour</div>
                    <Button onClick={() => handleSelectZone(zone.id)} className="w-full">
                      Select Zone
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredZones.length === 0 && (
          <Card>
            <CardContent className="text-center py-8">
              <MapPin className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">No zones found</h3>
              <p className="text-muted-foreground">Try adjusting your search criteria</p>
            </CardContent>
          </Card>
        )}
      </main>
    </div>
  )
}
