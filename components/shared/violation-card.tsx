"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { AlertTriangle, MapPin, Car, DollarSign, Calendar, Camera, Clock } from "lucide-react"

interface Violation {
  id: string
  licensePlate: string
  type: string
  zone: string
  location: string
  issuedAt: string
  amount: number
  status: "pending" | "paid" | "disputed" | "cancelled"
  officerName?: string
  evidencePhotos?: string[]
  dueDate?: string
}

interface ViolationCardProps {
  violation: Violation
  showActions?: boolean
  onPay?: (violationId: string) => void
  onDispute?: (violationId: string) => void
  onViewEvidence?: (violationId: string) => void
  userRole?: "motorist" | "officer" | "admin"
}

export function ViolationCard({
  violation,
  showActions = false,
  onPay,
  onDispute,
  onViewEvidence,
  userRole = "motorist",
}: ViolationCardProps) {
  const getStatusBadge = (status: Violation["status"]) => {
    switch (status) {
      case "pending":
        return <Badge className="bg-yellow-100 text-yellow-800 border-yellow-200">Pending</Badge>
      case "paid":
        return <Badge className="bg-green-100 text-green-800 border-green-200">Paid</Badge>
      case "disputed":
        return <Badge className="bg-blue-100 text-blue-800 border-blue-200">Disputed</Badge>
      case "cancelled":
        return <Badge className="bg-gray-100 text-gray-800 border-gray-200">Cancelled</Badge>
      default:
        return <Badge variant="secondary">Unknown</Badge>
    }
  }

  const formatDateTime = (dateString: string) => {
    return new Date(dateString).toLocaleString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  const isOverdue = violation.dueDate && new Date(violation.dueDate) < new Date()

  return (
    <Card className={isOverdue && violation.status === "pending" ? "border-red-200" : ""}>
      <CardHeader>
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-red-600" />
              {violation.type}
            </CardTitle>
            <CardDescription>Violation #{violation.id}</CardDescription>
          </div>
          <div className="flex flex-col items-end gap-2">
            {getStatusBadge(violation.status)}
            {isOverdue && violation.status === "pending" && (
              <Badge variant="destructive" className="text-xs">
                Overdue
              </Badge>
            )}
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="flex items-center gap-2">
            <Car className="h-4 w-4 text-muted-foreground" />
            <div>
              <p className="text-sm font-medium">{violation.licensePlate}</p>
              <p className="text-xs text-muted-foreground">License Plate</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <DollarSign className="h-4 w-4 text-muted-foreground" />
            <div>
              <p className="text-sm font-medium text-red-600">${violation.amount.toFixed(2)}</p>
              <p className="text-xs text-muted-foreground">Fine Amount</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-muted-foreground" />
            <div>
              <p className="text-sm font-medium">{violation.zone}</p>
              <p className="text-xs text-muted-foreground">{violation.location}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-muted-foreground" />
            <div>
              <p className="text-sm font-medium">{formatDateTime(violation.issuedAt)}</p>
              <p className="text-xs text-muted-foreground">Issued</p>
            </div>
          </div>
        </div>

        {violation.dueDate && (
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-muted-foreground" />
            <div>
              <p className={`text-sm font-medium ${isOverdue ? "text-red-600" : ""}`}>
                {formatDateTime(violation.dueDate)}
              </p>
              <p className="text-xs text-muted-foreground">Due Date</p>
            </div>
          </div>
        )}

        {violation.officerName && userRole !== "motorist" && (
          <div className="text-sm text-muted-foreground">Issued by: {violation.officerName}</div>
        )}

        {violation.evidencePhotos && violation.evidencePhotos.length > 0 && (
          <div className="flex items-center gap-2">
            <Camera className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm text-muted-foreground">{violation.evidencePhotos.length} evidence photo(s)</span>
          </div>
        )}

        {showActions && (
          <div className="flex gap-2 pt-2">
            {violation.status === "pending" && userRole === "motorist" && onPay && (
              <Button size="sm" onClick={() => onPay(violation.id)}>
                Pay Fine
              </Button>
            )}
            {violation.status === "pending" && userRole === "motorist" && onDispute && (
              <Button size="sm" variant="outline" onClick={() => onDispute(violation.id)}>
                Dispute
              </Button>
            )}
            {violation.evidencePhotos && violation.evidencePhotos.length > 0 && onViewEvidence && (
              <Button size="sm" variant="outline" onClick={() => onViewEvidence(violation.id)}>
                View Evidence
              </Button>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
