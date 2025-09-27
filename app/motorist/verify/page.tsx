"use client"

import { useState, useEffect } from "react"
import { AppHeader } from "@/components/layout/app-header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { QRCodeDisplay } from "@/components/shared/qr-code-display"
import { CheckCircle, Clock, AlertCircle, Download, Share, ArrowRight } from "lucide-react"
import type { User } from "@/lib/types"
import { useRouter, useSearchParams } from "next/navigation"

export default function VerifyPage() {
  const router = useRouter()
  const searchParams = useSearchParams()

  const [user] = useState<User>({
    id: "1",
    email: "john.doe@example.com",
    role: "motorist",
    firstName: "John",
    lastName: "Doe",
    createdAt: new Date(),
    updatedAt: new Date(),
  })

  const [paymentStatus, setPaymentStatus] = useState<"processing" | "success" | "failed">("processing")
  const [receiptId, setReceiptId] = useState("")

  const sessionId = searchParams.get("session")
  const paymentMethod = searchParams.get("method")

  useEffect(() => {
    // Simulate payment verification
    const timer = setTimeout(() => {
      // Simulate successful payment (90% success rate)
      const isSuccess = Math.random() > 0.1
      setPaymentStatus(isSuccess ? "success" : "failed")

      if (isSuccess) {
        const newReceiptId = `RCP-${Date.now()}-${Math.random().toString(36).substr(2, 6).toUpperCase()}`
        setReceiptId(newReceiptId)
      }
    }, 3000)

    return () => clearTimeout(timer)
  }, [])

  const handleLogout = () => {
    router.push("/login")
  }

  const handleViewReceipt = () => {
    if (receiptId) {
      router.push(`/motorist/receipt/${receiptId}`)
    }
  }

  const handleBackToDashboard = () => {
    router.push("/motorist")
  }

  const getStatusIcon = () => {
    switch (paymentStatus) {
      case "processing":
        return <Clock className="h-16 w-16 text-blue-500 animate-pulse" />
      case "success":
        return <CheckCircle className="h-16 w-16 text-green-500" />
      case "failed":
        return <AlertCircle className="h-16 w-16 text-red-500" />
    }
  }

  const getStatusMessage = () => {
    switch (paymentStatus) {
      case "processing":
        return {
          title: "Processing Payment",
          description: "Please wait while we verify your payment...",
          color: "text-blue-600",
        }
      case "success":
        return {
          title: "Payment Successful!",
          description: "Your parking session has been activated.",
          color: "text-green-600",
        }
      case "failed":
        return {
          title: "Payment Failed",
          description: "There was an issue processing your payment. Please try again.",
          color: "text-red-600",
        }
    }
  }

  const statusInfo = getStatusMessage()

  return (
    <div className="min-h-screen bg-background">
      <AppHeader user={user} title="Payment Verification" onLogout={handleLogout} />

      <main className="container mx-auto p-4 md:p-6 space-y-6">
        {/* Payment Status */}
        <Card>
          <CardContent className="text-center py-8">
            <div className="mb-6">{getStatusIcon()}</div>

            <h2 className={`text-2xl font-bold mb-2 ${statusInfo.color}`}>{statusInfo.title}</h2>
            <p className="text-muted-foreground mb-6">{statusInfo.description}</p>

            {paymentStatus === "processing" && (
              <div className="space-y-2">
                <div className="w-full bg-muted rounded-full h-2">
                  <div className="bg-primary h-2 rounded-full animate-pulse" style={{ width: "60%" }}></div>
                </div>
                <p className="text-sm text-muted-foreground">Verifying with payment gateway...</p>
              </div>
            )}

            {paymentStatus === "success" && (
              <div className="space-y-4">
                <Badge className="bg-green-100 text-green-800 border-green-200">
                  <CheckCircle className="h-3 w-3 mr-1" />
                  Payment Confirmed
                </Badge>

                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <h4 className="font-semibold text-green-800 mb-2">Parking Session Active</h4>
                  <div className="text-sm text-green-700 space-y-1">
                    <p>Session ID: {sessionId}</p>
                    <p>Receipt ID: {receiptId}</p>
                    <p>Payment Method: {paymentMethod === "pssp" ? "PSSP Gateway" : "Cash Voucher"}</p>
                  </div>
                </div>
              </div>
            )}

            {paymentStatus === "failed" && (
              <div className="space-y-4">
                <Badge variant="destructive">
                  <AlertCircle className="h-3 w-3 mr-1" />
                  Payment Failed
                </Badge>

                <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                  <h4 className="font-semibold text-red-800 mb-2">Payment Error</h4>
                  <p className="text-sm text-red-700">
                    Your payment could not be processed. Please check your payment method and try again.
                  </p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* QR Code Receipt (Success Only) */}
        {paymentStatus === "success" && receiptId && (
          <Card>
            <CardHeader>
              <CardTitle className="text-center">Your Parking Receipt</CardTitle>
              <CardDescription className="text-center">
                Show this QR code to enforcement officers for verification
              </CardDescription>
            </CardHeader>
            <CardContent className="text-center space-y-6">
              <div className="flex justify-center">
                <QRCodeDisplay value={receiptId} size={200} />
              </div>

              <div className="text-center">
                <p className="font-mono text-lg font-semibold">{receiptId}</p>
                <p className="text-sm text-muted-foreground">Receipt ID</p>
              </div>

              <div className="flex gap-2 justify-center">
                <Button variant="outline" size="sm">
                  <Download className="h-4 w-4 mr-2" />
                  Download
                </Button>
                <Button variant="outline" size="sm">
                  <Share className="h-4 w-4 mr-2" />
                  Share
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Action Buttons */}
        <div className="flex gap-4">
          {paymentStatus === "success" && (
            <>
              <Button variant="outline" onClick={handleBackToDashboard} className="flex-1 bg-transparent">
                Back to Dashboard
              </Button>
              <Button onClick={handleViewReceipt} className="flex-1">
                <span>View Full Receipt</span>
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </>
          )}

          {paymentStatus === "failed" && (
            <>
              <Button variant="outline" onClick={() => router.back()} className="flex-1">
                Try Again
              </Button>
              <Button onClick={handleBackToDashboard} className="flex-1">
                Back to Dashboard
              </Button>
            </>
          )}

          {paymentStatus === "processing" && (
            <Button variant="outline" onClick={handleBackToDashboard} className="w-full bg-transparent" disabled>
              Please wait...
            </Button>
          )}
        </div>
      </main>
    </div>
  )
}
