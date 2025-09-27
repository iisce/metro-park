"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { AppHeader } from "@/components/layout/app-header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { ArrowLeft, UserCheck, Search, Eye, Plus, DollarSign, Ticket, TrendingUp } from "lucide-react"
import type { User, Agent } from "@/lib/types"

export default function AgentsManagementPage() {
  const router = useRouter()
  const [user] = useState<User>({
    id: "1",
    email: "admin@metropark.com",
    role: "admin",
    firstName: "Jennifer",
    lastName: "Chen",
    createdAt: new Date(),
    updatedAt: new Date(),
  })

  const [searchTerm, setSearchTerm] = useState("")
  const [agents] = useState<(Agent & { user: User })[]>([
    {
      id: "1",
      userId: "2",
      commissionRate: 0.15,
      totalSales: 2450.0,
      isActive: true,
      createdAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000),
      user: {
        id: "2",
        email: "sarah.johnson@example.com",
        role: "agent",
        firstName: "Sarah",
        lastName: "Johnson",
        phone: "+1234567891",
        createdAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000),
        updatedAt: new Date(),
      },
    },
    {
      id: "2",
      userId: "5",
      commissionRate: 0.12,
      totalSales: 1850.0,
      isActive: true,
      createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
      user: {
        id: "5",
        email: "david.wilson@example.com",
        role: "agent",
        firstName: "David",
        lastName: "Wilson",
        phone: "+1234567894",
        createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
        updatedAt: new Date(),
      },
    },
    {
      id: "3",
      userId: "6",
      commissionRate: 0.18,
      totalSales: 3200.0,
      isActive: false,
      createdAt: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000),
      user: {
        id: "6",
        email: "maria.garcia@example.com",
        role: "agent",
        firstName: "Maria",
        lastName: "Garcia",
        phone: "+1234567895",
        createdAt: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000),
        updatedAt: new Date(),
      },
    },
  ])

  const handleLogout = () => {
    router.push("/login")
  }

  const filteredAgents = agents.filter((agent) => {
    const matchesSearch =
      agent.user.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      agent.user.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      agent.user.email.toLowerCase().includes(searchTerm.toLowerCase())

    return matchesSearch
  })

  const agentStats = {
    total: agents.length,
    active: agents.filter((a) => a.isActive).length,
    totalSales: agents.reduce((sum, a) => sum + a.totalSales, 0),
    totalCommissions: agents.reduce((sum, a) => sum + a.totalSales * a.commissionRate, 0),
    averageCommissionRate: agents.reduce((sum, a) => sum + a.commissionRate, 0) / agents.length,
  }

  return (
    <div className="min-h-screen bg-background">
      <AppHeader user={user} title="Agent Management" onLogout={handleLogout} />

      <main className="container mx-auto p-4 md:p-6 max-w-6xl">
        <div className="mb-6">
          <Button variant="ghost" onClick={() => router.back()} className="mb-4">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
        </div>

        {/* Agent Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-2xl font-bold">{agentStats.total}</p>
                  <p className="text-sm text-muted-foreground">Total Agents</p>
                </div>
                <UserCheck className="h-8 w-8 text-muted-foreground" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-2xl font-bold">{agentStats.active}</p>
                  <p className="text-sm text-muted-foreground">Active Agents</p>
                </div>
                <TrendingUp className="h-8 w-8 text-muted-foreground" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-2xl font-bold">${agentStats.totalSales.toFixed(0)}</p>
                  <p className="text-sm text-muted-foreground">Total Sales</p>
                </div>
                <DollarSign className="h-8 w-8 text-muted-foreground" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-2xl font-bold">${agentStats.totalCommissions.toFixed(0)}</p>
                  <p className="text-sm text-muted-foreground">Total Commissions</p>
                </div>
                <Ticket className="h-8 w-8 text-muted-foreground" />
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <UserCheck className="h-5 w-5" />
                  Agent Directory
                </CardTitle>
                <CardDescription>Manage parking voucher sales agents</CardDescription>
              </div>
              <Button onClick={() => router.push("/admin/agents/create")}>
                <Plus className="h-4 w-4 mr-2" />
                Add Agent
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            {/* Search */}
            <div className="relative mb-6">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search agents by name or email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>

            {/* Agents List */}
            <div className="space-y-4">
              {filteredAgents.map((agent) => (
                <Card key={agent.id} className="border">
                  <CardContent className="pt-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="h-12 w-12 rounded-full bg-muted flex items-center justify-center">
                          <UserCheck className="h-6 w-6 text-muted-foreground" />
                        </div>
                        <div>
                          <h3 className="font-semibold">
                            {agent.user.firstName} {agent.user.lastName}
                          </h3>
                          <p className="text-sm text-muted-foreground">{agent.user.email}</p>
                          {agent.user.phone && <p className="text-sm text-muted-foreground">{agent.user.phone}</p>}
                          <p className="text-xs text-muted-foreground">Joined {agent.createdAt.toLocaleDateString()}</p>
                        </div>
                      </div>

                      <div className="text-right">
                        <div className="grid grid-cols-3 gap-4 mb-2">
                          <div className="text-center">
                            <p className="font-semibold">${agent.totalSales.toFixed(0)}</p>
                            <p className="text-xs text-muted-foreground">Total Sales</p>
                          </div>
                          <div className="text-center">
                            <p className="font-semibold">{(agent.commissionRate * 100).toFixed(0)}%</p>
                            <p className="text-xs text-muted-foreground">Commission</p>
                          </div>
                          <div className="text-center">
                            <p className="font-semibold">${(agent.totalSales * agent.commissionRate).toFixed(0)}</p>
                            <p className="text-xs text-muted-foreground">Earned</p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <Badge variant={agent.isActive ? "default" : "secondary"}>
                            {agent.isActive ? "Active" : "Inactive"}
                          </Badge>

                          <Button variant="outline" size="sm" onClick={() => router.push(`/admin/agents/${agent.id}`)}>
                            <Eye className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}

              {filteredAgents.length === 0 && (
                <div className="text-center py-12">
                  <UserCheck className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">No agents found</h3>
                  <p className="text-muted-foreground mb-4">
                    {searchTerm ? "Try adjusting your search terms" : "No agents have been registered yet"}
                  </p>
                  <Button onClick={() => router.push("/admin/agents/create")}>
                    <Plus className="h-4 w-4 mr-2" />
                    Add First Agent
                  </Button>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Performance Summary */}
        <Card className="mt-6">
          <CardHeader>
            <CardTitle>Performance Summary</CardTitle>
            <CardDescription>Overall agent performance metrics</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center p-4 border rounded-lg">
                <p className="text-2xl font-bold">${(agentStats.totalSales / agentStats.total).toFixed(0)}</p>
                <p className="text-sm text-muted-foreground">Average Sales per Agent</p>
              </div>

              <div className="text-center p-4 border rounded-lg">
                <p className="text-2xl font-bold">{(agentStats.averageCommissionRate * 100).toFixed(1)}%</p>
                <p className="text-sm text-muted-foreground">Average Commission Rate</p>
              </div>

              <div className="text-center p-4 border rounded-lg">
                <p className="text-2xl font-bold">{((agentStats.active / agentStats.total) * 100).toFixed(0)}%</p>
                <p className="text-sm text-muted-foreground">Active Agent Rate</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
