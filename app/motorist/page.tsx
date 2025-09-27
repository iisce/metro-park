"use client"

import { useState } from "react"
import { AppHeader } from "@/components/layout/app-header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Clock, Car, CreditCard, QrCode, Plus, History } from "lucide-react"
import type { User, ParkingSession, Vehicle } from "@/lib/types"
import { useRouter } from "next/navigation"

export default function MotoristDashboard() {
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

  const [activeSessions, setActiveSessions] = useState<ParkingSession[]>([
    {
      id: "1",
      userId: "1",
      vehicleId: "1",
      zoneId: "zone-1",
      startTime: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
      endTime: new Date(Date.now() + 1 * 60 * 60 * 1000), // 1 hour from now
      amount: 15.0,
      paymentMethod: "pssp",
      status: "active",
      qrCode: "MP-SESSION-1-ABC123",
      createdAt: new Date(),
    },
  ])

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

  const handleLogout = () => {
    router.push("/login")
  }

  const getTimeRemaining = (endTime: Date) => {
    const now = new Date()
    const diff = endTime.getTime() - now.getTime()
    const hours = Math.floor(diff / (1000 * 60 * 60))
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))

    if (diff <= 0) return "Expired"
    if (hours > 0) return `${hours}h ${minutes}m remaining`
    return `${minutes}m remaining`
  }

  return (
    <div className="min-h-screen bg-background">
      <AppHeader user={user} title="Motorist Dashboard" onLogout={handleLogout} />

      <main className="container mx-auto p-4 md:p-6 space-y-6">
        {/* Quick Actions */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Button onClick={() => router.push("/motorist/park")} className="h-20 flex-col gap-2">
            <Plus className="h-5 w-5" />
            <span className="text-sm">Park Now</span>
          </Button>

          <Button variant="outline" onClick={() => router.push("/motorist/vehicles")} className="h-20 flex-col gap-2">
            <Car className="h-5 w-5" />
            <span className="text-sm">My Vehicles</span>
          </Button>

          <Button variant="outline" onClick={() => router.push("/motorist/history")} className="h-20 flex-col gap-2">
            <History className="h-5 w-5" />
            <span className="text-sm">History</span>
          </Button>

          <Button variant="outline" onClick={() => router.push("/motorist/receipts")} className="h-20 flex-col gap-2">
            <QrCode className="h-5 w-5" />
            <span className="text-sm">Receipts</span>
          </Button>
        </div>

        {/* Active Parking Sessions */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5" />
              Active Parking Sessions
            </CardTitle>
            <CardDescription>Your currently active parking sessions</CardDescription>
          </CardHeader>
          <CardContent>
            {activeSessions.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-muted-foreground">No active parking sessions</p>
                <Button onClick={() => router.push("/motorist/park")} className="mt-4">
                  Start Parking
                </Button>
              </div>
            ) : (
              <div className="space-y-4">
                {activeSessions.map((session) => {
                  const vehicle = vehicles.find((v) => v.id === session.vehicleId)
                  const timeRemaining = getTimeRemaining(session.endTime)
                  const isExpired = timeRemaining === "Expired"

                  return (
                    <div key={session.id} className="border rounded-lg p-4">
                      <div className="flex items-start justify-between">
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <Badge variant={isExpired ? "destructive" : "default"}>
                              {session.status.toUpperCase()}
                            </Badge>
                            <span className="font-medium">Zone {session.zoneId}</span>
                          </div>

                          <div className="text-sm text-muted-foreground">
                            <p>
                              Vehicle: {vehicle?.plateNumber} ({vehicle?.make} {vehicle?.model})
                            </p>
                            <p>Started: {session.startTime.toLocaleTimeString()}</p>
                            <p>Expires: {session.endTime.toLocaleTimeString()}</p>
                          </div>

                          <div className="flex items-center gap-2">
                            <Clock className="h-4 w-4" />
                            <span className={`font-medium ${isExpired ? "text-destructive" : "text-foreground"}`}>
                              {timeRemaining}
                            </span>
                          </div>
                        </div>

                        <div className="text-right">
                          <p className="font-semibold">${session.amount.toFixed(2)}</p>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => router.push(`/motorist/receipt/${session.id}`)}
                            className="mt-2"
                          >
                            View QR
                          </Button>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </CardContent>
        </Card>

        {/* My Vehicles */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Car className="h-5 w-5" />
              My Vehicles
            </CardTitle>
            <CardDescription>Manage your registered vehicles</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {vehicles.map((vehicle) => (
                <div key={vehicle.id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <p className="font-medium">{vehicle.plateNumber}</p>
                    <p className="text-sm text-muted-foreground">
                      {vehicle.make} {vehicle.model} • {vehicle.color}
                    </p>
                  </div>
                  <Badge variant={vehicle.isActive ? "default" : "secondary"}>
                    {vehicle.isActive ? "Active" : "Inactive"}
                  </Badge>
                </div>
              ))}

              <Button variant="outline" onClick={() => router.push("/motorist/vehicles/add")} className="w-full">
                <Plus className="h-4 w-4 mr-2" />
                Add Vehicle
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CreditCard className="h-5 w-5" />
              Recent Activity
            </CardTitle>
            <CardDescription>Your recent parking transactions</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div>
                  <p className="font-medium">Zone A Parking</p>
                  <p className="text-sm text-muted-foreground">Today, 2:30 PM • ABC-123</p>
                </div>
                <div className="text-right">
                  <p className="font-medium">$15.00</p>
                  <Badge variant="default">Completed</Badge>
                </div>
              </div>

              <Button variant="outline" onClick={() => router.push("/motorist/history")} className="w-full">
                View All History
              </Button>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
