"use client"

import { useState, useEffect } from "react"
import { AppHeader } from "@/components/layout/app-header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { MapPin, Clock, Route, Play, Pause, Square, Navigation, CheckCircle, AlertTriangle } from "lucide-react"
import type { User } from "@/lib/types"
import { useRouter } from "next/navigation"

interface PatrolZone {
  id: string
  name: string
  description: string
  priority: "high" | "medium" | "low"
  estimatedTime: number
  spacesCount: number
  lastPatrolled?: Date
}

export default function PatrolPage() {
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

  const [patrolStatus, setPatrolStatus] = useState<"idle" | "active" | "paused">("idle")
  const [currentZone, setCurrentZone] = useState<string | null>(null)
  const [patrolStartTime, setPatrolStartTime] = useState<Date | null>(null)
  const [elapsedTime, setElapsedTime] = useState(0)

  const [patrolZones] = useState<PatrolZone[]>([
    {
      id: "zone-a",
      name: "Zone A - Downtown Core",
      description: "High-traffic business district with premium parking",
      priority: "high",
      estimatedTime: 45,
      spacesCount: 120,
      lastPatrolled: new Date(Date.now() - 2 * 60 * 60 * 1000),
    },
    {
      id: "zone-b",
      name: "Zone B - Shopping District",
      description: "Retail area with moderate turnover",
      priority: "medium",
      estimatedTime: 30,
      spacesCount: 85,
      lastPatrolled: new Date(Date.now() - 4 * 60 * 60 * 1000),
    },
    {
      id: "zone-c",
      name: "Zone C - Residential Area",
      description: "Quiet residential parking with long-term stays",
      priority: "low",
      estimatedTime: 20,
      spacesCount: 60,
      lastPatrolled: new Date(Date.now() - 6 * 60 * 60 * 1000),
    },
    {
      id: "zone-d",
      name: "Zone D - Entertainment District",
      description: "Evening hotspot with variable demand",
      priority: "high",
      estimatedTime: 35,
      spacesCount: 95,
      lastPatrolled: new Date(Date.now() - 1 * 60 * 60 * 1000),
    },
  ])

  const [todayStats] = useState({
    zonesPatrolled: 3,
    totalScans: 47,
    violationsFound: 8,
    hoursActive: 6.5,
  })

  useEffect(() => {
    let interval: NodeJS.Timeout
    if (patrolStatus === "active" && patrolStartTime) {
      interval = setInterval(() => {
        setElapsedTime(Math.floor((Date.now() - patrolStartTime.getTime()) / 1000))
      }, 1000)
    }
    return () => clearInterval(interval)
  }, [patrolStatus, patrolStartTime])

  const handleLogout = () => {
    router.push("/login")
  }

  const startPatrol = (zoneId: string) => {
    setCurrentZone(zoneId)
    setPatrolStatus("active")
    setPatrolStartTime(new Date())
    setElapsedTime(0)
  }

  const pausePatrol = () => {
    setPatrolStatus("paused")
  }

  const resumePatrol = () => {
    setPatrolStatus("active")
  }

  const endPatrol = () => {
    setPatrolStatus("idle")
    setCurrentZone(null)
    setPatrolStartTime(null)
    setElapsedTime(0)
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "bg-red-100 text-red-800 border-red-200"
      case "medium":
        return "bg-yellow-100 text-yellow-800 border-yellow-200"
      case "low":
        return "bg-green-100 text-green-800 border-green-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600)
    const minutes = Math.floor((seconds % 3600) / 60)
    const secs = seconds % 60

    if (hours > 0) {
      return `${hours}:${minutes.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`
    }
    return `${minutes}:${secs.toString().padStart(2, "0")}`
  }

  const formatLastPatrolled = (date: Date) => {
    const now = new Date()
    const diff = now.getTime() - date.getTime()
    const hours = Math.floor(diff / (1000 * 60 * 60))

    if (hours < 1) return "Less than 1 hour ago"
    if (hours === 1) return "1 hour ago"
    return `${hours} hours ago`
  }

  const currentZoneData = patrolZones.find((zone) => zone.id === currentZone)

  return (
    <div className="min-h-screen bg-background">
      <AppHeader user={user} title="Patrol Management" onLogout={handleLogout} />

      <main className="container mx-auto p-4 md:p-6 space-y-6">
        {/* Current Patrol Status */}
        {patrolStatus !== "idle" && currentZoneData && (
          <Card className="border-primary/50 bg-primary/5">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Route className="h-5 w-5" />
                Active Patrol - {currentZoneData.name}
              </CardTitle>
              <CardDescription>Currently patrolling {currentZoneData.description.toLowerCase()}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-4">
                  <div className="text-center">
                    <p className="text-2xl font-bold">{formatTime(elapsedTime)}</p>
                    <p className="text-sm text-muted-foreground">Elapsed Time</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold">{currentZoneData.spacesCount}</p>
                    <p className="text-sm text-muted-foreground">Total Spaces</p>
                  </div>
                </div>

                <div className="flex gap-2">
                  {patrolStatus === "active" && (
                    <Button variant="outline" onClick={pausePatrol}>
                      <Pause className="h-4 w-4 mr-2" />
                      Pause
                    </Button>
                  )}
                  {patrolStatus === "paused" && (
                    <Button onClick={resumePatrol}>
                      <Play className="h-4 w-4 mr-2" />
                      Resume
                    </Button>
                  )}
                  <Button variant="destructive" onClick={endPatrol}>
                    <Square className="h-4 w-4 mr-2" />
                    End Patrol
                  </Button>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <Button onClick={() => router.push("/officer/scan")} className="h-16 flex-col gap-2">
                  <CheckCircle className="h-5 w-5" />
                  <span className="text-sm">Scan QR</span>
                </Button>
                <Button
                  variant="outline"
                  onClick={() => router.push("/officer/plate-check")}
                  className="h-16 flex-col gap-2"
                >
                  <AlertTriangle className="h-5 w-5" />
                  <span className="text-sm">Check Plate</span>
                </Button>
                <Button
                  variant="outline"
                  onClick={() => router.push("/officer/violation")}
                  className="h-16 flex-col gap-2"
                >
                  <AlertTriangle className="h-5 w-5" />
                  <span className="text-sm">Issue Violation</span>
                </Button>
                <Button variant="outline" className="h-16 flex-col gap-2 bg-transparent">
                  <Navigation className="h-5 w-5" />
                  <span className="text-sm">Navigation</span>
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Today's Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-2xl font-bold">{todayStats.zonesPatrolled}</p>
                <p className="text-sm text-muted-foreground">Zones Patrolled</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-2xl font-bold">{todayStats.totalScans}</p>
                <p className="text-sm text-muted-foreground">Total Scans</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-2xl font-bold">{todayStats.violationsFound}</p>
                <p className="text-sm text-muted-foreground">Violations Found</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-2xl font-bold">{todayStats.hoursActive}h</p>
                <p className="text-sm text-muted-foreground">Hours Active</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Patrol Zones */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MapPin className="h-5 w-5" />
              Patrol Zones
            </CardTitle>
            <CardDescription>Select a zone to begin patrol</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {patrolZones.map((zone) => (
                <Card key={zone.id} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h3 className="font-semibold">{zone.name}</h3>
                          <Badge className={getPriorityColor(zone.priority)}>{zone.priority} priority</Badge>
                        </div>
                        <p className="text-muted-foreground text-sm mb-2">{zone.description}</p>

                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
                          <div className="flex items-center gap-2">
                            <Clock className="h-4 w-4 text-muted-foreground" />
                            <span>~{zone.estimatedTime} min</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <MapPin className="h-4 w-4 text-muted-foreground" />
                            <span>{zone.spacesCount} spaces</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Route className="h-4 w-4 text-muted-foreground" />
                            <span>{zone.lastPatrolled ? formatLastPatrolled(zone.lastPatrolled) : "Never"}</span>
                          </div>
                        </div>
                      </div>

                      <div className="ml-4">
                        <Button
                          onClick={() => startPatrol(zone.id)}
                          disabled={patrolStatus !== "idle"}
                          className="w-full"
                        >
                          <Play className="h-4 w-4 mr-2" />
                          Start Patrol
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Patrol Progress */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5" />
              Daily Progress
            </CardTitle>
            <CardDescription>Your patrol coverage for today</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Zones Covered</span>
                <span className="text-sm text-muted-foreground">
                  {todayStats.zonesPatrolled} of {patrolZones.length}
                </span>
              </div>
              <Progress value={(todayStats.zonesPatrolled / patrolZones.length) * 100} className="h-2" />

              <div className="grid grid-cols-2 gap-4 mt-4">
                <div className="text-center p-3 border rounded-lg">
                  <p className="text-lg font-bold text-green-600">
                    {(((todayStats.totalScans - todayStats.violationsFound) / todayStats.totalScans) * 100).toFixed(0)}%
                  </p>
                  <p className="text-sm text-muted-foreground">Compliance Rate</p>
                </div>
                <div className="text-center p-3 border rounded-lg">
                  <p className="text-lg font-bold">{(todayStats.totalScans / todayStats.hoursActive).toFixed(1)}</p>
                  <p className="text-sm text-muted-foreground">Scans per Hour</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
