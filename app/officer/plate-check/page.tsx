"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { AppHeader } from "@/components/layout/app-header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { LoadingSpinner } from "@/components/shared/loading-spinner"
import { ArrowLeft, Car, Search, CheckCircle, AlertTriangle, Clock } from "lucide-react"
import type { User } from "@/lib/types"

export default function PlateCheckPage() {
  const router = useRouter()
  const [user] = useState<User>({
    id: "1",
    email: "officer@metropark.com",
    role: "officer",
    firstName: "Mike",
    lastName: "Rodriguez",
    createdAt: new Date(),
    updatedAt: new Date(),
  })

  const [plateNumber, setPlateNumber] = useState("")
  const [selectedZone, setSelectedZone] = useState("")
  const [isSearching, setIsSearching] = useState(false)
  const [searchResult, setSearchResult] = useState<{
    status: "valid" | "expired" | "no_payment" | "not_found"
    message: string
    details?: any
  } | null>(null)
  const [error, setError] = useState("")

  const zones = [
    { id: "zone-a", name: "Zone A - Downtown" },
    { id: "zone-b", name: "Zone B - Shopping District" },
    { id: "zone-c", name: "Zone C - Residential" },
  ]

  const handleLogout = () => {
    router.push("/login")
  }

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSearching(true)
    setError("")
    setSearchResult(null)

    try {
      if (!plateNumber.trim() || !selectedZone) {
        throw new Error("Please enter plate number and select zone")
      }

      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500))

      // Mock search results
      const mockResult = Math.random()
      if (mockResult > 0.6) {
        // Valid parking
        setSearchResult({
          status: "valid",
          message: "Valid Parking Found",
          details: {
            plateNumber: plateNumber.toUpperCase(),
            zone: selectedZone,
            startTime: new Date(Date.now() - 1 * 60 * 60 * 1000).toLocaleTimeString(),
            endTime: new Date(Date.now() + 2 * 60 * 60 * 1000).toLocaleTimeString(),
            amount: "$15.00",
            paymentMethod: "PSSP",
          },
        })
      } else if (mockResult > 0.3) {
        // Expired parking
        setSearchResult({
          status: "expired",
          message: "Parking Session Expired",
          details: {
            plateNumber: plateNumber.toUpperCase(),
            zone: selectedZone,
            startTime: new Date(Date.now() - 4 * 60 * 60 * 1000).toLocaleTimeString(),
            endTime: new Date(Date.now() - 1 * 60 * 60 * 1000).toLocaleTimeString(),
            amount: "$10.00",
            paymentMethod: "Cash",
          },
        })
      } else if (mockResult > 0.1) {
        // No payment found
        setSearchResult({
          status: "no_payment",
          message: "No Valid Payment Found",
          details: {
            plateNumber: plateNumber.toUpperCase(),
            zone: selectedZone,
          },
        })
      } else {
        // Not found
        setSearchResult({
          status: "not_found",
          message: "Vehicle Not Found",
          details: {
            plateNumber: plateNumber.toUpperCase(),
            zone: selectedZone,
          },
        })
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Search failed")
    } finally {
      setIsSearching(false)
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "valid":
        return <CheckCircle className="h-8 w-8 text-green-600" />
      case "expired":
        return <Clock className="h-8 w-8 text-red-600" />
      case "no_payment":
      case "not_found":
        return <AlertTriangle className="h-8 w-8 text-red-600" />
      default:
        return <AlertTriangle className="h-8 w-8 text-yellow-600" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "valid":
        return "border-green-500 bg-green-50"
      case "expired":
      case "no_payment":
      case "not_found":
        return "border-red-500 bg-red-50"
      default:
        return "border-yellow-500 bg-yellow-50"
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <AppHeader user={user} title="Plate Number Check" onLogout={handleLogout} />

      <main className="container mx-auto p-4 md:p-6 max-w-2xl">
        <div className="mb-6">
          <Button variant="ghost" onClick={() => router.back()} className="mb-4">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Car className="h-5 w-5" />
              Check Plate Number
            </CardTitle>
            <CardDescription>Verify parking payment status for a specific vehicle and zone</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSearch} className="space-y-6">
              {/* Plate Number Input */}
              <div className="space-y-2">
                <Label htmlFor="plateNumber">Plate Number</Label>
                <Input
                  id="plateNumber"
                  type="text"
                  placeholder="Enter plate number (e.g., ABC-123)"
                  value={plateNumber}
                  onChange={(e) => setPlateNumber(e.target.value.toUpperCase())}
                  className="text-center text-lg font-mono"
                  maxLength={10}
                />
              </div>

              {/* Zone Selection */}
              <div className="space-y-2">
                <Label htmlFor="zone">Parking Zone</Label>
                <Select value={selectedZone} onValueChange={setSelectedZone}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select the parking zone" />
                  </SelectTrigger>
                  <SelectContent>
                    {zones.map((zone) => (
                      <SelectItem key={zone.id} value={zone.id}>
                        {zone.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {error && (
                <Alert variant="destructive">
                  <AlertTriangle className="h-4 w-4" />
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              <Button
                type="submit"
                className="w-full"
                size="lg"
                disabled={isSearching || !plateNumber.trim() || !selectedZone}
              >
                {isSearching ? (
                  <LoadingSpinner size="sm" text="Searching..." />
                ) : (
                  <>
                    <Search className="h-5 w-5 mr-2" />
                    Check Parking Status
                  </>
                )}
              </Button>
            </form>

            {/* Search Result */}
            {searchResult && (
              <Card className={`mt-6 border-2 ${getStatusColor(searchResult.status)}`}>
                <CardContent className="pt-6">
                  <div className="flex items-center gap-3 mb-4">
                    {getStatusIcon(searchResult.status)}
                    <div>
                      <h3 className="font-semibold text-lg">{searchResult.message}</h3>
                    </div>
                  </div>

                  {searchResult.details && (
                    <div className="space-y-2 text-sm mb-4">
                      <div className="flex justify-between">
                        <span>Plate Number:</span>
                        <span className="font-medium font-mono">{searchResult.details.plateNumber}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Zone:</span>
                        <span className="font-medium">{searchResult.details.zone.toUpperCase()}</span>
                      </div>

                      {searchResult.status === "valid" && (
                        <>
                          <div className="flex justify-between">
                            <span>Started:</span>
                            <span className="font-medium">{searchResult.details.startTime}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Expires:</span>
                            <span className="font-medium">{searchResult.details.endTime}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Amount:</span>
                            <span className="font-medium">{searchResult.details.amount}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Payment:</span>
                            <span className="font-medium">{searchResult.details.paymentMethod}</span>
                          </div>
                        </>
                      )}

                      {searchResult.status === "expired" && (
                        <>
                          <div className="flex justify-between">
                            <span>Started:</span>
                            <span className="font-medium">{searchResult.details.startTime}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Expired:</span>
                            <span className="font-medium text-red-600">{searchResult.details.endTime}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Amount:</span>
                            <span className="font-medium">{searchResult.details.amount}</span>
                          </div>
                        </>
                      )}
                    </div>
                  )}

                  <div className="space-y-2">
                    {(searchResult.status === "expired" ||
                      searchResult.status === "no_payment" ||
                      searchResult.status === "not_found") && (
                      <Button
                        onClick={() => router.push(`/officer/violation?plate=${plateNumber}&zone=${selectedZone}`)}
                        variant="destructive"
                        className="w-full"
                      >
                        Issue Violation
                      </Button>
                    )}
                    <Button
                      onClick={() => {
                        setSearchResult(null)
                        setPlateNumber("")
                        setSelectedZone("")
                      }}
                      variant="outline"
                      className="w-full"
                    >
                      Check Another Plate
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
