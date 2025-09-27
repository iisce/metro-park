"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { AppHeader } from "@/components/layout/app-header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { LoadingSpinner } from "@/components/shared/loading-spinner"
import { ArrowLeft, Ticket, DollarSign, Clock } from "lucide-react"
import type { User } from "@/lib/types"

export default function CreateVoucherPage() {
  const router = useRouter()
  const [user] = useState<User>({
    id: "1",
    email: "agent@metropark.com",
    role: "agent",
    firstName: "Sarah",
    lastName: "Johnson",
    createdAt: new Date(),
    updatedAt: new Date(),
  })

  const [duration, setDuration] = useState("")
  const [quantity, setQuantity] = useState("1")
  const [paymentMethod, setPaymentMethod] = useState<"cash" | "pssp">("cash")
  const [isProcessing, setIsProcessing] = useState(false)
  const [error, setError] = useState("")

  // Pricing tiers
  const pricingTiers = [
    { duration: 1, price: 5.0 },
    { duration: 2, price: 10.0 },
    { duration: 4, price: 20.0 },
    { duration: 8, price: 35.0 },
    { duration: 24, price: 50.0 },
  ]

  const selectedTier = pricingTiers.find((tier) => tier.duration.toString() === duration)
  const totalAmount = selectedTier ? selectedTier.price * Number.parseInt(quantity) : 0
  const commissionRate = 0.15 // 15%
  const commission = totalAmount * commissionRate

  const handleLogout = () => {
    router.push("/login")
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsProcessing(true)
    setError("")

    try {
      if (!duration || !quantity) {
        throw new Error("Please fill in all required fields")
      }

      // Simulate voucher creation
      await new Promise((resolve) => setTimeout(resolve, 2000))

      // Redirect to voucher details
      router.push("/agent/vouchers")
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to create voucher")
    } finally {
      setIsProcessing(false)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <AppHeader user={user} title="Create Voucher" onLogout={handleLogout} />

      <main className="container mx-auto p-4 md:p-6 max-w-2xl">
        <div className="mb-6">
          <Button variant="ghost" onClick={() => router.back()} className="mb-4">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Ticket className="h-5 w-5" />
              Create New Voucher
            </CardTitle>
            <CardDescription>Generate parking vouchers for cash sales</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Duration Selection */}
              <div className="space-y-2">
                <Label htmlFor="duration">Parking Duration</Label>
                <Select value={duration} onValueChange={setDuration}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select parking duration" />
                  </SelectTrigger>
                  <SelectContent>
                    {pricingTiers.map((tier) => (
                      <SelectItem key={tier.duration} value={tier.duration.toString()}>
                        <div className="flex items-center justify-between w-full">
                          <span>{tier.duration}h parking</span>
                          <span className="ml-4 font-medium">${tier.price.toFixed(2)}</span>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Quantity */}
              <div className="space-y-2">
                <Label htmlFor="quantity">Quantity</Label>
                <Input
                  id="quantity"
                  type="number"
                  min="1"
                  max="10"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  placeholder="Number of vouchers"
                />
                <p className="text-sm text-muted-foreground">Maximum 10 vouchers per transaction</p>
              </div>

              {/* Payment Method */}
              <div className="space-y-2">
                <Label>Payment Method</Label>
                <div className="grid grid-cols-2 gap-4">
                  <Button
                    type="button"
                    variant={paymentMethod === "cash" ? "default" : "outline"}
                    onClick={() => setPaymentMethod("cash")}
                    className="h-16 flex-col gap-2"
                  >
                    <DollarSign className="h-5 w-5" />
                    <span className="text-sm">Cash Payment</span>
                  </Button>
                  <Button
                    type="button"
                    variant={paymentMethod === "pssp" ? "default" : "outline"}
                    onClick={() => setPaymentMethod("pssp")}
                    className="h-16 flex-col gap-2"
                  >
                    <Clock className="h-5 w-5" />
                    <span className="text-sm">PSSP Payment</span>
                  </Button>
                </div>
              </div>

              {/* Summary */}
              {selectedTier && (
                <Card className="bg-muted/50">
                  <CardContent className="pt-6">
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span>Duration:</span>
                        <span className="font-medium">{selectedTier.duration} hours</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Price per voucher:</span>
                        <span>${selectedTier.price.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Quantity:</span>
                        <span>{quantity}</span>
                      </div>
                      <div className="flex justify-between border-t pt-2">
                        <span className="font-semibold">Total Amount:</span>
                        <span className="font-semibold text-lg">${totalAmount.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between text-sm text-muted-foreground">
                        <span>Your Commission (15%):</span>
                        <span className="font-medium">${commission.toFixed(2)}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}

              {error && (
                <Alert variant="destructive">
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              <Button type="submit" className="w-full" disabled={isProcessing || !duration || !quantity}>
                {isProcessing ? (
                  <LoadingSpinner size="sm" text="Creating Vouchers..." />
                ) : (
                  `Create ${quantity} Voucher${Number.parseInt(quantity) > 1 ? "s" : ""} - $${totalAmount.toFixed(2)}`
                )}
              </Button>
            </form>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
