"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { AppHeader } from "@/components/layout/app-header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { ArrowLeft, History, Search, Download, Eye } from "lucide-react"
import type { User, ParkingSession } from "@/lib/types"

export default function HistoryPage() {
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

  const [searchTerm, setSearchTerm] = useState("")
  const [sessions] = useState<ParkingSession[]>([
    {
      id: "1",
      userId: "1",
      vehicleId: "1",
      zoneId: "zone-a",
      startTime: new Date(Date.now() - 24 * 60 * 60 * 1000),
      endTime: new Date(Date.now() - 21 * 60 * 60 * 1000),
      amount: 15.0,
      paymentMethod: "pssp",
      status: "expired",
      qrCode: "MP-SESSION-1-ABC123",
      createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000),
    },
    {
      id: "2",
      userId: "1",
      vehicleId: "1",
      zoneId: "zone-b",
      startTime: new Date(Date.now() - 48 * 60 * 60 * 1000),
      endTime: new Date(Date.now() - 46 * 60 * 60 * 1000),
      amount: 7.0,
      paymentMethod: "cash",
      status: "expired",
      qrCode: "MP-SESSION-2-ABC123",
      createdAt: new Date(Date.now() - 48 * 60 * 60 * 1000),
    },
    {
      id: "3",
      userId: "1",
      vehicleId: "2",
      zoneId: "zone-c",
      startTime: new Date(Date.now() - 72 * 60 * 60 * 1000),
      endTime: new Date(Date.now() - 68 * 60 * 60 * 1000),
      amount: 8.0,
      paymentMethod: "pssp",
      status: "expired",
      qrCode: "MP-SESSION-3-XYZ789",
      createdAt: new Date(Date.now() - 72 * 60 * 60 * 1000),
    },
  ])

  const handleLogout = () => {
    router.push("/login")
  }

  const filteredSessions = sessions.filter(
    (session) =>
      session.zoneId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      session.qrCode.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const totalSpent = sessions.reduce((sum, session) => sum + session.amount, 0)

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "default"
      case "expired":
        return "secondary"
      case "cancelled":
        return "destructive"
      default:
        return "secondary"
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <AppHeader user={user} title="Parking History" onLogout={handleLogout} />

      <main className="container mx-auto p-4 md:p-6 max-w-4xl">
        <div className="mb-6">
          <Button variant="ghost" onClick={() => router.back()} className="mb-4">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-2xl font-bold">{sessions.length}</p>
                <p className="text-sm text-muted-foreground">Total Sessions</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-2xl font-bold">${totalSpent.toFixed(2)}</p>
                <p className="text-sm text-muted-foreground">Total Spent</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-2xl font-bold">${(totalSpent / sessions.length).toFixed(2)}</p>
                <p className="text-sm text-muted-foreground">Average per Session</p>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <History className="h-5 w-5" />
                  Parking History
                </CardTitle>
                <CardDescription>View all your past parking sessions</CardDescription>
              </div>
              <Button variant="outline">
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            {/* Search */}
            <div className="relative mb-6">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by zone or session ID..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>

            {/* Sessions List */}
            <div className="space-y-4">
              {filteredSessions.map((session) => (
                <Card key={session.id} className="border">
                  <CardContent className="pt-6">
                    <div className="flex items-center justify-between">
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <Badge variant={getStatusColor(session.status)}>{session.status.toUpperCase()}</Badge>
                          <span className="font-medium">Zone {session.zoneId.toUpperCase()}</span>
                        </div>

                        <div className="text-sm text-muted-foreground">
                          <p>Date: {session.startTime.toLocaleDateString()}</p>
                          <p>
                            Time: {session.startTime.toLocaleTimeString()} - {session.endTime.toLocaleTimeString()}
                          </p>
                          <p>Payment: {session.paymentMethod.toUpperCase()}</p>
                        </div>
                      </div>

                      <div className="text-right flex items-center gap-4">
                        <div>
                          <p className="font-semibold text-lg">${session.amount.toFixed(2)}</p>
                          <p className="text-sm text-muted-foreground">
                            {Math.round(
                              (session.endTime.getTime() - session.startTime.getTime()) / (1000 * 60 * 60 * 100),
                            ) / 10}
                            h
                          </p>
                        </div>

                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => router.push(`/motorist/receipt/${session.id}`)}
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}

              {filteredSessions.length === 0 && (
                <div className="text-center py-12">
                  <History className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">No sessions found</h3>
                  <p className="text-muted-foreground">
                    {searchTerm ? "Try adjusting your search terms" : "You haven't parked with MetroPark yet"}
                  </p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
