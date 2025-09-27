"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { AppHeader } from "@/components/layout/app-header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ArrowLeft, Users, Search, Eye, UserPlus, Car, UserCheck, Shield } from "lucide-react"
import type { User } from "@/lib/types"

export default function UsersManagementPage() {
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
  const [roleFilter, setRoleFilter] = useState("all")
  const [users] = useState<User[]>([
    {
      id: "1",
      email: "john.doe@example.com",
      role: "motorist",
      firstName: "John",
      lastName: "Doe",
      phone: "+1234567890",
      createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
      updatedAt: new Date(),
    },
    {
      id: "2",
      email: "sarah.johnson@example.com",
      role: "agent",
      firstName: "Sarah",
      lastName: "Johnson",
      phone: "+1234567891",
      createdAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000),
      updatedAt: new Date(),
    },
    {
      id: "3",
      email: "mike.rodriguez@example.com",
      role: "officer",
      firstName: "Mike",
      lastName: "Rodriguez",
      phone: "+1234567892",
      createdAt: new Date(Date.now() - 21 * 24 * 60 * 60 * 1000),
      updatedAt: new Date(),
    },
    {
      id: "4",
      email: "jane.smith@example.com",
      role: "motorist",
      firstName: "Jane",
      lastName: "Smith",
      phone: "+1234567893",
      createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
      updatedAt: new Date(),
    },
  ])

  const handleLogout = () => {
    router.push("/login")
  }

  const filteredUsers = users.filter((u) => {
    const matchesSearch =
      u.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      u.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      u.email.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesRole = roleFilter === "all" || u.role === roleFilter

    return matchesSearch && matchesRole
  })

  const getRoleIcon = (role: string) => {
    switch (role) {
      case "motorist":
        return <Car className="h-4 w-4" />
      case "agent":
        return <UserCheck className="h-4 w-4" />
      case "officer":
        return <Shield className="h-4 w-4" />
      case "admin":
        return <Users className="h-4 w-4" />
      default:
        return <Users className="h-4 w-4" />
    }
  }

  const getRoleColor = (role: string) => {
    switch (role) {
      case "motorist":
        return "default"
      case "agent":
        return "secondary"
      case "officer":
        return "destructive"
      case "admin":
        return "default"
      default:
        return "secondary"
    }
  }

  const userStats = {
    total: users.length,
    motorists: users.filter((u) => u.role === "motorist").length,
    agents: users.filter((u) => u.role === "agent").length,
    officers: users.filter((u) => u.role === "officer").length,
    admins: users.filter((u) => u.role === "admin").length,
  }

  return (
    <div className="min-h-screen bg-background">
      <AppHeader user={user} title="User Management" onLogout={handleLogout} />

      <main className="container mx-auto p-4 md:p-6 max-w-6xl">
        <div className="mb-6">
          <Button variant="ghost" onClick={() => router.back()} className="mb-4">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
        </div>

        {/* User Stats */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-2xl font-bold">{userStats.total}</p>
                <p className="text-sm text-muted-foreground">Total Users</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-2xl font-bold">{userStats.motorists}</p>
                <p className="text-sm text-muted-foreground">Motorists</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-2xl font-bold">{userStats.agents}</p>
                <p className="text-sm text-muted-foreground">Agents</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-2xl font-bold">{userStats.officers}</p>
                <p className="text-sm text-muted-foreground">Officers</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-2xl font-bold">{userStats.admins}</p>
                <p className="text-sm text-muted-foreground">Admins</p>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5" />
                  User Directory
                </CardTitle>
                <CardDescription>Manage all system users and their roles</CardDescription>
              </div>
              <Button onClick={() => router.push("/admin/users/create")}>
                <UserPlus className="h-4 w-4 mr-2" />
                Add User
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            {/* Filters */}
            <div className="flex flex-col md:flex-row gap-4 mb-6">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search users by name or email..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>

              <Select value={roleFilter} onValueChange={setRoleFilter}>
                <SelectTrigger className="w-full md:w-48">
                  <SelectValue placeholder="Filter by role" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Roles</SelectItem>
                  <SelectItem value="motorist">Motorists</SelectItem>
                  <SelectItem value="agent">Agents</SelectItem>
                  <SelectItem value="officer">Officers</SelectItem>
                  <SelectItem value="admin">Admins</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Users List */}
            <div className="space-y-4">
              {filteredUsers.map((u) => (
                <Card key={u.id} className="border">
                  <CardContent className="pt-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="h-12 w-12 rounded-full bg-muted flex items-center justify-center">
                          {getRoleIcon(u.role)}
                        </div>
                        <div>
                          <h3 className="font-semibold">
                            {u.firstName} {u.lastName}
                          </h3>
                          <p className="text-sm text-muted-foreground">{u.email}</p>
                          {u.phone && <p className="text-sm text-muted-foreground">{u.phone}</p>}
                          <p className="text-xs text-muted-foreground">Joined {u.createdAt.toLocaleDateString()}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-4">
                        <Badge variant={getRoleColor(u.role)}>{u.role.charAt(0).toUpperCase() + u.role.slice(1)}</Badge>

                        <div className="flex gap-2">
                          <Button variant="outline" size="sm" onClick={() => router.push(`/admin/users/${u.id}`)}>
                            <Eye className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}

              {filteredUsers.length === 0 && (
                <div className="text-center py-12">
                  <Users className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">No users found</h3>
                  <p className="text-muted-foreground mb-4">
                    {searchTerm || roleFilter !== "all"
                      ? "Try adjusting your search or filter criteria"
                      : "No users have been created yet"}
                  </p>
                  <Button onClick={() => router.push("/admin/users/create")}>
                    <UserPlus className="h-4 w-4 mr-2" />
                    Add First User
                  </Button>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
