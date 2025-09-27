export interface User {
  id: string
  email: string
  role: "motorist" | "agent" | "officer" | "admin"
  firstName: string
  lastName: string
  phone?: string
  createdAt: Date
  updatedAt: Date
}

export interface Vehicle {
  id: string
  userId: string
  plateNumber: string
  make: string
  model: string
  color: string
  isActive: boolean
  createdAt: Date
}

export interface ParkingSession {
  id: string
  userId: string
  vehicleId: string
  zoneId: string
  startTime: Date
  endTime: Date
  amount: number
  paymentMethod: "pssp" | "cash"
  status: "active" | "expired" | "cancelled"
  qrCode: string
  receiptUrl?: string
  createdAt: Date
}

export interface Zone {
  id: string
  name: string
  hourlyRate: number
  maxDuration: number
  isActive: boolean
  coordinates?: {
    lat: number
    lng: number
  }
}

export interface Agent {
  id: string
  userId: string
  commissionRate: number
  totalSales: number
  isActive: boolean
  createdAt: Date
}

export interface Voucher {
  id: string
  agentId: string
  code: string
  duration: number
  amount: number
  isRedeemed: boolean
  redeemedAt?: Date
  createdAt: Date
}

export interface Violation {
  id: string
  officerId: string
  plateNumber: string
  zoneId: string
  violationType: "expired" | "no_payment" | "invalid_zone"
  amount: number
  status: "pending" | "paid" | "disputed"
  evidenceUrl?: string
  createdAt: Date
}

export interface PaymentRecord {
  id: string
  sessionId?: string
  voucherId?: string
  violationId?: string
  amount: number
  method: "pssp" | "cash"
  status: "pending" | "completed" | "failed"
  transactionId?: string
  createdAt: Date
}
