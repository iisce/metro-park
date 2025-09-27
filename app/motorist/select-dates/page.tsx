"use client"

import { useState, useEffect } from "react"
import { AppHeader } from "@/components/layout/app-header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calendar, Car, DollarSign, ArrowRight } from "lucide-react"
import type { User, Vehicle } from "@/lib/types"
import { useRouter, useSearchParams } from "next/navigation"

export default function SelectDatesPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const zoneId = searchParams.get("zone")

  const [user] = useState<User>({
    id: "1",
    email: "john.doe@example.com",
    role: "motorist",
    firstName: "John",
    lastName: "Doe",
    createdAt: new Date(),
    updatedAt: new Date(),
  })

  const [vehicles] = useState<Vehicle[]>([
    {
      id: "1",
      userId: "1",
      plateNumber: "ABC-123",
      make: "Toyota",
      model: "Camry",
      color: "Blue",
      isActive: true,
      createdAt: new Date(),
    },
    {
      id: "2",
      userId: "1",
      plateNumber: "XYZ-789",
      make: "Honda",
      model: "Civic",
      color: "Red",
      isActive: true,
      createdAt: new Date(),
    },
  ])

  const [selectedVehicle, setSelectedVehicle] = useState("")
  const [startDate, setStartDate] = useState("")
  const [startTime, setStartTime] = useState("")
  const [duration, setDuration] = useState("")
  const [totalCost, setTotalCost] = useState(0)

  const zoneData = {
    "zone-a": { name: "Zone A - Downtown Core", hourlyRate: 5.0, maxDuration: 8 },
    "zone-b": { name: "Zone B - Shopping District", hourlyRate: 3.5, maxDuration: 12 },
    "zone-c": { name: "Zone C - Residential Area", hourlyRate: 2.0, maxDuration: 24 },
    "zone-d": { name: "Zone D - Entertainment District", hourlyRate: 4.0, maxDuration: 6 },
  }

  const currentZone = zoneData[zoneId as keyof typeof zoneData]

  useEffect(() => {
    if (duration && currentZone) {
      const hours = Number.parseFloat(duration)
      setTotalCost(hours * currentZone.hourlyRate)
    }
  }, [duration, currentZone])

  const handleLogout = () => {
    router.push("/login")
  }

  const handleProceedToCheckout = () => {
    if (!selectedVehicle || !startDate || !startTime || !duration) {
      alert("Please fill in all required fields")
      return
    }

    const params = new URLSearchParams({
      zone: zoneId || "",
      vehicle: selectedVehicle,
      startDate,
      startTime,
      duration,
      cost: totalCost.toString(),
    })

    router.push(`/motorist/checkout?${params.toString()}`)
  }

  const generateTimeOptions = () => {
    const options = []
    for (let hour = 0; hour < 24; hour++) {
      for (let minute = 0; minute < 60; minute += 30) {
        const timeString = `${hour.toString().padStart(2, "0")}:${minute.toString().padStart(2, "0")}`
        options.push(timeString)
      }
    }
    return options
  }

  const generateDurationOptions = () => {
    const options = []
    const maxHours = currentZone?.maxDuration || 8

    // 30 minute increments up to 2 hours
    for (let i = 0.5; i <= Math.min(2, maxHours); i += 0.5) {
      options.push({ value: i.toString(), label: `${i} hour${i !== 1 ? "s" : ""}` })
    }

    // 1 hour increments after 2 hours
    for (let i = 3; i <= maxHours; i++) {
      options.push({ value: i.toString(), label: `${i} hours` })
    }

    return options
  }

  if (!currentZone) {
    return (
      <div className="min-h-screen bg-background">
        <AppHeader user={user} title="Select Dates" onLogout={handleLogout} />
        <main className="container mx-auto p-4 md:p-6">
          <Card>
            <CardContent className="text-center py-8">
              <h3 className="text-lg font-semibold mb-2">Zone not found</h3>
              <p className="text-muted-foreground mb-4">Please select a valid parking zone</p>
              <Button onClick={() => router.push("/motorist/find-parking")}>Back to Find Parking</Button>
            </CardContent>
          </Card>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <AppHeader user={user} title="Select Dates & Time" onLogout={handleLogout} />

      <main className="container mx-auto p-4 md:p-6 space-y-6">
        {/* Zone Info */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              {currentZone.name}
            </CardTitle>
            <CardDescription>
              ${currentZone.hourlyRate}/hour • Max {currentZone.maxDuration} hours
            </CardDescription>
          </CardHeader>
        </Card>

        {/* Booking Form */}
        <Card>
          <CardHeader>
            <CardTitle>Parking Details</CardTitle>
            <CardDescription>Select your vehicle, date, time, and duration</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Vehicle Selection */}
            <div className="space-y-2">
              <Label htmlFor="vehicle">Select Vehicle</Label>
              <Select value={selectedVehicle} onValueChange={setSelectedVehicle}>
                <SelectTrigger>
                  <SelectValue placeholder="Choose your vehicle" />
                </SelectTrigger>
                <SelectContent>
                  {vehicles.map((vehicle) => (
                    <SelectItem key={vehicle.id} value={vehicle.id}>
                      <div className="flex items-center gap-2">
                        <Car className="h-4 w-4" />
                        <span>
                          {vehicle.plateNumber} - {vehicle.make} {vehicle.model}
                        </span>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Date Selection */}
            <div className="space-y-2">
              <Label htmlFor="startDate">Start Date</Label>
              <Input
                id="startDate"
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                min={new Date().toISOString().split("T")[0]}
              />
            </div>

            {/* Time Selection */}
            <div className="space-y-2">
              <Label htmlFor="startTime">Start Time</Label>
              <Select value={startTime} onValueChange={setStartTime}>
                <SelectTrigger>
                  <SelectValue placeholder="Select start time" />
                </SelectTrigger>
                <SelectContent className="max-h-60">
                  {generateTimeOptions().map((time) => (
                    <SelectItem key={time} value={time}>
                      {time}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Duration Selection */}
            <div className="space-y-2">
              <Label htmlFor="duration">Duration</Label>
              <Select value={duration} onValueChange={setDuration}>
                <SelectTrigger>
                  <SelectValue placeholder="Select parking duration" />
                </SelectTrigger>
                <SelectContent>
                  {generateDurationOptions().map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Cost Summary */}
            {duration && (
              <Card className="bg-muted/50">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <DollarSign className="h-5 w-5 text-primary" />
                      <span className="font-medium">Total Cost</span>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-primary">${totalCost.toFixed(2)}</div>
                      <div className="text-sm text-muted-foreground">
                        {duration} hour{Number.parseFloat(duration) !== 1 ? "s" : ""} × ${currentZone.hourlyRate}/hour
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Action Buttons */}
            <div className="flex gap-4">
              <Button variant="outline" onClick={() => router.back()} className="flex-1">
                Back
              </Button>
              <Button
                onClick={handleProceedToCheckout}
                className="flex-1"
                disabled={!selectedVehicle || !startDate || !startTime || !duration}
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
