"use client"

import { useState } from "react"
import { AppHeader } from "@/components/layout/app-header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Package, DollarSign, Users, Plus, Minus, ShoppingCart } from "lucide-react"
import type { User } from "@/lib/types"
import { useRouter } from "next/navigation"

interface BulkVoucherItem {
  duration: number
  quantity: number
  unitPrice: number
  totalPrice: number
}

export default function BulkSellPage() {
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

  const [customerInfo, setCustomerInfo] = useState({
    name: "",
    email: "",
    phone: "",
    organization: "",
    notes: "",
  })

  const [voucherItems, setVoucherItems] = useState<BulkVoucherItem[]>([
    { duration: 1, quantity: 10, unitPrice: 5.0, totalPrice: 50.0 },
  ])

  const [paymentMethod, setPaymentMethod] = useState("")
  const [isProcessing, setIsProcessing] = useState(false)

  const handleLogout = () => {
    router.push("/login")
  }

  const addVoucherItem = () => {
    setVoucherItems([...voucherItems, { duration: 1, quantity: 1, unitPrice: 5.0, totalPrice: 5.0 }])
  }

  const removeVoucherItem = (index: number) => {
    if (voucherItems.length > 1) {
      setVoucherItems(voucherItems.filter((_, i) => i !== index))
    }
  }

  const updateVoucherItem = (index: number, field: keyof BulkVoucherItem, value: number) => {
    const updatedItems = [...voucherItems]
    updatedItems[index] = { ...updatedItems[index], [field]: value }

    // Recalculate total price
    if (field === "quantity" || field === "unitPrice") {
      updatedItems[index].totalPrice = updatedItems[index].quantity * updatedItems[index].unitPrice
    }

    setVoucherItems(updatedItems)
  }

  const getDurationPrice = (duration: number) => {
    const priceMap: { [key: number]: number } = {
      1: 5.0,
      2: 9.0,
      4: 16.0,
      8: 30.0,
      12: 42.0,
      24: 75.0,
    }
    return priceMap[duration] || 5.0
  }

  const handleDurationChange = (index: number, duration: number) => {
    const unitPrice = getDurationPrice(duration)
    updateVoucherItem(index, "duration", duration)
    updateVoucherItem(index, "unitPrice", unitPrice)
    updateVoucherItem(index, "totalPrice", voucherItems[index].quantity * unitPrice)
  }

  const totalAmount = voucherItems.reduce((sum, item) => sum + item.totalPrice, 0)
  const totalQuantity = voucherItems.reduce((sum, item) => sum + item.quantity, 0)
  const commissionRate = 0.15
  const totalCommission = totalAmount * commissionRate

  const handleSubmit = async () => {
    if (!customerInfo.name || !customerInfo.email || !paymentMethod) {
      alert("Please fill in all required fields")
      return
    }

    setIsProcessing(true)

    // Simulate bulk voucher creation
    setTimeout(() => {
      const saleId = `BULK-${Date.now()}-${Math.random().toString(36).substr(2, 6).toUpperCase()}`
      router.push(`/agent/bulk-sell/confirmation?sale=${saleId}&total=${totalAmount}&commission=${totalCommission}`)
    }, 2000)
  }

  return (
    <div className="min-h-screen bg-background">
      <AppHeader user={user} title="Bulk Voucher Sale" onLogout={handleLogout} />

      <main className="container mx-auto p-4 md:p-6 space-y-6">
        {/* Customer Information */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5" />
              Customer Information
            </CardTitle>
            <CardDescription>Enter details for the bulk voucher purchase</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="customerName">Customer Name *</Label>
                <Input
                  id="customerName"
                  value={customerInfo.name}
                  onChange={(e) => setCustomerInfo({ ...customerInfo, name: e.target.value })}
                  placeholder="Enter customer name"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="customerEmail">Email Address *</Label>
                <Input
                  id="customerEmail"
                  type="email"
                  value={customerInfo.email}
                  onChange={(e) => setCustomerInfo({ ...customerInfo, email: e.target.value })}
                  placeholder="customer@example.com"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="customerPhone">Phone Number</Label>
                <Input
                  id="customerPhone"
                  type="tel"
                  value={customerInfo.phone}
                  onChange={(e) => setCustomerInfo({ ...customerInfo, phone: e.target.value })}
                  placeholder="+63 912 345 6789"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="organization">Organization</Label>
                <Input
                  id="organization"
                  value={customerInfo.organization}
                  onChange={(e) => setCustomerInfo({ ...customerInfo, organization: e.target.value })}
                  placeholder="Company or organization name"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="notes">Notes (Optional)</Label>
              <Textarea
                id="notes"
                value={customerInfo.notes}
                onChange={(e) => setCustomerInfo({ ...customerInfo, notes: e.target.value })}
                placeholder="Additional notes about this sale..."
                className="min-h-[80px]"
              />
            </div>
          </CardContent>
        </Card>

        {/* Voucher Items */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Package className="h-5 w-5" />
              Voucher Items
            </CardTitle>
            <CardDescription>Configure the vouchers for this bulk sale</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {voucherItems.map((item, index) => (
              <div key={index} className="border rounded-lg p-4 space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="font-medium">Voucher Set #{index + 1}</h4>
                  {voucherItems.length > 1 && (
                    <Button variant="outline" size="sm" onClick={() => removeVoucherItem(index)}>
                      <Minus className="h-4 w-4" />
                    </Button>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div className="space-y-2">
                    <Label>Duration</Label>
                    <Select
                      value={item.duration.toString()}
                      onValueChange={(value) => handleDurationChange(index, Number.parseInt(value))}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1">1 hour</SelectItem>
                        <SelectItem value="2">2 hours</SelectItem>
                        <SelectItem value="4">4 hours</SelectItem>
                        <SelectItem value="8">8 hours</SelectItem>
                        <SelectItem value="12">12 hours</SelectItem>
                        <SelectItem value="24">24 hours</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label>Quantity</Label>
                    <Input
                      type="number"
                      min="1"
                      value={item.quantity}
                      onChange={(e) => updateVoucherItem(index, "quantity", Number.parseInt(e.target.value) || 1)}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Unit Price</Label>
                    <div className="relative">
                      <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        type="number"
                        step="0.01"
                        min="0"
                        value={item.unitPrice}
                        onChange={(e) => updateVoucherItem(index, "unitPrice", Number.parseFloat(e.target.value) || 0)}
                        className="pl-10"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Total Price</Label>
                    <div className="flex items-center h-10 px-3 border rounded-md bg-muted">
                      <span className="font-medium">${item.totalPrice.toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            <Button variant="outline" onClick={addVoucherItem} className="w-full bg-transparent">
              <Plus className="h-4 w-4 mr-2" />
              Add Another Voucher Set
            </Button>
          </CardContent>
        </Card>

        {/* Payment Method */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <DollarSign className="h-5 w-5" />
              Payment Method
            </CardTitle>
            <CardDescription>How will the customer pay for these vouchers?</CardDescription>
          </CardHeader>
          <CardContent>
            <Select value={paymentMethod} onValueChange={setPaymentMethod}>
              <SelectTrigger>
                <SelectValue placeholder="Select payment method" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="cash">Cash Payment</SelectItem>
                <SelectItem value="bank_transfer">Bank Transfer</SelectItem>
                <SelectItem value="check">Check Payment</SelectItem>
                <SelectItem value="credit_terms">Credit Terms</SelectItem>
              </SelectContent>
            </Select>
          </CardContent>
        </Card>

        {/* Order Summary */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ShoppingCart className="h-5 w-5" />
              Order Summary
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              {voucherItems.map((item, index) => (
                <div key={index} className="flex items-center justify-between text-sm">
                  <span>
                    {item.quantity}x {item.duration}h vouchers @ ${item.unitPrice.toFixed(2)} each
                  </span>
                  <span>${item.totalPrice.toFixed(2)}</span>
                </div>
              ))}
            </div>

            <Separator />

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-medium">Total Vouchers:</span>
                <Badge variant="secondary">{totalQuantity}</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-medium">Subtotal:</span>
                <span>${totalAmount.toFixed(2)}</span>
              </div>
              <div className="flex items-center justify-between text-green-600">
                <span className="font-medium">Your Commission ({commissionRate * 100}%):</span>
                <span className="font-semibold">${totalCommission.toFixed(2)}</span>
              </div>
            </div>

            <Separator />

            <div className="flex items-center justify-between text-lg font-bold">
              <span>Total Amount:</span>
              <span>${totalAmount.toFixed(2)}</span>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex gap-4">
          <Button variant="outline" onClick={() => router.back()} className="flex-1" disabled={isProcessing}>
            Cancel
          </Button>
          <Button onClick={handleSubmit} className="flex-1" disabled={isProcessing}>
            {isProcessing ? "Processing..." : `Complete Sale - $${totalAmount.toFixed(2)}`}
          </Button>
        </div>
      </main>
    </div>
  )
}
