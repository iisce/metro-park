"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { AppHeader } from "@/components/layout/app-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { ArrowLeft, Car, Save } from "lucide-react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { toast } from "sonner"
import type { User, Vehicle } from "@/lib/types"

const vehicleSchema = z.object({
  plateNumber: z.string().min(1, "Plate number is required").max(20, "Plate number too long"),
  make: z.string().min(1, "Make is required"),
  model: z.string().min(1, "Model is required"),
  color: z.string().min(1, "Color is required"),
  year: z.string().min(4, "Year must be 4 digits").max(4, "Year must be 4 digits"),
  isActive: z.boolean(),
})

type VehicleFormData = z.infer<typeof vehicleSchema>

interface EditVehiclePageProps {
  params: { id: string }
}

export default async function EditVehiclePage({ params }: EditVehiclePageProps) {
  const { id } = await params
  return <EditVehiclePageClient id={id} />
}

function EditVehiclePageClient({ id }: { id: string }) {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [user] = useState<User>({
    id: "1",
    email: "john.doe@example.com",
    role: "motorist",
    firstName: "John",
    lastName: "Doe",
    createdAt: new Date(),
    updatedAt: new Date(),
  })

  // Mock vehicle data
  const [vehicle] = useState<Vehicle>({
    id: id,
    userId: "1",
    plateNumber: "ABC-123",
    make: "Toyota",
    model: "Camry",
    color: "Blue",
    isActive: true,
    createdAt: new Date(),
  })

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<VehicleFormData>({
    resolver: zodResolver(vehicleSchema),
    defaultValues: {
      plateNumber: vehicle.plateNumber,
      make: vehicle.make,
      model: vehicle.model,
      color: vehicle.color,
      year: "2020", // Mock year
      isActive: vehicle.isActive,
    },
  })

  const handleLogout = () => {
    router.push("/login")
  }

  const onSubmit = async (data: VehicleFormData) => {
    setIsLoading(true)
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000))

      console.log("[v0] Updating vehicle:", data)
      toast.success("Vehicle updated successfully!")
      router.push(`/motorist/vehicles/${id}`)
    } catch (error) {
      console.error("[v0] Error updating vehicle:", error)
      toast.error("Failed to update vehicle. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  const carMakes = [
    "Toyota",
    "Honda",
    "Nissan",
    "Hyundai",
    "Kia",
    "Mercedes-Benz",
    "BMW",
    "Audi",
    "Volkswagen",
    "Ford",
    "Chevrolet",
    "Peugeot",
    "Other",
  ]

  const colors = [
    "Black",
    "White",
    "Silver",
    "Gray",
    "Red",
    "Blue",
    "Green",
    "Yellow",
    "Orange",
    "Brown",
    "Purple",
    "Gold",
    "Other",
  ]

  return (
    <div className="min-h-screen bg-background">
      <AppHeader user={user} title="Edit Vehicle" onLogout={handleLogout} />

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
              <Car className="h-5 w-5" />
              Edit Vehicle
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="plateNumber">Plate Number *</Label>
                <Input
                  id="plateNumber"
                  placeholder="e.g., ABC-123-XY"
                  {...register("plateNumber")}
                  className="uppercase"
                  onChange={(e) => {
                    e.target.value = e.target.value.toUpperCase()
                    register("plateNumber").onChange(e)
                  }}
                />
                {errors.plateNumber && <p className="text-sm text-red-600">{errors.plateNumber.message}</p>}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="make">Make *</Label>
                  <Select defaultValue={vehicle.make} onValueChange={(value) => setValue("make", value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select make" />
                    </SelectTrigger>
                    <SelectContent>
                      {carMakes.map((make) => (
                        <SelectItem key={make} value={make}>
                          {make}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.make && <p className="text-sm text-red-600">{errors.make.message}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="model">Model *</Label>
                  <Input id="model" placeholder="e.g., Camry" {...register("model")} />
                  {errors.model && <p className="text-sm text-red-600">{errors.model.message}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="color">Color *</Label>
                  <Select defaultValue={vehicle.color} onValueChange={(value) => setValue("color", value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select color" />
                    </SelectTrigger>
                    <SelectContent>
                      {colors.map((color) => (
                        <SelectItem key={color} value={color}>
                          {color}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.color && <p className="text-sm text-red-600">{errors.color.message}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="year">Year *</Label>
                  <Input id="year" placeholder="e.g., 2020" {...register("year")} maxLength={4} />
                  {errors.year && <p className="text-sm text-red-600">{errors.year.message}</p>}
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <Switch
                  id="isActive"
                  checked={watch("isActive")}
                  onCheckedChange={(checked) => setValue("isActive", checked)}
                />
                <Label htmlFor="isActive">Active Vehicle</Label>
              </div>

              <div className="flex gap-4 pt-4">
                <Button type="button" variant="outline" onClick={() => router.back()} className="flex-1">
                  Cancel
                </Button>
                <Button type="submit" disabled={isLoading} className="flex-1">
                  {isLoading ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                      Saving...
                    </>
                  ) : (
                    <>
                      <Save className="h-4 w-4 mr-2" />
                      Save Changes
                    </>
                  )}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
