"use client"

import { useState } from "react"
import { AppHeader } from "@/components/layout/app-header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { User, Mail, Phone, MapPin, Award as IdCard, Award, Calendar, Save, Shield } from "lucide-react"
import type { User as UserType } from "@/lib/types"
import { useRouter } from "next/navigation"

export default function AgentProfilePage() {
  const router = useRouter()
  const [user] = useState<UserType>({
    id: "1",
    email: "agent@metropark.com",
    role: "agent",
    firstName: "Sarah",
    lastName: "Johnson",
    createdAt: new Date(),
    updatedAt: new Date(),
  })

  const [profileData, setProfileData] = useState({
    firstName: "Sarah",
    lastName: "Johnson",
    email: "agent@metropark.com",
    phone: "+63 917 123 4567",
    address: "456 Business Ave, Makati City, Metro Manila",
    agentId: "AGT-2024-001",
    territory: "Makati Central Business District",
    commissionRate: 15,
    joinDate: "2024-01-15",
    bio: "Experienced parking voucher agent specializing in corporate sales and bulk transactions.",
  })

  const [agentStats] = useState({
    totalSales: 14250.0,
    totalCommission: 2137.5,
    vouchersSold: 875,
    customersServed: 45,
    averageOrderValue: 162.86,
    monthsActive: 5,
  })

  const handleLogout = () => {
    router.push("/login")
  }

  const handleSaveProfile = () => {
    console.log("[v0] Saving agent profile:", profileData)
    alert("Profile updated successfully!")
  }

  const formatCurrency = (amount: number) => `$${amount.toFixed(2)}`

  return (
    <div className="min-h-screen bg-background">
      <AppHeader user={user} title="Agent Profile" onLogout={handleLogout} />

      <main className="container mx-auto p-4 md:p-6 space-y-6">
        {/* Agent ID Card */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <IdCard className="h-5 w-5" />
              Agent Identification
            </CardTitle>
            <CardDescription>Your official MetroPark agent credentials</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="bg-gradient-to-r from-primary/10 to-primary/5 border border-primary/20 rounded-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-xl font-bold">
                    {profileData.firstName} {profileData.lastName}
                  </h3>
                  <p className="text-muted-foreground">Authorized Parking Agent</p>
                </div>
                <Badge className="bg-primary text-primary-foreground">
                  <Award className="h-3 w-3 mr-1" />
                  Active Agent
                </Badge>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium text-muted-foreground">Agent ID</Label>
                  <p className="font-mono text-lg font-semibold">{profileData.agentId}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium text-muted-foreground">Territory</Label>
                  <p className="font-medium">{profileData.territory}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium text-muted-foreground">Commission Rate</Label>
                  <p className="font-medium">{profileData.commissionRate}%</p>
                </div>
                <div>
                  <Label className="text-sm font-medium text-muted-foreground">Member Since</Label>
                  <p className="font-medium">{new Date(profileData.joinDate).toLocaleDateString()}</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Performance Stats */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Award className="h-5 w-5" />
              Performance Overview
            </CardTitle>
            <CardDescription>Your sales performance and achievements</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              <div className="text-center p-4 border rounded-lg">
                <p className="text-2xl font-bold text-green-600">{formatCurrency(agentStats.totalSales)}</p>
                <p className="text-sm text-muted-foreground">Total Sales</p>
              </div>
              <div className="text-center p-4 border rounded-lg">
                <p className="text-2xl font-bold text-blue-600">{formatCurrency(agentStats.totalCommission)}</p>
                <p className="text-sm text-muted-foreground">Total Commission</p>
              </div>
              <div className="text-center p-4 border rounded-lg">
                <p className="text-2xl font-bold">{agentStats.vouchersSold}</p>
                <p className="text-sm text-muted-foreground">Vouchers Sold</p>
              </div>
              <div className="text-center p-4 border rounded-lg">
                <p className="text-2xl font-bold">{agentStats.customersServed}</p>
                <p className="text-sm text-muted-foreground">Customers Served</p>
              </div>
              <div className="text-center p-4 border rounded-lg">
                <p className="text-2xl font-bold">{formatCurrency(agentStats.averageOrderValue)}</p>
                <p className="text-sm text-muted-foreground">Avg Order Value</p>
              </div>
              <div className="text-center p-4 border rounded-lg">
                <p className="text-2xl font-bold">{agentStats.monthsActive}</p>
                <p className="text-sm text-muted-foreground">Months Active</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Personal Information */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="h-5 w-5" />
              Personal Information
            </CardTitle>
            <CardDescription>Update your personal details and contact information</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="firstName">First Name</Label>
                <Input
                  id="firstName"
                  value={profileData.firstName}
                  onChange={(e) => setProfileData({ ...profileData, firstName: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="lastName">Last Name</Label>
                <Input
                  id="lastName"
                  value={profileData.lastName}
                  onChange={(e) => setProfileData({ ...profileData, lastName: e.target.value })}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email Address</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="email"
                  type="email"
                  value={profileData.email}
                  onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
                  className="pl-10"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone">Phone Number</Label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="phone"
                  type="tel"
                  value={profileData.phone}
                  onChange={(e) => setProfileData({ ...profileData, phone: e.target.value })}
                  className="pl-10"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="address">Address</Label>
              <div className="relative">
                <MapPin className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Textarea
                  id="address"
                  value={profileData.address}
                  onChange={(e) => setProfileData({ ...profileData, address: e.target.value })}
                  className="pl-10 min-h-[80px]"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="territory">Territory</Label>
              <Input
                id="territory"
                value={profileData.territory}
                onChange={(e) => setProfileData({ ...profileData, territory: e.target.value })}
                placeholder="Your assigned territory or area"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="bio">Professional Bio</Label>
              <Textarea
                id="bio"
                value={profileData.bio}
                onChange={(e) => setProfileData({ ...profileData, bio: e.target.value })}
                placeholder="Tell us about your experience and specializations..."
                className="min-h-[100px]"
              />
            </div>

            <Button onClick={handleSaveProfile} className="w-full">
              <Save className="h-4 w-4 mr-2" />
              Save Profile
            </Button>
          </CardContent>
        </Card>

        {/* Agent Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="h-5 w-5" />
              Agent Settings
            </CardTitle>
            <CardDescription>Manage your agent account settings</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Agent ID</Label>
                <div className="flex items-center h-10 px-3 border rounded-md bg-muted">
                  <span className="font-mono">{profileData.agentId}</span>
                </div>
                <p className="text-xs text-muted-foreground">Your unique agent identifier (cannot be changed)</p>
              </div>

              <div className="space-y-2">
                <Label>Commission Rate</Label>
                <div className="flex items-center h-10 px-3 border rounded-md bg-muted">
                  <span className="font-medium">{profileData.commissionRate}%</span>
                </div>
                <p className="text-xs text-muted-foreground">Contact admin to modify commission rate</p>
              </div>
            </div>

            <Separator />

            <div className="space-y-3">
              <h4 className="font-medium">Account Security</h4>
              <div className="space-y-2">
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  <Shield className="h-4 w-4 mr-2" />
                  Change Password
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  <Calendar className="h-4 w-4 mr-2" />
                  View Login History
                </Button>
              </div>
            </div>

            <Separator />

            <div className="space-y-3">
              <h4 className="font-medium">Quick Actions</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                <Button variant="outline" onClick={() => router.push("/agent/commission")}>
                  View Commission Statements
                </Button>
                <Button variant="outline" onClick={() => router.push("/agent/customers")}>
                  Manage Customers
                </Button>
                <Button variant="outline" onClick={() => router.push("/agent/vouchers")}>
                  View My Vouchers
                </Button>
                <Button variant="outline" onClick={() => router.push("/agent/sales")}>
                  Sales Reports
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
