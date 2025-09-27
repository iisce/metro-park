"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { AppHeader } from "@/components/layout/app-header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ArrowLeft, DollarSign, Search, Eye, Download, CreditCard, Banknote } from "lucide-react"
import type { User, PaymentRecord } from "@/lib/types"

export default function PaymentsPage() {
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

  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [methodFilter, setMethodFilter] = useState("all")

  const [payments] = useState<PaymentRecord[]>([
    {
      id: "1",
      sessionId: "session-1",
      amount: 15.0,
      method: "pssp",
      status: "completed",
      transactionId: "TXN-001-ABC",
      createdAt: new Date(Date.now() - 30 * 60 * 1000),
    },
    {
      id: "2",
      voucherId: "voucher-1",
      amount: 20.0,
      method: "cash",
      status: "completed",
      createdAt: new Date(Date.now() - 45 * 60 * 1000),
    },
    {
      id: "3",
      violationId: "violation-1",
      amount: 25.0,
      method: "pssp",
      status: "pending",
      transactionId: "TXN-002-DEF",
      createdAt: new Date(Date.now() - 60 * 60 * 1000),
    },
    {
      id: "4",
      sessionId: "session-2",
      amount: 10.0,
      method: "pssp",
      status: "failed",
      transactionId: "TXN-003-GHI",
      createdAt: new Date(Date.now() - 90 * 60 * 1000),
    },
    {
      id: "5",
      voucherId: "voucher-2",
      amount: 35.0,
      method: "cash",
      status: "completed",
      createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
    },
  ])

  const handleLogout = () => {
    router.push("/login")
  }

  const filteredPayments = payments.filter((payment) => {
    const matchesSearch =
      payment.transactionId?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      payment.id.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesStatus = statusFilter === "all" || payment.status === statusFilter
    const matchesMethod = methodFilter === "all" || payment.method === methodFilter

    return matchesSearch && matchesStatus && matchesMethod
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "default"
      case "pending":
        return "secondary"
      case "failed":
        return "destructive"
      default:
        return "secondary"
    }
  }

  const getPaymentTypeLabel = (payment: PaymentRecord) => {
    if (payment.sessionId) return "Parking Session"
    if (payment.voucherId) return "Voucher Purchase"
    if (payment.violationId) return "Violation Payment"
    return "Unknown"
  }

  const paymentStats = {
    total: payments.reduce((sum, p) => sum + p.amount, 0),
    completed: payments.filter((p) => p.status === "completed").reduce((sum, p) => sum + p.amount, 0),
    pending: payments.filter((p) => p.status === "pending").reduce((sum, p) => sum + p.amount, 0),
    failed: payments.filter((p) => p.status === "failed").reduce((sum, p) => sum + p.amount, 0),
    pssp: payments.filter((p) => p.method === "pssp").reduce((sum, p) => sum + p.amount, 0),
    cash: payments.filter((p) => p.method === "cash").reduce((sum, p) => sum + p.amount, 0),
  }

  return (
    <div className="min-h-screen bg-background">
      <AppHeader user={user} title="Payment Management" onLogout={handleLogout} />

      <main className="container mx-auto p-4 md:p-6 max-w-6xl">
        <div className="mb-6">
          <Button variant="ghost" onClick={() => router.back()} className="mb-4">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
        </div>

        {/* Payment Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-2xl font-bold">${paymentStats.total.toFixed(2)}</p>
                <p className="text-sm text-muted-foreground">Total Revenue</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-2xl font-bold">${paymentStats.completed.toFixed(2)}</p>
                <p className="text-sm text-muted-foreground">Completed</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-2xl font-bold">${paymentStats.pending.toFixed(2)}</p>
                <p className="text-sm text-muted-foreground">Pending</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-2xl font-bold">${paymentStats.failed.toFixed(2)}</p>
                <p className="text-sm text-muted-foreground">Failed</p>
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="transactions" className="space-y-4">
          <TabsList>
            <TabsTrigger value="transactions">All Transactions</TabsTrigger>
            <TabsTrigger value="methods">Payment Methods</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          <TabsContent value="transactions">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <DollarSign className="h-5 w-5" />
                      Payment Transactions
                    </CardTitle>
                    <CardDescription>All payment transactions in the system</CardDescription>
                  </div>
                  <Button variant="outline">
                    <Download className="h-4 w-4 mr-2" />
                    Export
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                {/* Filters */}
                <div className="flex flex-col md:flex-row gap-4 mb-6">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search by transaction ID..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>

                  <Select value={statusFilter} onValueChange={setStatusFilter}>
                    <SelectTrigger className="w-full md:w-48">
                      <SelectValue placeholder="Filter by status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Status</SelectItem>
                      <SelectItem value="completed">Completed</SelectItem>
                      <SelectItem value="pending">Pending</SelectItem>
                      <SelectItem value="failed">Failed</SelectItem>
                    </SelectContent>
                  </Select>

                  <Select value={methodFilter} onValueChange={setMethodFilter}>
                    <SelectTrigger className="w-full md:w-48">
                      <SelectValue placeholder="Filter by method" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Methods</SelectItem>
                      <SelectItem value="pssp">PSSP</SelectItem>
                      <SelectItem value="cash">Cash</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Transactions List */}
                <div className="space-y-4">
                  {filteredPayments.map((payment) => (
                    <Card key={payment.id} className="border">
                      <CardContent className="pt-6">
                        <div className="flex items-center justify-between">
                          <div className="space-y-2">
                            <div className="flex items-center gap-2">
                              <Badge variant={getStatusColor(payment.status)}>{payment.status.toUpperCase()}</Badge>
                              <span className="font-medium">{getPaymentTypeLabel(payment)}</span>
                            </div>

                            <div className="text-sm text-muted-foreground">
                              <p>ID: {payment.id}</p>
                              {payment.transactionId && <p>Transaction: {payment.transactionId}</p>}
                              <p>Method: {payment.method.toUpperCase()}</p>
                              <p>Date: {payment.createdAt.toLocaleString()}</p>
                            </div>
                          </div>

                          <div className="text-right flex items-center gap-4">
                            <div>
                              <p className="font-semibold text-lg">${payment.amount.toFixed(2)}</p>
                              <div className="flex items-center gap-1 text-sm text-muted-foreground">
                                {payment.method === "pssp" ? (
                                  <CreditCard className="h-3 w-3" />
                                ) : (
                                  <Banknote className="h-3 w-3" />
                                )}
                                <span>{payment.method.toUpperCase()}</span>
                              </div>
                            </div>

                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => router.push(`/admin/payments/${payment.id}`)}
                            >
                              <Eye className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}

                  {filteredPayments.length === 0 && (
                    <div className="text-center py-12">
                      <DollarSign className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                      <h3 className="text-lg font-semibold mb-2">No payments found</h3>
                      <p className="text-muted-foreground">Try adjusting your search or filter criteria</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="methods">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>PSSP Payments</CardTitle>
                  <CardDescription>Electronic payment transactions</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="text-center p-6 border rounded-lg">
                      <p className="text-3xl font-bold text-primary">${paymentStats.pssp.toFixed(2)}</p>
                      <p className="text-muted-foreground">Total PSSP Revenue</p>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="text-center p-4 border rounded-lg">
                        <p className="text-xl font-semibold">{payments.filter((p) => p.method === "pssp").length}</p>
                        <p className="text-sm text-muted-foreground">Transactions</p>
                      </div>
                      <div className="text-center p-4 border rounded-lg">
                        <p className="text-xl font-semibold">
                          {((paymentStats.pssp / paymentStats.total) * 100).toFixed(1)}%
                        </p>
                        <p className="text-sm text-muted-foreground">of Total</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Cash Payments</CardTitle>
                  <CardDescription>Cash payment transactions</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="text-center p-6 border rounded-lg">
                      <p className="text-3xl font-bold text-primary">${paymentStats.cash.toFixed(2)}</p>
                      <p className="text-muted-foreground">Total Cash Revenue</p>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="text-center p-4 border rounded-lg">
                        <p className="text-xl font-semibold">{payments.filter((p) => p.method === "cash").length}</p>
                        <p className="text-sm text-muted-foreground">Transactions</p>
                      </div>
                      <div className="text-center p-4 border rounded-lg">
                        <p className="text-xl font-semibold">
                          {((paymentStats.cash / paymentStats.total) * 100).toFixed(1)}%
                        </p>
                        <p className="text-sm text-muted-foreground">of Total</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="analytics">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Payment Success Rate</CardTitle>
                  <CardDescription>Transaction completion statistics</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="text-center p-6 border rounded-lg">
                      <p className="text-3xl font-bold text-green-600">
                        {((payments.filter((p) => p.status === "completed").length / payments.length) * 100).toFixed(1)}
                        %
                      </p>
                      <p className="text-muted-foreground">Success Rate</p>
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span>Completed:</span>
                        <span className="font-medium">{payments.filter((p) => p.status === "completed").length}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Pending:</span>
                        <span className="font-medium">{payments.filter((p) => p.status === "pending").length}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Failed:</span>
                        <span className="font-medium">{payments.filter((p) => p.status === "failed").length}</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Average Transaction Value</CardTitle>
                  <CardDescription>Payment amount analysis</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="text-center p-6 border rounded-lg">
                      <p className="text-3xl font-bold text-primary">
                        ${(paymentStats.total / payments.length).toFixed(2)}
                      </p>
                      <p className="text-muted-foreground">Average Amount</p>
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span>Highest:</span>
                        <span className="font-medium">${Math.max(...payments.map((p) => p.amount)).toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Lowest:</span>
                        <span className="font-medium">${Math.min(...payments.map((p) => p.amount)).toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Total Transactions:</span>
                        <span className="font-medium">{payments.length}</span>
                      </div>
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
