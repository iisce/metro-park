"use client"

import { useState, useEffect } from "react"
import { AppHeader } from "@/components/layout/app-header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { QRCodeDisplay } from "@/components/shared/qr-code-display"
import { CheckCircle, Download, Share, Mail, ArrowRight, Package } from "lucide-react"
import type { User } from "@/lib/types"
import { useRouter, useSearchParams } from "next/navigation"

export default function BulkSaleConfirmationPage() {
  const router = useRouter()
  const searchParams = useSearchParams()

  const [user] = useState<User>({
    id: "1",
    email: "agent@metropark.com",
    role: "agent",
    firstName: "Sarah",
    lastName: "Johnson",
    createdAt: new Date(),
    updatedAt: new Date(),
  })

  const [voucherCodes, setVoucherCodes] = useState<string[]>([])

  const saleId = searchParams.get("sale")
  const totalAmount = Number.parseFloat(searchParams.get("total") || "0")
  const commission = Number.parseFloat(searchParams.get("commission") || "0")

  useEffect(() => {
    // Generate mock voucher codes
    const codes = Array.from({ length: 15 }, (_, i) => `VP-${Date.now()}-${(i + 1).toString().padStart(3, "0")}`)
    setVoucherCodes(codes)
  }, [])

  const handleLogout = () => {
    router.push("/login")
  }

  const handleEmailVouchers = () => {
    alert("Vouchers have been emailed to the customer!")
  }

  const handleDownloadVouchers = () => {
    alert("Voucher batch downloaded successfully!")
  }

  const handleBackToDashboard = () => {
    router.push("/agent")
  }

  return (
    <div className="min-h-screen bg-background">
      <AppHeader user={user} title="Bulk Sale Confirmation" onLogout={handleLogout} />

      <main className="container mx-auto p-4 md:p-6 space-y-6">
        {/* Success Message */}
        <Card>
          <CardContent className="text-center py-8">
            <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-green-600 mb-2">Bulk Sale Completed!</h2>
            <p className="text-muted-foreground mb-6">Your bulk voucher sale has been processed successfully.</p>

            <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
                <div>
                  <p className="text-2xl font-bold text-green-800">{voucherCodes.length}</p>
                  <p className="text-sm text-green-700">Vouchers Created</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-green-800">${totalAmount.toFixed(2)}</p>
                  <p className="text-sm text-green-700">Total Sale Amount</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-green-800">${commission.toFixed(2)}</p>
                  <p className="text-sm text-green-700">Your Commission</p>
                </div>
              </div>
            </div>

            <Badge className="bg-green-100 text-green-800 border-green-200">
              <Package className="h-3 w-3 mr-1" />
              Sale ID: {saleId}
            </Badge>
          </CardContent>
        </Card>

        {/* Voucher Codes */}
        <Card>
          <CardHeader>
            <CardTitle>Generated Voucher Codes</CardTitle>
            <CardDescription>These vouchers are ready for distribution to your customer</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
              {voucherCodes.slice(0, 9).map((code, index) => (
                <div key={code} className="border rounded-lg p-3 text-center">
                  <div className="font-mono text-sm font-semibold mb-2">{code}</div>
                  <QRCodeDisplay value={code} size={80} />
                </div>
              ))}
              {voucherCodes.length > 9 && (
                <div className="border rounded-lg p-3 text-center flex items-center justify-center bg-muted">
                  <div className="text-center">
                    <p className="font-semibold">+{voucherCodes.length - 9} more</p>
                    <p className="text-sm text-muted-foreground">vouchers</p>
                  </div>
                </div>
              )}
            </div>

            <div className="flex flex-wrap gap-2 justify-center">
              <Button variant="outline" onClick={handleDownloadVouchers}>
                <Download className="h-4 w-4 mr-2" />
                Download All
              </Button>
              <Button variant="outline" onClick={handleEmailVouchers}>
                <Mail className="h-4 w-4 mr-2" />
                Email to Customer
              </Button>
              <Button variant="outline">
                <Share className="h-4 w-4 mr-2" />
                Share Batch
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Sale Details */}
        <Card>
          <CardHeader>
            <CardTitle>Sale Details</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-2">Transaction Information</h4>
                <div className="space-y-1 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Sale ID:</span>
                    <span className="font-mono">{saleId}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Date:</span>
                    <span>{new Date().toLocaleDateString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Time:</span>
                    <span>{new Date().toLocaleTimeString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Agent:</span>
                    <span>
                      {user.firstName} {user.lastName}
                    </span>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-medium mb-2">Financial Summary</h4>
                <div className="space-y-1 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Vouchers Sold:</span>
                    <span>{voucherCodes.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Total Amount:</span>
                    <span>${totalAmount.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Commission Rate:</span>
                    <span>15%</span>
                  </div>
                  <div className="flex justify-between font-semibold text-green-600">
                    <span>Your Commission:</span>
                    <span>${commission.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex gap-4">
          <Button variant="outline" onClick={() => router.push("/agent/bulk-sell")} className="flex-1">
            Create Another Bulk Sale
          </Button>
          <Button onClick={handleBackToDashboard} className="flex-1">
            <span>Back to Dashboard</span>
            <ArrowRight className="h-4 w-4 ml-2" />
          </Button>
        </div>
      </main>
    </div>
  )
}
