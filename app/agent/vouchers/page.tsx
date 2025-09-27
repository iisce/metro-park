"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { AppHeader } from "@/components/layout/app-header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ArrowLeft, Ticket, Search, Plus, Eye, QrCode } from "lucide-react"
import type { User, Voucher } from "@/lib/types"

export default function VouchersPage() {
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

  const [searchTerm, setSearchTerm] = useState("")
  const [vouchers] = useState<Voucher[]>([
    {
      id: "1",
      agentId: "1",
      code: "VP-001-ABC",
      duration: 2,
      amount: 10.0,
      isRedeemed: true,
      redeemedAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
      createdAt: new Date(Date.now() - 3 * 60 * 60 * 1000),
    },
    {
      id: "2",
      agentId: "1",
      code: "VP-002-DEF",
      duration: 4,
      amount: 20.0,
      isRedeemed: false,
      createdAt: new Date(Date.now() - 1 * 60 * 60 * 1000),
    },
    {
      id: "3",
      agentId: "1",
      code: "VP-003-GHI",
      duration: 1,
      amount: 5.0,
      isRedeemed: true,
      redeemedAt: new Date(Date.now() - 30 * 60 * 1000),
      createdAt: new Date(Date.now() - 45 * 60 * 1000),
    },
    {
      id: "4",
      agentId: "1",
      code: "VP-004-JKL",
      duration: 8,
      amount: 35.0,
      isRedeemed: false,
      createdAt: new Date(Date.now() - 4 * 60 * 60 * 1000),
    },
    {
      id: "5",
      agentId: "1",
      code: "VP-005-MNO",
      duration: 2,
      amount: 10.0,
      isRedeemed: true,
      redeemedAt: new Date(Date.now() - 6 * 60 * 60 * 1000),
      createdAt: new Date(Date.now() - 7 * 60 * 60 * 1000),
    },
  ])

  const handleLogout = () => {
    router.push("/login")
  }

  const filteredVouchers = vouchers.filter((voucher) => voucher.code.toLowerCase().includes(searchTerm.toLowerCase()))

  const activeVouchers = filteredVouchers.filter((v) => !v.isRedeemed)
  const redeemedVouchers = filteredVouchers.filter((v) => v.isRedeemed)

  const totalValue = vouchers.reduce((sum, voucher) => sum + voucher.amount, 0)
  const totalCommission = totalValue * 0.15 // 15% commission

  return (
    <div className="min-h-screen bg-background">
      <AppHeader user={user} title="My Vouchers" onLogout={handleLogout} />

      <main className="container mx-auto p-4 md:p-6 max-w-4xl">
        <div className="mb-6">
          <Button variant="ghost" onClick={() => router.back()} className="mb-4">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-2xl font-bold">{vouchers.length}</p>
                <p className="text-sm text-muted-foreground">Total Vouchers</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-2xl font-bold">{activeVouchers.length}</p>
                <p className="text-sm text-muted-foreground">Active</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-2xl font-bold">${totalValue.toFixed(2)}</p>
                <p className="text-sm text-muted-foreground">Total Value</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-2xl font-bold">${totalCommission.toFixed(2)}</p>
                <p className="text-sm text-muted-foreground">Commission</p>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <Ticket className="h-5 w-5" />
                  Voucher Management
                </CardTitle>
                <CardDescription>Track and manage your parking vouchers</CardDescription>
              </div>
              <Button onClick={() => router.push("/agent/vouchers/create")}>
                <Plus className="h-4 w-4 mr-2" />
                Create Voucher
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            {/* Search */}
            <div className="relative mb-6">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search vouchers by code..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>

            {/* Voucher Tabs */}
            <Tabs defaultValue="all" className="space-y-4">
              <TabsList>
                <TabsTrigger value="all">All ({filteredVouchers.length})</TabsTrigger>
                <TabsTrigger value="active">Active ({activeVouchers.length})</TabsTrigger>
                <TabsTrigger value="redeemed">Redeemed ({redeemedVouchers.length})</TabsTrigger>
              </TabsList>

              <TabsContent value="all">
                <VoucherList vouchers={filteredVouchers} router={router} />
              </TabsContent>

              <TabsContent value="active">
                <VoucherList vouchers={activeVouchers} router={router} />
              </TabsContent>

              <TabsContent value="redeemed">
                <VoucherList vouchers={redeemedVouchers} router={router} />
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}

function VoucherList({ vouchers, router }: { vouchers: Voucher[]; router: any }) {
  if (vouchers.length === 0) {
    return (
      <div className="text-center py-12">
        <Ticket className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
        <h3 className="text-lg font-semibold mb-2">No vouchers found</h3>
        <p className="text-muted-foreground mb-4">Create your first voucher to start earning commissions</p>
        <Button onClick={() => router.push("/agent/vouchers/create")}>
          <Plus className="h-4 w-4 mr-2" />
          Create Voucher
        </Button>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {vouchers.map((voucher) => (
        <Card key={voucher.id} className="border">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Badge variant={voucher.isRedeemed ? "default" : "secondary"}>
                    {voucher.isRedeemed ? "Redeemed" : "Active"}
                  </Badge>
                  <span className="font-medium font-mono">{voucher.code}</span>
                </div>

                <div className="text-sm text-muted-foreground">
                  <p>Duration: {voucher.duration} hours</p>
                  <p>Created: {voucher.createdAt.toLocaleString()}</p>
                  {voucher.isRedeemed && voucher.redeemedAt && <p>Redeemed: {voucher.redeemedAt.toLocaleString()}</p>}
                </div>
              </div>

              <div className="text-right flex items-center gap-4">
                <div>
                  <p className="font-semibold text-lg">${voucher.amount.toFixed(2)}</p>
                  <p className="text-sm text-muted-foreground">Commission: ${(voucher.amount * 0.15).toFixed(2)}</p>
                </div>

                <div className="flex gap-2">
                  <Button variant="outline" size="sm" onClick={() => router.push(`/agent/vouchers/${voucher.id}`)}>
                    <Eye className="h-4 w-4" />
                  </Button>
                  <Button variant="outline" size="sm" onClick={() => router.push(`/agent/vouchers/${voucher.id}/qr`)}>
                    <QrCode className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
