"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { AppHeader } from "@/components/layout/app-header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { LoadingSpinner } from "@/components/shared/loading-spinner"
import { ArrowLeft, MapPin, Clock, CreditCard, Car } from "lucide-react"
import type { User, Vehicle, Zone } from "@/lib/types"

export default function ParkNowPage() {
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
  ])

  const [zones] = useState<Zone[]>([
    { id: "zone-a", name: "Zone A - Downtown", hourlyRate: 5.0, maxDuration: 8, isActive: true },
    { id: "zone-b", name: "Zone B - Shopping District", hourlyRate: 3.5, maxDuration: 12, isActive: true },
    { id: "zone-c", name: "Zone C - Residential", hourlyRate: 2.0, maxDuration: 24, isActive: true },
  ])

  const [selectedVehicle, setSelectedVehicle] = useState("")
  const [selectedZone, setSelectedZone] = useState("")
  const [duration, setDuration] = useState("2")
  const [paymentMethod, setPaymentMethod] = useState<"pssp" | "cash">("pssp")
  const [isProcessing, setIsProcessing] = useState(false)
  const [error, setError] = useState("")

  const selectedZoneData = zones.find((z) => z.id === selectedZone)
  const totalAmount = selectedZoneData ? selectedZoneData.hourlyRate * Number.parseFloat(duration) : 0

  const handleLogout = () => {
    router.push("/login")
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsProcessing(true)
    setError("")

    try {
      // Validate form
      if (!selectedVehicle || !selectedZone || !duration) {
        throw new Error("Please fill in all required fields")
      }

      // Simulate payment processing
      await new Promise((resolve) => setTimeout(resolve, 2000))

      // Redirect to receipt page
      router.push("/motorist/receipt/new-session")
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to process parking payment")
    } finally {
      setIsProcessing(false)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <AppHeader user={user} title="Park Now" onLogout={handleLogout} />

      <main className="container mx-auto p-4 md:p-6 max-w-2xl">
        <div className="mb-6">
          <Button variant="ghost" onClick={() => router.back()} className="mb-4">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Start Parking Session</CardTitle>
            <CardDescription>Select your vehicle, parking zone, and duration to begin</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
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
                          {vehicle.plateNumber} - {vehicle.make} {vehicle.model}
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Zone Selection */}
              <div className="space-y-2">
                <Label htmlFor="zone">Parking Zone</Label>
                <Select value={selectedZone} onValueChange={setSelectedZone}>
                  <SelectTrigger>
                    <SelectValue placeholder="Choose parking zone" />
                  </SelectTrigger>
                  <SelectContent>
                    {zones.map((zone) => (
                      <SelectItem key={zone.id} value={zone.id}>
                        <div className="flex items-center justify-between w-full">
                          <div className="flex items-center gap-2">
                            <MapPin className="h-4 w-4" />
                            {zone.name}
                          </div>
                          <Badge variant="secondary">${zone.hourlyRate}/hr</Badge>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Duration */}
              <div className="space-y-2">
                <Label htmlFor="duration">Duration (hours)</Label>
                <Input
                  id="duration"
                  type="number"
                  min="0.5"
                  max={selectedZoneData?.maxDuration || 24}
                  step="0.5"
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                  placeholder="Enter parking duration"
                />
                {selectedZoneData && (
                  <p className="text-sm text-muted-foreground">
                    Maximum duration: {selectedZoneData.maxDuration} hours
                  </p>
                )}
              </div>

              {/* Payment Method */}
              <div className="space-y-2">
                <Label>Payment Method</Label>
                <div className="grid grid-cols-2 gap-4">
                  <Button
                    type="button"
                    variant={paymentMethod === "pssp" ? "default" : "outline"}
                    onClick={() => setPaymentMethod("pssp")}
                    className="h-16 flex-col gap-2"
                  >
                    <CreditCard className="h-5 w-5" />
                    <span className="text-sm">PSSP Payment</span>
                  </Button>
                  <Button
                    type="button"
                    variant={paymentMethod === "cash" ? "default" : "outline"}
                    onClick={() => setPaymentMethod("cash")}
                    className="h-16 flex-col gap-2"
                  >
                    <Clock className="h-5 w-5" />
                    <span className="text-sm">Cash Payment</span>
                  </Button>
                </div>
              </div>

              {/* Summary */}
              {selectedZoneData && duration && (
                <Card className="bg-muted/50">
                  <CardContent className="pt-6">
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span>Zone:</span>
                        <span className="font-medium">{selectedZoneData.name}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Rate:</span>
                        <span>${selectedZoneData.hourlyRate.toFixed(2)}/hour</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Duration:</span>
                        <span>{duration} hours</span>
                      </div>
                      <div className="flex justify-between border-t pt-2">
                        <span className="font-semibold">Total:</span>
                        <span className="font-semibold text-lg">${totalAmount.toFixed(2)}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}

              {error && (
                <Alert variant="destructive">
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              <Button
                type="submit"
                className="w-full"
                disabled={isProcessing || !selectedVehicle || !selectedZone || !duration}
              >
                {isProcessing ? (
                  <LoadingSpinner size="sm" text="Processing Payment..." />
                ) : (
                  `Pay $${totalAmount.toFixed(2)} & Start Parking`
                )}
              </Button>
            </form>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
