"use client"

import { useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { AppHeader } from "@/components/layout/app-header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { ArrowLeft, AlertTriangle, Search, Eye, CheckCircle, Plus } from "lucide-react"
import type { User, Violation } from "@/lib/types"

export default function ViolationsPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [user] = useState<User>({
    id: "1",
    email: "officer@metropark.com",
    role: "officer",
    firstName: "Mike",
    lastName: "Rodriguez",
    createdAt: new Date(),
    updatedAt: new Date(),
  })

  const [searchTerm, setSearchTerm] = useState("")
  const [violations] = useState<Violation[]>([
    {
      id: "1",
      officerId: "1",
      plateNumber: "ABC-123",
      zoneId: "zone-a",
      violationType: "expired",
      amount: 25.0,
      status: "pending",
      evidenceUrl: "/evidence/violation-1.jpg",
      createdAt: new Date(Date.now() - 30 * 60 * 1000),
    },
    {
      id: "2",
      officerId: "1",
      plateNumber: "XYZ-789",
      zoneId: "zone-b",
      violationType: "no_payment",
      amount: 35.0,
      status: "pending",
      evidenceUrl: "/evidence/violation-2.jpg",
      createdAt: new Date(Date.now() - 45 * 60 * 1000),
    },
    {
      id: "3",
      officerId: "1",
      plateNumber: "DEF-456",
      zoneId: "zone-a",
      violationType: "invalid_zone",
      amount: 30.0,
      status: "paid",
      evidenceUrl: "/evidence/violation-3.jpg",
      createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
    },
    {
      id: "4",
      officerId: "1",
      plateNumber: "GHI-789",
      zoneId: "zone-c",
      violationType: "expired",
      amount: 25.0,
      status: "disputed",
      evidenceUrl: "/evidence/violation-4.jpg",
      createdAt: new Date(Date.now() - 4 * 60 * 60 * 1000),
    },
  ])

  const handleLogout = () => {
    router.push("/login")
  }

  const filteredViolations = violations.filter(
    (violation) =>
      violation.plateNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      violation.zoneId.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const getViolationTypeLabel = (type: string) => {
    switch (type) {
      case "expired":
        return "Expired Parking"
      case "no_payment":
        return "No Payment"
      case "invalid_zone":
        return "Invalid Zone"
      default:
        return type
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "secondary"
      case "paid":
        return "default"
      case "disputed":
        return "destructive"
      default:
        return "secondary"
    }
  }

  const totalAmount = violations.reduce((sum, violation) => sum + violation.amount, 0)
  const pendingCount = violations.filter((v) => v.status === "pending").length
  const paidCount = violations.filter((v) => v.status === "paid").length

  // Check for success message
  const showSuccess = searchParams.get("success") === "violation_issued"

  return (
    <div className="min-h-screen bg-background">
      <AppHeader user={user} title="My Violations" onLogout={handleLogout} />

      <main className="container mx-auto p-4 md:p-6 max-w-4xl">
        <div className="mb-6">
          <Button variant="ghost" onClick={() => router.back()} className="mb-4">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
        </div>

        {showSuccess && (
          <Alert className="mb-6 border-green-500 bg-green-50">
            <CheckCircle className="h-4 w-4 text-green-600" />
            <AlertDescription className="text-green-800">
              Violation has been successfully issued and recorded.
            </AlertDescription>
          </Alert>
        )}

        {/* Summary Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-2xl font-bold">{violations.length}</p>
                <p className="text-sm text-muted-foreground">Total Violations</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-2xl font-bold">{pendingCount}</p>
                <p className="text-sm text-muted-foreground">Pending</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-2xl font-bold">{paidCount}</p>
                <p className="text-sm text-muted-foreground">Paid</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-2xl font-bold">${totalAmount.toFixed(2)}</p>
                <p className="text-sm text-muted-foreground">Total Amount</p>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5" />
                  Violation History
                </CardTitle>
                <CardDescription>All violations you have issued</CardDescription>
              </div>
              <Button onClick={() => router.push("/officer/violation")}>
                <Plus className="h-4 w-4 mr-2" />
                Issue Violation
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            {/* Search */}
            <div className="relative mb-6">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by plate number or zone..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>

            {/* Violations List */}
            <div className="space-y-4">
              {filteredViolations.map((violation) => (
                <Card key={violation.id} className="border">
                  <CardContent className="pt-6">
                    <div className="flex items-center justify-between">
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <Badge variant={getStatusColor(violation.status)}>{violation.status.toUpperCase()}</Badge>
                          <span className="font-medium">{getViolationTypeLabel(violation.violationType)}</span>
                        </div>

                        <div className="text-sm text-muted-foreground">
                          <p>Plate: {violation.plateNumber}</p>
                          <p>Zone: {violation.zoneId.toUpperCase()}</p>
                          <p>Time: {violation.createdAt.toLocaleString()}</p>
                        </div>
                      </div>

                      <div className="text-right flex items-center gap-4">
                        <div>
                          <p className="font-semibold text-lg">${violation.amount.toFixed(2)}</p>
                          <p className="text-sm text-muted-foreground">Fine Amount</p>
                        </div>

                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => router.push(`/officer/violations/${violation.id}`)}
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}

              {filteredViolations.length === 0 && (
                <div className="text-center py-12">
                  <AlertTriangle className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">No violations found</h3>
                  <p className="text-muted-foreground mb-4">
                    {searchTerm ? "Try adjusting your search terms" : "You haven't issued any violations yet"}
                  </p>
                  {!searchTerm && (
                    <Button onClick={() => router.push("/officer/violation")}>
                      <Plus className="h-4 w-4 mr-2" />
                      Issue Your First Violation
                    </Button>
                  )}
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
