"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Clock, MapPin, Car, DollarSign, Calendar } from "lucide-react"

interface ParkingSession {
  id: string
  licensePlate: string
  zone: string
  location: string
  startTime: string
  endTime: string
  duration: string
  amount: number
  status: "active" | "expired" | "completed" | "cancelled"
  paymentMethod?: string
}

interface ParkingSessionCardProps {
  session: ParkingSession
  showActions?: boolean
  onExtend?: (sessionId: string) => void
  onCancel?: (sessionId: string) => void
  onViewReceipt?: (sessionId: string) => void
}

export function ParkingSessionCard({
  session,
  showActions = false,
  onExtend,
  onCancel,
  onViewReceipt,
}: ParkingSessionCardProps) {
  const getStatusBadge = (status: ParkingSession["status"]) => {
    switch (status) {
      case "active":
        return <Badge className="bg-green-100 text-green-800 border-green-200">Active</Badge>
      case "expired":
        return <Badge className="bg-red-100 text-red-800 border-red-200">Expired</Badge>
      case "completed":
        return <Badge className="bg-blue-100 text-blue-800 border-blue-200">Completed</Badge>
      case "cancelled":
        return <Badge className="bg-gray-100 text-gray-800 border-gray-200">Cancelled</Badge>
      default:
        return <Badge variant="secondary">Unknown</Badge>
    }
  }

  const formatTime = (timeString: string) => {
    return new Date(timeString).toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  const formatDate = (timeString: string) => {
    return new Date(timeString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    })
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Car className="h-5 w-5" />
              {session.licensePlate}
            </CardTitle>
            <CardDescription>Session #{session.id}</CardDescription>
          </div>
          {getStatusBadge(session.status)}
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-muted-foreground" />
            <div>
              <p className="text-sm font-medium">{session.zone}</p>
              <p className="text-xs text-muted-foreground">{session.location}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <DollarSign className="h-4 w-4 text-muted-foreground" />
            <div>
              <p className="text-sm font-medium">${session.amount.toFixed(2)}</p>
              <p className="text-xs text-muted-foreground">{session.paymentMethod || "PSSP"}</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-muted-foreground" />
            <div>
              <p className="text-sm font-medium">{formatDate(session.startTime)}</p>
              <p className="text-xs text-muted-foreground">Start Date</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-muted-foreground" />
            <div>
              <p className="text-sm font-medium">{session.duration}</p>
              <p className="text-xs text-muted-foreground">Duration</p>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">
            {formatTime(session.startTime)} - {formatTime(session.endTime)}
          </span>
        </div>

        {showActions && (
          <div className="flex gap-2 pt-2">
            {session.status === "active" && onExtend && (
              <Button size="sm" onClick={() => onExtend(session.id)}>
                Extend
              </Button>
            )}
            {session.status === "active" && onCancel && (
              <Button size="sm" variant="outline" onClick={() => onCancel(session.id)}>
                Cancel
              </Button>
            )}
            {(session.status === "completed" || session.status === "expired") && onViewReceipt && (
              <Button size="sm" variant="outline" onClick={() => onViewReceipt(session.id)}>
                View Receipt
              </Button>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
