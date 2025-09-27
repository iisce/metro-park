"use client"

import { useState } from "react"
import { AppHeader } from "@/components/layout/app-header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { BarChart3, Download, Calendar, TrendingUp, AlertTriangle, CheckCircle, Clock, MapPin } from "lucide-react"
import type { User } from "@/lib/types"
import { useRouter } from "next/navigation"

interface DailyReport {
  date: string
  scansCompleted: number
  violationsIssued: number
  validParkingFound: number
  hoursWorked: number
  zonesPatrolled: string[]
}

interface WeeklyStats {
  totalScans: number
  totalViolations: number
  totalValidParking: number
  totalHours: number
  averageComplianceRate: number
  topViolationZone: string
}

export default function ReportsPage() {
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

  const [selectedPeriod, setSelectedPeriod] = useState("this-week")
  const [selectedZone, setSelectedZone] = useState("all")

  const [dailyReports] = useState<DailyReport[]>([
    {
      date: "2024-05-20",
      scansCompleted: 47,
      violationsIssued: 8,
      validParkingFound: 39,
      hoursWorked: 8,
      zonesPatrolled: ["Zone A", "Zone B", "Zone D"],
    },
    {
      date: "2024-05-19",
      scansCompleted: 52,
      violationsIssued: 12,
      validParkingFound: 40,
      hoursWorked: 8,
      zonesPatrolled: ["Zone A", "Zone C", "Zone D"],
    },
    {
      date: "2024-05-18",
      scansCompleted: 38,
      violationsIssued: 6,
      validParkingFound: 32,
      hoursWorked: 7.5,
      zonesPatrolled: ["Zone B", "Zone C"],
    },
    {
      date: "2024-05-17",
      scansCompleted: 45,
      violationsIssued: 9,
      validParkingFound: 36,
      hoursWorked: 8,
      zonesPatrolled: ["Zone A", "Zone B", "Zone C", "Zone D"],
    },
    {
      date: "2024-05-16",
      scansCompleted: 41,
      violationsIssued: 7,
      validParkingFound: 34,
      hoursWorked: 8,
      zonesPatrolled: ["Zone A", "Zone D"],
    },
  ])

  const [weeklyStats] = useState<WeeklyStats>({
    totalScans: 223,
    totalViolations: 42,
    totalValidParking: 181,
    totalHours: 39.5,
    averageComplianceRate: 81.2,
    topViolationZone: "Zone A - Downtown Core",
  })

  const handleLogout = () => {
    router.push("/login")
  }

  const handleDownloadReport = (type: string) => {
    alert(`Downloading ${type} report...`)
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
    })
  }

  const getComplianceRate = (valid: number, total: number) => {
    return ((valid / total) * 100).toFixed(1)
  }

  const getComplianceColor = (rate: number) => {
    if (rate >= 85) return "text-green-600"
    if (rate >= 70) return "text-yellow-600"
    return "text-red-600"
  }

  return (
    <div className="min-h-screen bg-background">
      <AppHeader user={user} title="Performance Reports" onLogout={handleLogout} />

      <main className="container mx-auto p-4 md:p-6 space-y-6">
        {/* Report Controls */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5" />
                  Performance Reports
                </CardTitle>
                <CardDescription>Track your enforcement activities and performance metrics</CardDescription>
              </div>
              <div className="flex gap-2">
                <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
                  <SelectTrigger className="w-40">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="today">Today</SelectItem>
                    <SelectItem value="this-week">This Week</SelectItem>
                    <SelectItem value="this-month">This Month</SelectItem>
                    <SelectItem value="last-month">Last Month</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={selectedZone} onValueChange={setSelectedZone}>
                  <SelectTrigger className="w-32">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Zones</SelectItem>
                    <SelectItem value="zone-a">Zone A</SelectItem>
                    <SelectItem value="zone-b">Zone B</SelectItem>
                    <SelectItem value="zone-c">Zone C</SelectItem>
                    <SelectItem value="zone-d">Zone D</SelectItem>
                  </SelectContent>
                </Select>
                <Button variant="outline" onClick={() => handleDownloadReport("weekly")}>
                  <Download className="h-4 w-4 mr-2" />
                  Export
                </Button>
              </div>
            </div>
          </CardHeader>
        </Card>

        {/* Weekly Overview */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-2xl font-bold">{weeklyStats.totalScans}</p>
                  <p className="text-sm text-muted-foreground">Total Scans</p>
                </div>
                <BarChart3 className="h-8 w-8 text-muted-foreground" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-2xl font-bold">{weeklyStats.totalViolations}</p>
                  <p className="text-sm text-muted-foreground">Violations</p>
                </div>
                <AlertTriangle className="h-8 w-8 text-muted-foreground" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-2xl font-bold text-green-600">{weeklyStats.averageComplianceRate}%</p>
                  <p className="text-sm text-muted-foreground">Compliance Rate</p>
                </div>
                <CheckCircle className="h-8 w-8 text-green-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-2xl font-bold">{weeklyStats.totalHours}h</p>
                  <p className="text-sm text-muted-foreground">Hours Worked</p>
                </div>
                <Clock className="h-8 w-8 text-muted-foreground" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Performance Insights */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Performance Insights
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h4 className="font-medium">Key Metrics</h4>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <span className="text-sm">Average Scans per Hour</span>
                    <span className="font-semibold">
                      {(weeklyStats.totalScans / weeklyStats.totalHours).toFixed(1)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <span className="text-sm">Violation Detection Rate</span>
                    <span className="font-semibold">
                      {((weeklyStats.totalViolations / weeklyStats.totalScans) * 100).toFixed(1)}%
                    </span>
                  </div>
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <span className="text-sm">Most Active Zone</span>
                    <span className="font-semibold">{weeklyStats.topViolationZone}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="font-medium">Performance Trends</h4>
                <div className="space-y-3">
                  <div className="p-3 border rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm">Compliance Improvement</span>
                      <Badge className="bg-green-100 text-green-800 border-green-200">+2.3%</Badge>
                    </div>
                    <p className="text-xs text-muted-foreground">Compared to last week</p>
                  </div>
                  <div className="p-3 border rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm">Efficiency Score</span>
                      <Badge className="bg-blue-100 text-blue-800 border-blue-200">Excellent</Badge>
                    </div>
                    <p className="text-xs text-muted-foreground">Above department average</p>
                  </div>
                  <div className="p-3 border rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm">Evidence Quality</span>
                      <Badge className="bg-green-100 text-green-800 border-green-200">95% Approved</Badge>
                    </div>
                    <p className="text-xs text-muted-foreground">High approval rate</p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Detailed Reports */}
        <Tabs defaultValue="daily" className="space-y-4">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="daily">Daily Reports</TabsTrigger>
            <TabsTrigger value="zones">Zone Analysis</TabsTrigger>
            <TabsTrigger value="violations">Violation Types</TabsTrigger>
          </TabsList>

          <TabsContent value="daily" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  Daily Activity Reports
                </CardTitle>
                <CardDescription>Detailed breakdown of daily enforcement activities</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {dailyReports.map((report, index) => (
                    <Card key={report.date}>
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <h4 className="font-semibold">{formatDate(report.date)}</h4>
                            <p className="text-sm text-muted-foreground">
                              {report.hoursWorked} hours • {report.zonesPatrolled.length} zones
                            </p>
                          </div>
                          <Badge
                            className={getComplianceColor(
                              Number.parseFloat(getComplianceRate(report.validParkingFound, report.scansCompleted)),
                            )}
                          >
                            {getComplianceRate(report.validParkingFound, report.scansCompleted)}% Compliance
                          </Badge>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-3">
                          <div className="text-center p-2 border rounded">
                            <p className="text-lg font-bold">{report.scansCompleted}</p>
                            <p className="text-xs text-muted-foreground">Scans</p>
                          </div>
                          <div className="text-center p-2 border rounded">
                            <p className="text-lg font-bold text-red-600">{report.violationsIssued}</p>
                            <p className="text-xs text-muted-foreground">Violations</p>
                          </div>
                          <div className="text-center p-2 border rounded">
                            <p className="text-lg font-bold text-green-600">{report.validParkingFound}</p>
                            <p className="text-xs text-muted-foreground">Valid</p>
                          </div>
                          <div className="text-center p-2 border rounded">
                            <p className="text-lg font-bold">
                              {(report.scansCompleted / report.hoursWorked).toFixed(1)}
                            </p>
                            <p className="text-xs text-muted-foreground">Scans/Hr</p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <MapPin className="h-4 w-4 text-muted-foreground" />
                          <span className="text-sm text-muted-foreground">
                            Zones: {report.zonesPatrolled.join(", ")}
                          </span>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="zones" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="h-5 w-5" />
                  Zone Performance Analysis
                </CardTitle>
                <CardDescription>Enforcement activity breakdown by parking zones</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { zone: "Zone A - Downtown Core", scans: 89, violations: 18, compliance: 79.8 },
                    { zone: "Zone B - Shopping District", scans: 67, violations: 12, compliance: 82.1 },
                    { zone: "Zone C - Residential Area", scans: 34, violations: 4, compliance: 88.2 },
                    { zone: "Zone D - Business District", scans: 33, violations: 8, compliance: 75.8 },
                  ].map((zoneData, index) => (
                    <Card key={zoneData.zone}>
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between mb-3">
                          <h4 className="font-semibold">{zoneData.zone}</h4>
                          <Badge className={getComplianceColor(zoneData.compliance)}>
                            {zoneData.compliance}% Compliance
                          </Badge>
                        </div>

                        <div className="grid grid-cols-3 gap-4">
                          <div className="text-center p-2 border rounded">
                            <p className="text-lg font-bold">{zoneData.scans}</p>
                            <p className="text-xs text-muted-foreground">Total Scans</p>
                          </div>
                          <div className="text-center p-2 border rounded">
                            <p className="text-lg font-bold text-red-600">{zoneData.violations}</p>
                            <p className="text-xs text-muted-foreground">Violations</p>
                          </div>
                          <div className="text-center p-2 border rounded">
                            <p className="text-lg font-bold text-green-600">{zoneData.scans - zoneData.violations}</p>
                            <p className="text-xs text-muted-foreground">Valid Parking</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="violations" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5" />
                  Violation Type Analysis
                </CardTitle>
                <CardDescription>Breakdown of violation types and frequency</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { type: "Expired Meter", count: 15, percentage: 35.7, trend: "+2" },
                    { type: "No Valid Pass", count: 12, percentage: 28.6, trend: "-1" },
                    { type: "Overstay Duration", count: 8, percentage: 19.0, trend: "+3" },
                    { type: "Invalid Zone", count: 4, percentage: 9.5, trend: "0" },
                    { type: "Fraudulent Pass", count: 3, percentage: 7.1, trend: "-1" },
                  ].map((violation, index) => (
                    <Card key={violation.type}>
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-semibold">{violation.type}</h4>
                          <div className="flex items-center gap-2">
                            <Badge variant="outline">{violation.percentage}%</Badge>
                            <Badge
                              className={
                                violation.trend.startsWith("+")
                                  ? "bg-red-100 text-red-800 border-red-200"
                                  : violation.trend.startsWith("-")
                                    ? "bg-green-100 text-green-800 border-green-200"
                                    : "bg-gray-100 text-gray-800 border-gray-200"
                              }
                            >
                              {violation.trend === "0" ? "No change" : `${violation.trend} from last week`}
                            </Badge>
                          </div>
                        </div>

                        <div className="flex items-center justify-between">
                          <span className="text-2xl font-bold">{violation.count}</span>
                          <span className="text-sm text-muted-foreground">violations this week</span>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
