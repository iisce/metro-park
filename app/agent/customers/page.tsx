"use client"

import { useState } from "react"
import { AppHeader } from "@/components/layout/app-header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Users, Search, Plus, Mail, Phone, Building, Calendar, DollarSign, Package } from "lucide-react"
import type { User } from "@/lib/types"
import { useRouter } from "next/navigation"

interface Customer {
  id: string
  name: string
  email: string
  phone: string
  organization?: string
  totalPurchases: number
  totalVouchers: number
  lastPurchase: Date
  status: "active" | "inactive"
  notes?: string
}

export default function CustomersPage() {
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

  const [searchQuery, setSearchQuery] = useState("")
  const [customers] = useState<Customer[]>([
    {
      id: "1",
      name: "Metro Corp",
      email: "purchasing@metrocorp.com",
      phone: "+63 912 345 6789",
      organization: "Metro Corporation",
      totalPurchases: 2450.0,
      totalVouchers: 150,
      lastPurchase: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
      status: "active",
      notes: "Regular bulk buyer, prefers monthly orders",
    },
    {
      id: "2",
      name: "City Mall Management",
      email: "admin@citymall.ph",
      phone: "+63 917 123 4567",
      organization: "City Mall",
      totalPurchases: 1800.0,
      totalVouchers: 120,
      lastPurchase: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
      status: "active",
      notes: "Employee parking vouchers",
    },
    {
      id: "3",
      name: "John Martinez",
      email: "john.martinez@email.com",
      phone: "+63 905 987 6543",
      totalPurchases: 450.0,
      totalVouchers: 30,
      lastPurchase: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000),
      status: "active",
    },
    {
      id: "4",
      name: "Tech Solutions Inc",
      email: "hr@techsolutions.com",
      phone: "+63 918 555 0123",
      organization: "Tech Solutions Inc",
      totalPurchases: 3200.0,
      totalVouchers: 200,
      lastPurchase: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
      status: "inactive",
      notes: "Large corporate client, quarterly orders",
    },
  ])

  const handleLogout = () => {
    router.push("/login")
  }

  const filteredCustomers = customers.filter(
    (customer) =>
      customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      customer.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (customer.organization && customer.organization.toLowerCase().includes(searchQuery.toLowerCase())),
  )

  const activeCustomers = filteredCustomers.filter((c) => c.status === "active")
  const inactiveCustomers = filteredCustomers.filter((c) => c.status === "inactive")

  const formatCurrency = (amount: number) => `$${amount.toFixed(2)}`

  const formatDate = (date: Date) => {
    const now = new Date()
    const diffTime = Math.abs(now.getTime() - date.getTime())
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))

    if (diffDays === 1) return "Yesterday"
    if (diffDays < 7) return `${diffDays} days ago`
    if (diffDays < 30) return `${Math.ceil(diffDays / 7)} weeks ago`
    return `${Math.ceil(diffDays / 30)} months ago`
  }

  const getStatusBadge = (status: string) => {
    return status === "active" ? (
      <Badge className="bg-green-100 text-green-800 border-green-200">Active</Badge>
    ) : (
      <Badge variant="secondary">Inactive</Badge>
    )
  }

  const handleContactCustomer = (customer: Customer) => {
    const subject = encodeURIComponent("MetroPark Parking Vouchers")
    const body = encodeURIComponent(
      `Hi ${customer.name},\n\nI hope this message finds you well. I wanted to reach out regarding your parking voucher needs.\n\nBest regards,\n${user.firstName} ${user.lastName}`,
    )
    window.open(`mailto:${customer.email}?subject=${subject}&body=${body}`)
  }

  const handleCreateBulkSale = (customer: Customer) => {
    router.push(`/agent/bulk-sell?customer=${customer.id}`)
  }

  return (
    <div className="min-h-screen bg-background">
      <AppHeader user={user} title="Customer Management" onLogout={handleLogout} />

      <main className="container mx-auto p-4 md:p-6 space-y-6">
        {/* Header */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5" />
                  Customer Management
                </CardTitle>
                <CardDescription>Manage your customer relationships and sales history</CardDescription>
              </div>
              <Button onClick={() => router.push("/agent/customers/add")}>
                <Plus className="h-4 w-4 mr-2" />
                Add Customer
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search customers by name, email, or organization..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </CardContent>
        </Card>

        {/* Customer Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-2xl font-bold">{customers.length}</p>
                <p className="text-sm text-muted-foreground">Total Customers</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-2xl font-bold">{activeCustomers.length}</p>
                <p className="text-sm text-muted-foreground">Active Customers</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-2xl font-bold">
                  {formatCurrency(customers.reduce((sum, c) => sum + c.totalPurchases, 0))}
                </p>
                <p className="text-sm text-muted-foreground">Total Sales</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-2xl font-bold">{customers.reduce((sum, c) => sum + c.totalVouchers, 0)}</p>
                <p className="text-sm text-muted-foreground">Vouchers Sold</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Customer List */}
        <Tabs defaultValue="all" className="space-y-4">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="all">All ({filteredCustomers.length})</TabsTrigger>
            <TabsTrigger value="active">Active ({activeCustomers.length})</TabsTrigger>
            <TabsTrigger value="inactive">Inactive ({inactiveCustomers.length})</TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="space-y-4">
            {filteredCustomers.length === 0 ? (
              <Card>
                <CardContent className="text-center py-8">
                  <Users className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">No customers found</h3>
                  <p className="text-muted-foreground">Try adjusting your search criteria</p>
                </CardContent>
              </Card>
            ) : (
              filteredCustomers.map((customer) => (
                <Card key={customer.id}>
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h3 className="text-lg font-semibold">{customer.name}</h3>
                          {getStatusBadge(customer.status)}
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-3">
                          <div className="space-y-1">
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                              <Mail className="h-4 w-4" />
                              <span>{customer.email}</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                              <Phone className="h-4 w-4" />
                              <span>{customer.phone}</span>
                            </div>
                            {customer.organization && (
                              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                <Building className="h-4 w-4" />
                                <span>{customer.organization}</span>
                              </div>
                            )}
                          </div>

                          <div className="space-y-1">
                            <div className="flex items-center gap-2 text-sm">
                              <DollarSign className="h-4 w-4 text-green-600" />
                              <span className="font-medium">{formatCurrency(customer.totalPurchases)} total sales</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm">
                              <Package className="h-4 w-4 text-blue-600" />
                              <span className="font-medium">{customer.totalVouchers} vouchers sold</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                              <Calendar className="h-4 w-4" />
                              <span>Last purchase: {formatDate(customer.lastPurchase)}</span>
                            </div>
                          </div>
                        </div>

                        {customer.notes && (
                          <div className="bg-muted/50 rounded-lg p-3 mb-3">
                            <p className="text-sm text-muted-foreground">{customer.notes}</p>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      <Button variant="outline" size="sm" onClick={() => handleContactCustomer(customer)}>
                        <Mail className="h-4 w-4 mr-2" />
                        Contact
                      </Button>
                      <Button variant="outline" size="sm" onClick={() => handleCreateBulkSale(customer)}>
                        <Plus className="h-4 w-4 mr-2" />
                        New Sale
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => router.push(`/agent/customers/${customer.id}`)}
                      >
                        View Details
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </TabsContent>

          <TabsContent value="active" className="space-y-4">
            {activeCustomers.map((customer) => (
              <Card key={customer.id}>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="text-lg font-semibold">{customer.name}</h3>
                        {getStatusBadge(customer.status)}
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-3">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Mail className="h-4 w-4" />
                            <span>{customer.email}</span>
                          </div>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Phone className="h-4 w-4" />
                            <span>{customer.phone}</span>
                          </div>
                          {customer.organization && (
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                              <Building className="h-4 w-4" />
                              <span>{customer.organization}</span>
                            </div>
                          )}
                        </div>

                        <div className="space-y-1">
                          <div className="flex items-center gap-2 text-sm">
                            <DollarSign className="h-4 w-4 text-green-600" />
                            <span className="font-medium">{formatCurrency(customer.totalPurchases)} total sales</span>
                          </div>
                          <div className="flex items-center gap-2 text-sm">
                            <Package className="h-4 w-4 text-blue-600" />
                            <span className="font-medium">{customer.totalVouchers} vouchers sold</span>
                          </div>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Calendar className="h-4 w-4" />
                            <span>Last purchase: {formatDate(customer.lastPurchase)}</span>
                          </div>
                        </div>
                      </div>

                      {customer.notes && (
                        <div className="bg-muted/50 rounded-lg p-3 mb-3">
                          <p className="text-sm text-muted-foreground">{customer.notes}</p>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <Button variant="outline" size="sm" onClick={() => handleContactCustomer(customer)}>
                      <Mail className="h-4 w-4 mr-2" />
                      Contact
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => handleCreateBulkSale(customer)}>
                      <Plus className="h-4 w-4 mr-2" />
                      New Sale
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => router.push(`/agent/customers/${customer.id}`)}>
                      View Details
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="inactive" className="space-y-4">
            {inactiveCustomers.map((customer) => (
              <Card key={customer.id}>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="text-lg font-semibold">{customer.name}</h3>
                        {getStatusBadge(customer.status)}
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-3">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Mail className="h-4 w-4" />
                            <span>{customer.email}</span>
                          </div>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Phone className="h-4 w-4" />
                            <span>{customer.phone}</span>
                          </div>
                          {customer.organization && (
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                              <Building className="h-4 w-4" />
                              <span>{customer.organization}</span>
                            </div>
                          )}
                        </div>

                        <div className="space-y-1">
                          <div className="flex items-center gap-2 text-sm">
                            <DollarSign className="h-4 w-4 text-green-600" />
                            <span className="font-medium">{formatCurrency(customer.totalPurchases)} total sales</span>
                          </div>
                          <div className="flex items-center gap-2 text-sm">
                            <Package className="h-4 w-4 text-blue-600" />
                            <span className="font-medium">{customer.totalVouchers} vouchers sold</span>
                          </div>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Calendar className="h-4 w-4" />
                            <span>Last purchase: {formatDate(customer.lastPurchase)}</span>
                          </div>
                        </div>
                      </div>

                      {customer.notes && (
                        <div className="bg-muted/50 rounded-lg p-3 mb-3">
                          <p className="text-sm text-muted-foreground">{customer.notes}</p>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <Button variant="outline" size="sm" onClick={() => handleContactCustomer(customer)}>
                      <Mail className="h-4 w-4 mr-2" />
                      Contact
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => handleCreateBulkSale(customer)}>
                      <Plus className="h-4 w-4 mr-2" />
                      New Sale
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => router.push(`/agent/customers/${customer.id}`)}>
                      View Details
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
