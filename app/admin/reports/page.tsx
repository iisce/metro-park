"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { AppHeader } from "@/components/layout/app-header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { BarChart3, Download, TrendingUp, DollarSign, Users, Car, AlertTriangle, MapPin } from "lucide-react"
import type { User } from "@/lib/types"

export default function AdminReportsPage() {
  const router = useRouter()
  const [user] = useState<User>({
    id: "1",
    email: "admin@metropark.com",
    role: "admin",
    firstName: "Jennifer",
    lastName: "Chen",
    createdAt: new Date(),
    updatedAt: new Date(),
  })

  const [selectedPeriod, setSelectedPeriod] = useState("this-month")
  const [selectedReport, setSelectedReport] = useState("revenue")

  const [reportData] = useState({
    revenue: {
      total: 125750.5,
      growth: 15.2,
      bySource: {
        pssp: 94312.88,
        cash: 31437.62,
      },
      byZone: [
        { zone: "Zone A - Downtown", amount: 45250.2, percentage: 36 },
        { zone: "Zone B - Shopping", amount: 38125.15, percentage: 30 },
        { zone: "Zone C - Residential", amount: 25187.9, percentage: 20 },
        { zone: "Zone D - Business", amount: 17187.25, percentage: 14 },
      ],
    },
    users: {
      total: 2847,
      growth: 8.5,
      breakdown: {
        motorists: 2650,
        agents: 15,
        officers: 12,
        admins: 3,
      },
      activity: {
        activeDaily: 1250,
        activeWeekly: 2100,
        activeMonthly: 2650,
      },
    },
    parking: {
      totalSessions: 15847,
      averageValue: 12.85,
      complianceRate: 87.2,
      byDuration: [
        { duration: "1 hour", count: 4250, percentage: 27 },
        { duration: "2 hours", count: 3950, percentage: 25 },
        { duration: "4 hours", count: 3175, percentage: 20 },
        { duration: "8 hours", count: 2385, percentage: 15 },
        { duration: "All day", count: 2087, percentage: 13 },
      ],
    },
    violations: {
      total: 485,
      paid: 387,
      pending: 67,
      disputed: 31,
      revenue: 12125.0,
      byType: [
        { type: "Expired Meter", count: 175, percentage: 36 },
        { type: "No Valid Pass", count: 145, percentage: 30 },
        { type: "Overstay Duration", count: 97, percentage: 20 },
        { type: "Invalid Zone", count: 43, percentage: 9 },
        { type: "Fraudulent Pass", count: 25, percentage: 5 },
      ],
    },
  })

  const handleLogout = () => {
    router.push("/login")
  }

  const handleDownloadReport = (type: string) => {
    alert(`Downloading ${type} report...`)
  }

  return (
    <div className="min-h-screen bg-background">
      <AppHeader user={user} title="System Reports" onLogout={handleLogout} />

      <main className="container mx-auto p-4 md:p-6 space-y-6">
        {/* Report Controls */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5" />
                  System Reports & Analytics
                </CardTitle>
                <CardDescription>Comprehensive system performance and business intelligence</CardDescription>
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
                    <SelectItem value="this-year">This Year</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={selectedReport} onValueChange={setSelectedReport}>
                  <SelectTrigger className="w-32">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="revenue">Revenue</SelectItem>
                    <SelectItem value="users">Users</SelectItem>
                    <SelectItem value="parking">Parking</SelectItem>
                    <SelectItem value="violations">Violations</SelectItem>
                  </SelectContent>
                </Select>
                <Button variant="outline" onClick={() => handleDownloadReport(selectedReport)}>
                  <Download className="h-4 w-4 mr-2" />
                  Export
                </Button>
              </div>
            </div>
          </CardHeader>
        </Card>

        {/* Key Performance Indicators */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-2xl font-bold">${reportData.revenue.total.toLocaleString()}</p>
                  <p className="text-sm text-muted-foreground">Total Revenue</p>
                </div>
                <div className="text-right">
                  <DollarSign className="h-8 w-8 text-muted-foreground mb-2" />
                  <Badge className="bg-green-100 text-green-800 border-green-200">+{reportData.revenue.growth}%</Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-2xl font-bold">{reportData.users.total.toLocaleString()}</p>
                  <p className="text-sm text-muted-foreground">Total Users</p>
                </div>
                <div className="text-right">
                  <Users className="h-8 w-8 text-muted-foreground mb-2" />
                  <Badge className="bg-blue-100 text-blue-800 border-blue-200">+{reportData.users.growth}%</Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-2xl font-bold">{reportData.parking.totalSessions.toLocaleString()}</p>
                  <p className="text-sm text-muted-foreground">Parking Sessions</p>
                </div>
                <div className="text-right">
                  <Car className="h-8 w-8 text-muted-foreground mb-2" />
                  <Badge className="bg-purple-100 text-purple-800 border-purple-200">
                    ${reportData.parking.averageValue}
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-2xl font-bold">{reportData.parking.complianceRate}%</p>
                  <p className="text-sm text-muted-foreground">Compliance Rate</p>
                </div>
                <div className="text-right">
                  <AlertTriangle className="h-8 w-8 text-muted-foreground mb-2" />
                  <Badge className="bg-green-100 text-green-800 border-green-200">Excellent</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Detailed Reports */}
        <Tabs defaultValue="revenue" className="space-y-4">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="revenue">Revenue Analysis</TabsTrigger>
            <TabsTrigger value="users">User Analytics</TabsTrigger>
            <TabsTrigger value="parking">Parking Insights</TabsTrigger>
            <TabsTrigger value="violations">Violation Reports</TabsTrigger>
          </TabsList>

          <TabsContent value="revenue" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <DollarSign className="h-5 w-5" />
                    Revenue by Source
                  </CardTitle>
                  <CardDescription>Breakdown of payment methods</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 border rounded-lg">
                      <div>
                        <p className="font-medium">PSSP Payments</p>
                        <p className="text-sm text-muted-foreground">Digital payment gateway</p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold">${reportData.revenue.bySource.pssp.toLocaleString()}</p>
                        <p className="text-sm text-muted-foreground">75%</p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between p-4 border rounded-lg">
                      <div>
                        <p className="font-medium">Cash Payments</p>
                        <p className="text-sm text-muted-foreground">Agent voucher sales</p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold">${reportData.revenue.bySource.cash.toLocaleString()}</p>
                        <p className="text-sm text-muted-foreground">25%</p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between p-4 border rounded-lg bg-muted/50">
                      <p className="font-medium">Total Revenue</p>
                      <p className="font-bold text-lg">${reportData.revenue.total.toLocaleString()}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MapPin className="h-5 w-5" />
                    Revenue by Zone
                  </CardTitle>
                  <CardDescription>Geographic revenue distribution</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {reportData.revenue.byZone.map((zone, index) => (
                      <div key={zone.zone} className="flex items-center justify-between p-4 border rounded-lg">
                        <div>
                          <p className="font-medium">{zone.zone}</p>
                          <p className="text-sm text-muted-foreground">{zone.percentage}% of total</p>
                        </div>
                        <p className="font-semibold">${zone.amount.toLocaleString()}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5" />
                  Revenue Trends
                </CardTitle>
                <CardDescription>Monthly revenue performance and projections</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="text-center p-6 border rounded-lg">
                    <p className="text-2xl font-bold text-green-600">+{reportData.revenue.growth}%</p>
                    <p className="text-sm text-muted-foreground">Growth vs Last Month</p>
                  </div>
                  <div className="text-center p-6 border rounded-lg">
                    <p className="text-2xl font-bold">${(reportData.revenue.total * 1.15).toLocaleString()}</p>
                    <p className="text-sm text-muted-foreground">Projected Next Month</p>
                  </div>
                  <div className="text-center p-6 border rounded-lg">
                    <p className="text-2xl font-bold">${(reportData.revenue.total / 30).toFixed(0)}</p>
                    <p className="text-sm text-muted-foreground">Average Daily Revenue</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="users" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Users className="h-5 w-5" />
                    User Breakdown
                  </CardTitle>
                  <CardDescription>User distribution by role</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center gap-3">
                        <Car className="h-5 w-5 text-blue-600" />
                        <span>Motorists</span>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold">{reportData.users.breakdown.motorists.toLocaleString()}</p>
                        <p className="text-sm text-muted-foreground">93.1%</p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center gap-3">
                        <Users className="h-5 w-5 text-green-600" />
                        <span>Agents</span>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold">{reportData.users.breakdown.agents}</p>
                        <p className="text-sm text-muted-foreground">0.5%</p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center gap-3">
                        <AlertTriangle className="h-5 w-5 text-orange-600" />
                        <span>Officers</span>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold">{reportData.users.breakdown.officers}</p>
                        <p className="text-sm text-muted-foreground">0.4%</p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between p-4 border rounded-lg bg-muted/50">
                      <span className="font-medium">Total Users</span>
                      <span className="font-bold text-lg">{reportData.users.total.toLocaleString()}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>User Activity</CardTitle>
                  <CardDescription>Active user engagement metrics</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 border rounded-lg">
                      <div>
                        <p className="font-medium">Daily Active Users</p>
                        <p className="text-sm text-muted-foreground">Users active today</p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold">{reportData.users.activity.activeDaily.toLocaleString()}</p>
                        <p className="text-sm text-muted-foreground">43.9%</p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between p-4 border rounded-lg">
                      <div>
                        <p className="font-medium">Weekly Active Users</p>
                        <p className="text-sm text-muted-foreground">Users active this week</p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold">{reportData.users.activity.activeWeekly.toLocaleString()}</p>
                        <p className="text-sm text-muted-foreground">73.8%</p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between p-4 border rounded-lg">
                      <div>
                        <p className="font-medium">Monthly Active Users</p>
                        <p className="text-sm text-muted-foreground">Users active this month</p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold">{reportData.users.activity.activeMonthly.toLocaleString()}</p>
                        <p className="text-sm text-muted-foreground">93.1%</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="parking" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Car className="h-5 w-5" />
                    Parking Duration Analysis
                  </CardTitle>
                  <CardDescription>Popular parking duration preferences</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {reportData.parking.byDuration.map((duration, index) => (
                      <div key={duration.duration} className="flex items-center justify-between p-4 border rounded-lg">
                        <div>
                          <p className="font-medium">{duration.duration}</p>
                          <p className="text-sm text-muted-foreground">{duration.percentage}% of sessions</p>
                        </div>
                        <p className="font-semibold">{duration.count.toLocaleString()}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Parking Metrics</CardTitle>
                  <CardDescription>Key parking performance indicators</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="text-center p-6 border rounded-lg">
                      <p className="text-3xl font-bold text-primary">
                        {reportData.parking.totalSessions.toLocaleString()}
                      </p>
                      <p className="text-muted-foreground">Total Sessions</p>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="text-center p-4 border rounded-lg">
                        <p className="text-xl font-semibold">${reportData.parking.averageValue}</p>
                        <p className="text-sm text-muted-foreground">Avg Session Value</p>
                      </div>
                      <div className="text-center p-4 border rounded-lg">
                        <p className="text-xl font-semibold">{reportData.parking.complianceRate}%</p>
                        <p className="text-sm text-muted-foreground">Compliance Rate</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="text-center p-4 border rounded-lg">
                        <p className="text-xl font-semibold">{(reportData.parking.totalSessions / 30).toFixed(0)}</p>
                        <p className="text-sm text-muted-foreground">Daily Sessions</p>
                      </div>
                      <div className="text-center p-4 border rounded-lg">
                        <p className="text-xl font-semibold">2.3h</p>
                        <p className="text-sm text-muted-foreground">Avg Duration</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="violations" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <AlertTriangle className="h-5 w-5" />
                    Violation Types
                  </CardTitle>
                  <CardDescription>Most common violation categories</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {reportData.violations.byType.map((violation, index) => (
                      <div key={violation.type} className="flex items-center justify-between p-4 border rounded-lg">
                        <div>
                          <p className="font-medium">{violation.type}</p>
                          <p className="text-sm text-muted-foreground">{violation.percentage}% of violations</p>
                        </div>
                        <p className="font-semibold">{violation.count}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Violation Status</CardTitle>
                  <CardDescription>Current violation resolution status</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 border rounded-lg">
                      <div>
                        <p className="font-medium">Paid Violations</p>
                        <p className="text-sm text-muted-foreground">Successfully resolved</p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold">{reportData.violations.paid}</p>
                        <Badge className="bg-green-100 text-green-800 border-green-200">
                          {((reportData.violations.paid / reportData.violations.total) * 100).toFixed(1)}%
                        </Badge>
                      </div>
                    </div>

                    <div className="flex items-center justify-between p-4 border rounded-lg">
                      <div>
                        <p className="font-medium">Pending Violations</p>
                        <p className="text-sm text-muted-foreground">Awaiting payment</p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold">{reportData.violations.pending}</p>
                        <Badge variant="secondary">
                          {((reportData.violations.pending / reportData.violations.total) * 100).toFixed(1)}%
                        </Badge>
                      </div>
                    </div>

                    <div className="flex items-center justify-between p-4 border rounded-lg">
                      <div>
                        <p className="font-medium">Disputed Violations</p>
                        <p className="text-sm text-muted-foreground">Under review</p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold">{reportData.violations.disputed}</p>
                        <Badge variant="destructive">
                          {((reportData.violations.disputed / reportData.violations.total) * 100).toFixed(1)}%
                        </Badge>
                      </div>
                    </div>

                    <div className="flex items-center justify-between p-4 border rounded-lg bg-muted/50">
                      <span className="font-medium">Total Revenue</span>
                      <span className="font-bold text-lg">${reportData.violations.revenue.toLocaleString()}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
