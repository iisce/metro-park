"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Car, Search, CheckCircle, XCircle, Clock, ArrowLeft } from "lucide-react"
import Link from "next/link"

// Mock data for demonstration
const mockParkingData = {
  ABC123: {
    plateNumber: "ABC123",
    status: "valid",
    expiresAt: "2024-01-15T16:30:00Z",
    zone: "Zone A - Downtown",
    receiptId: "RCP-2024-001234",
    vehicleType: "Car",
    paymentMethod: "Credit Card",
  },
  XYZ789: {
    plateNumber: "XYZ789",
    status: "expired",
    expiresAt: "2024-01-15T12:00:00Z",
    zone: "Zone B - Shopping District",
    receiptId: "RCP-2024-001235",
    vehicleType: "SUV",
    paymentMethod: "Cash Voucher",
  },
  DEF456: {
    plateNumber: "DEF456",
    status: "not_found",
    expiresAt: null,
    zone: null,
    receiptId: null,
    vehicleType: null,
    paymentMethod: null,
  },
}

export default function StatusPage() {
  const [plateNumber, setPlateNumber] = useState("")
  const [searchResult, setSearchResult] = useState<any>(null)
  const [isSearching, setIsSearching] = useState(false)

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!plateNumber.trim()) return

    setIsSearching(true)

    // Simulate API call
    setTimeout(() => {
      const result = mockParkingData[plateNumber.toUpperCase() as keyof typeof mockParkingData] || {
        plateNumber: plateNumber.toUpperCase(),
        status: "not_found",
        expiresAt: null,
        zone: null,
        receiptId: null,
        vehicleType: null,
        paymentMethod: null,
      }

      setSearchResult(result)
      setIsSearching(false)
    }, 1000)
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "valid":
        return (
          <Badge className="bg-green-100 text-green-800 border-green-200">
            <CheckCircle className="h-3 w-3 mr-1" />
            Valid
          </Badge>
        )
      case "expired":
        return (
          <Badge variant="destructive">
            <XCircle className="h-3 w-3 mr-1" />
            Expired
          </Badge>
        )
      case "not_found":
        return (
          <Badge variant="secondary">
            <Clock className="h-3 w-3 mr-1" />
            Not Found
          </Badge>
        )
      default:
        return <Badge variant="outline">Unknown</Badge>
    }
  }

  const formatDateTime = (dateString: string) => {
    return new Date(dateString).toLocaleString()
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-2">
            <Car className="h-8 w-8 text-primary" />
            <span className="text-2xl font-bold text-primary">MetroPark</span>
          </Link>
          <Link href="/">
            <Button variant="outline" size="sm">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Home
            </Button>
          </Link>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          {/* Page Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold mb-2">Parking Status Checker</h1>
            <p className="text-muted-foreground">Check if a vehicle has valid parking by entering the plate number</p>
          </div>

          {/* Search Form */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Search className="h-5 w-5 mr-2" />
                Search Vehicle
              </CardTitle>
              <CardDescription>Enter a plate number to check parking status</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSearch} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="plateNumber">Plate Number</Label>
                  <Input
                    id="plateNumber"
                    value={plateNumber}
                    onChange={(e) => setPlateNumber(e.target.value.toUpperCase())}
                    placeholder="Enter plate number (e.g., ABC123)"
                    className="text-center text-lg font-mono"
                    required
                  />
                </div>
                <Button type="submit" className="w-full" disabled={isSearching}>
                  {isSearching ? "Searching..." : "Check Status"}
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Search Results */}
          {searchResult && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>Parking Status</span>
                  {getStatusBadge(searchResult.status)}
                </CardTitle>
                <CardDescription>
                  Results for plate number: <strong>{searchResult.plateNumber}</strong>
                </CardDescription>
              </CardHeader>
              <CardContent>
                {searchResult.status === "not_found" ? (
                  <div className="text-center py-8">
                    <XCircle className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-lg font-semibold mb-2">No Parking Record Found</h3>
                    <p className="text-muted-foreground">
                      This vehicle does not have an active parking session or the plate number was not found in our
                      system.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label className="text-sm font-medium text-muted-foreground">Zone</Label>
                        <p className="text-sm">{searchResult.zone}</p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium text-muted-foreground">Vehicle Type</Label>
                        <p className="text-sm">{searchResult.vehicleType}</p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium text-muted-foreground">Expires At</Label>
                        <p className="text-sm">{formatDateTime(searchResult.expiresAt)}</p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium text-muted-foreground">Payment Method</Label>
                        <p className="text-sm">{searchResult.paymentMethod}</p>
                      </div>
                    </div>

                    <div className="border-t pt-4">
                      <Label className="text-sm font-medium text-muted-foreground">Receipt ID</Label>
                      <p className="text-sm font-mono">{searchResult.receiptId}</p>
                    </div>

                    {searchResult.status === "expired" && (
                      <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                        <h4 className="font-semibold text-red-800 mb-1">Parking Expired</h4>
                        <p className="text-sm text-red-700">
                          This parking session has expired. The vehicle may be subject to enforcement action.
                        </p>
                      </div>
                    )}

                    {searchResult.status === "valid" && (
                      <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                        <h4 className="font-semibold text-green-800 mb-1">Valid Parking</h4>
                        <p className="text-sm text-green-700">
                          This vehicle has valid parking until the expiration time shown above.
                        </p>
                      </div>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          )}

          {/* Demo Data Info */}
          <Card className="mt-8 bg-muted/50">
            <CardHeader>
              <CardTitle className="text-sm">Demo Data</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-2">Try these sample plate numbers:</p>
              <div className="flex flex-wrap gap-2">
                <Badge variant="outline" className="cursor-pointer" onClick={() => setPlateNumber("ABC123")}>
                  ABC123 (Valid)
                </Badge>
                <Badge variant="outline" className="cursor-pointer" onClick={() => setPlateNumber("XYZ789")}>
                  XYZ789 (Expired)
                </Badge>
                <Badge variant="outline" className="cursor-pointer" onClick={() => setPlateNumber("DEF456")}>
                  DEF456 (Not Found)
                </Badge>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
