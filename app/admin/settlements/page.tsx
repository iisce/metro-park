"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { AppHeader } from "@/components/layout/app-header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { DollarSign, Download, Calendar, Clock, CheckCircle, AlertCircle, Users, TrendingUp } from "lucide-react"
import type { User } from "@/lib/types"

interface Settlement {
  id: string
  agentId: string
  agentName: string
  period: string
  totalSales: number
  commission: number
  commissionRate: number
  status: "pending" | "processing" | "completed" | "failed"
  createdAt: string
  paidAt?: string
}

export default function SettlementsPage() {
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
  const [selectedStatus, setSelectedStatus] = useState("all")

  const [settlements] = useState<Settlement[]>([
    {
      id: "STL-001",
      agentId: "AGT-001",
      agentName: "Sarah Johnson",
      period: "May 2024",
      totalSales: 2450.0,
      commission: 245.0,
      commissionRate: 10,
      status: "completed",
      createdAt: "2024-05-31T10:00:00Z",
      paidAt: "2024-06-01T14:30:00Z",
    },
    {
      id: "STL-002",
      agentId: "AGT-002",
      agentName: "Michael Chen",
      period: "May 2024",
      totalSales: 1875.5,
      commission: 187.55,
      commissionRate: 10,
      status: "processing",
      createdAt: "2024-05-31T10:00:00Z",
    },
    {
      id: "STL-003",
      agentId: "AGT-003",
      agentName: "Emily Rodriguez",
      period: "May 2024",
      totalSales: 3125.75,
      commission: 312.58,
      commissionRate: 10,
      status: "pending",
      createdAt: "2024-05-31T10:00:00Z",
    },
    {
      id: "STL-004",
      agentId: "AGT-004",
      agentName: "David Kim",
      period: "May 2024",
      totalSales: 1650.25,
      commission: 165.03,
      commissionRate: 10,
      status: "completed",
      createdAt: "2024-05-31T10:00:00Z",
      paidAt: "2024-06-01T16:45:00Z",
    },
    {
      id: "STL-005",
      agentId: "AGT-005",
      agentName: "Lisa Thompson",
      period: "May 2024",
      totalSales: 2890.0,
      commission: 289.0,
      commissionRate: 10,
      status: "failed",
      createdAt: "2024-05-31T10:00:00Z",
    },
  ])

  const [summaryData] = useState({
    totalCommissions: 1199.16,
    pendingPayments: 601.58,
    completedPayments: 410.03,
    failedPayments: 289.0,
    activeAgents: 15,
    averageCommission: 79.94,
  })

  const handleLogout = () => {
    router.push("/login")
  }

  const handleProcessSettlement = (settlementId: string) => {
    alert(`Processing settlement ${settlementId}...`)
  }

  const handleDownloadReport = () => {
    alert("Downloading settlements report...")
  }

  const getStatusBadge = (status: Settlement["status"]) => {
    switch (status) {
      case "completed":
        return <Badge className="bg-green-100 text-green-800 border-green-200">Completed</Badge>
      case "processing":
        return <Badge className="bg-blue-100 text-blue-800 border-blue-200">Processing</Badge>
      case "pending":
        return <Badge className="bg-yellow-100 text-yellow-800 border-yellow-200">Pending</Badge>
      case "failed":
        return <Badge className="bg-red-100 text-red-800 border-red-200">Failed</Badge>
      default:
        return <Badge variant="secondary">Unknown</Badge>
    }
  }

  const getStatusIcon = (status: Settlement["status"]) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case "processing":
        return <Clock className="h-4 w-4 text-blue-600" />
      case "pending":
        return <AlertCircle className="h-4 w-4 text-yellow-600" />
      case "failed":
        return <AlertCircle className="h-4 w-4 text-red-600" />
      default:
        return <AlertCircle className="h-4 w-4 text-gray-600" />
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  const filteredSettlements = settlements.filter(
    (settlement) => selectedStatus === "all" || settlement.status === selectedStatus,
  )

  return (
    <div className="min-h-screen bg-background">
      <AppHeader user={user} title="Agent Settlements" onLogout={handleLogout} />

      <main className="container mx-auto p-4 md:p-6 space-y-6">
        {/* Settlement Controls */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <DollarSign className="h-5 w-5" />
                  Agent Commission Settlements
                </CardTitle>
                <CardDescription>Manage agent commission payments and settlement processing</CardDescription>
              </div>
              <div className="flex gap-2">
                <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
                  <SelectTrigger className="w-40">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="this-week">This Week</SelectItem>
                    <SelectItem value="this-month">This Month</SelectItem>
                    <SelectItem value="last-month">Last Month</SelectItem>
                    <SelectItem value="this-quarter">This Quarter</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                  <SelectTrigger className="w-32">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="processing">Processing</SelectItem>
                    <SelectItem value="completed">Completed</SelectItem>
                    <SelectItem value="failed">Failed</SelectItem>
                  </SelectContent>
                </Select>
                <Button variant="outline" onClick={handleDownloadReport}>
                  <Download className="h-4 w-4 mr-2" />
                  Export
                </Button>
              </div>
            </div>
          </CardHeader>
        </Card>

        {/* Settlement Summary */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-2xl font-bold">${summaryData.totalCommissions.toFixed(2)}</p>
                  <p className="text-sm text-muted-foreground">Total Commissions</p>
                </div>
                <DollarSign className="h-8 w-8 text-muted-foreground" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-2xl font-bold">${summaryData.pendingPayments.toFixed(2)}</p>
                  <p className="text-sm text-muted-foreground">Pending Payments</p>
                </div>
                <Clock className="h-8 w-8 text-yellow-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-2xl font-bold">{summaryData.activeAgents}</p>
                  <p className="text-sm text-muted-foreground">Active Agents</p>
                </div>
                <Users className="h-8 w-8 text-muted-foreground" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Settlement Details */}
        <Tabs defaultValue="settlements" className="space-y-4">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="settlements">Settlement List</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
            <TabsTrigger value="history">Payment History</TabsTrigger>
          </TabsList>

          <TabsContent value="settlements" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  Current Settlements
                </CardTitle>
                <CardDescription>
                  Showing {filteredSettlements.length} settlements for {selectedPeriod}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {filteredSettlements.map((settlement) => (
                    <Card key={settlement.id}>
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex items-center gap-3">
                            {getStatusIcon(settlement.status)}
                            <div>
                              <h4 className="font-semibold">{settlement.agentName}</h4>
                              <p className="text-sm text-muted-foreground">
                                {settlement.id} • {settlement.period}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            {getStatusBadge(settlement.status)}
                            {settlement.status === "pending" && (
                              <Button size="sm" onClick={() => handleProcessSettlement(settlement.id)}>
                                Process
                              </Button>
                            )}
                            {settlement.status === "failed" && (
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => handleProcessSettlement(settlement.id)}
                              >
                                Retry
                              </Button>
                            )}
                          </div>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                          <div className="text-center p-3 border rounded">
                            <p className="text-lg font-bold">${settlement.totalSales.toFixed(2)}</p>
                            <p className="text-xs text-muted-foreground">Total Sales</p>
                          </div>
                          <div className="text-center p-3 border rounded">
                            <p className="text-lg font-bold">{settlement.commissionRate}%</p>
                            <p className="text-xs text-muted-foreground">Commission Rate</p>
                          </div>
                          <div className="text-center p-3 border rounded">
                            <p className="text-lg font-bold text-green-600">${settlement.commission.toFixed(2)}</p>
                            <p className="text-xs text-muted-foreground">Commission</p>
                          </div>
                          <div className="text-center p-3 border rounded">
                            <p className="text-lg font-bold">{formatDate(settlement.createdAt)}</p>
                            <p className="text-xs text-muted-foreground">Created</p>
                          </div>
                        </div>

                        {settlement.paidAt && (
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <CheckCircle className="h-4 w-4 text-green-600" />
                            <span>Paid on {formatDate(settlement.paidAt)}</span>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="h-5 w-5" />
                    Commission Analytics
                  </CardTitle>
                  <CardDescription>Commission payment insights and trends</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 border rounded-lg">
                      <span className="text-sm">Average Commission</span>
                      <span className="font-semibold">${summaryData.averageCommission.toFixed(2)}</span>
                    </div>
                    <div className="flex items-center justify-between p-4 border rounded-lg">
                      <span className="text-sm">Highest Commission</span>
                      <span className="font-semibold">$312.58</span>
                    </div>
                    <div className="flex items-center justify-between p-4 border rounded-lg">
                      <span className="text-sm">Payment Success Rate</span>
                      <span className="font-semibold">75.9%</span>
                    </div>
                    <div className="flex items-center justify-between p-4 border rounded-lg">
                      <span className="text-sm">Average Processing Time</span>
                      <span className="font-semibold">1.2 days</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Settlement Status Distribution</CardTitle>
                  <CardDescription>Current settlement status breakdown</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-green-600" />
                        <span>Completed</span>
                      </div>
                      <div className="text-right">
                        <span className="font-semibold">2</span>
                        <p className="text-sm text-muted-foreground">40%</p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4 text-blue-600" />
                        <span>Processing</span>
                      </div>
                      <div className="text-right">
                        <span className="font-semibold">1</span>
                        <p className="text-sm text-muted-foreground">20%</p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center gap-2">
                        <AlertCircle className="h-4 w-4 text-yellow-600" />
                        <span>Pending</span>
                      </div>
                      <div className="text-right">
                        <span className="font-semibold">1</span>
                        <p className="text-sm text-muted-foreground">20%</p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center gap-2">
                        <AlertCircle className="h-4 w-4 text-red-600" />
                        <span>Failed</span>
                      </div>
                      <div className="text-right">
                        <span className="font-semibold">1</span>
                        <p className="text-sm text-muted-foreground">20%</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="history" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  Payment History
                </CardTitle>
                <CardDescription>Historical commission payment records</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {settlements
                    .filter((s) => s.status === "completed")
                    .map((settlement) => (
                      <div key={settlement.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex items-center gap-3">
                          <CheckCircle className="h-5 w-5 text-green-600" />
                          <div>
                            <p className="font-medium">{settlement.agentName}</p>
                            <p className="text-sm text-muted-foreground">
                              {settlement.id} • {settlement.period}
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold">${settlement.commission.toFixed(2)}</p>
                          <p className="text-sm text-muted-foreground">
                            {settlement.paidAt && formatDate(settlement.paidAt)}
                          </p>
                        </div>
                      </div>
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
