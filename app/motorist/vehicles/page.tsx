"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { AppHeader } from "@/components/layout/app-header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Plus, Car, Edit, Trash2 } from "lucide-react"
import type { User, Vehicle } from "@/lib/types"

export default function VehiclesPage() {
  const router = useRouter()
  const [user] = useState<User>({
    id: "1",
    email: "john.doe@example.com",
    role: "motorist",
    firstName: "John",
    lastName: "Doe",
    createdAt: new Date(),
    updatedAt: new Date(),
  })

  const [vehicles, setVehicles] = useState<Vehicle[]>([
    {
      id: "1",
      userId: "1",
      plateNumber: "ABC-123",
      make: "Toyota",
      model: "Camry",
      color: "Blue",
      isActive: true,
      createdAt: new Date(),
    },
    {
      id: "2",
      userId: "1",
      plateNumber: "XYZ-789",
      make: "Honda",
      model: "Civic",
      color: "Red",
      isActive: false,
      createdAt: new Date(),
    },
  ])

  const handleLogout = () => {
    router.push("/login")
  }

  const toggleVehicleStatus = (vehicleId: string) => {
    setVehicles((prev) =>
      prev.map((vehicle) => (vehicle.id === vehicleId ? { ...vehicle, isActive: !vehicle.isActive } : vehicle)),
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <AppHeader user={user} title="My Vehicles" onLogout={handleLogout} />

      <main className="container mx-auto p-4 md:p-6 max-w-4xl">
        <div className="mb-6">
          <Button variant="ghost" onClick={() => router.back()} className="mb-4">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
        </div>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <Car className="h-5 w-5" />
                  My Vehicles
                </CardTitle>
                <CardDescription>Manage your registered vehicles for parking</CardDescription>
              </div>
              <Button onClick={() => router.push("/motorist/vehicles/add")}>
                <Plus className="h-4 w-4 mr-2" />
                Add Vehicle
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {vehicles.map((vehicle) => (
                <Card key={vehicle.id} className="border">
                  <CardContent className="pt-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="h-12 w-12 rounded-full bg-muted flex items-center justify-center">
                          <Car className="h-6 w-6 text-muted-foreground" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-lg">{vehicle.plateNumber}</h3>
                          <p className="text-muted-foreground">
                            {vehicle.make} {vehicle.model} • {vehicle.color}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            Added {vehicle.createdAt.toLocaleDateString()}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <Badge variant={vehicle.isActive ? "default" : "secondary"}>
                          {vehicle.isActive ? "Active" : "Inactive"}
                        </Badge>

                        <Button variant="outline" size="sm" onClick={() => toggleVehicleStatus(vehicle.id)}>
                          {vehicle.isActive ? "Deactivate" : "Activate"}
                        </Button>

                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => router.push(`/motorist/vehicles/edit/${vehicle.id}`)}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>

                        <Button
                          variant="outline"
                          size="sm"
                          className="text-destructive hover:text-destructive bg-transparent"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}

              {vehicles.length === 0 && (
                <div className="text-center py-12">
                  <Car className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">No vehicles registered</h3>
                  <p className="text-muted-foreground mb-4">Add your first vehicle to start parking with MetroPark</p>
                  <Button onClick={() => router.push("/motorist/vehicles/add")}>
                    <Plus className="h-4 w-4 mr-2" />
                    Add Your First Vehicle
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
