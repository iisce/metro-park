"use client"

import type React from "react"

import { useState, useRef } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { AppHeader } from "@/components/layout/app-header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { LoadingSpinner } from "@/components/shared/loading-spinner"
import { ArrowLeft, AlertTriangle, Camera, Upload, FileText } from "lucide-react"
import type { User } from "@/lib/types"

export default function IssueViolationPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const fileInputRef = useRef<HTMLInputElement>(null)

  const [user] = useState<User>({
    id: "1",
    email: "officer@metropark.com",
    role: "officer",
    firstName: "Mike",
    lastName: "Rodriguez",
    createdAt: new Date(),
    updatedAt: new Date(),
  })

  const [plateNumber, setPlateNumber] = useState(searchParams.get("plate") || "")
  const [selectedZone, setSelectedZone] = useState(searchParams.get("zone") || "")
  const [violationType, setViolationType] = useState("")
  const [notes, setNotes] = useState("")
  const [evidencePhoto, setEvidencePhoto] = useState<File | null>(null)
  const [photoPreview, setPhotoPreview] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState("")

  const zones = [
    { id: "zone-a", name: "Zone A - Downtown" },
    { id: "zone-b", name: "Zone B - Shopping District" },
    { id: "zone-c", name: "Zone C - Residential" },
  ]

  const violationTypes = [
    { id: "expired", name: "Expired Parking", amount: 25.0 },
    { id: "no_payment", name: "No Payment", amount: 35.0 },
    { id: "invalid_zone", name: "Invalid Zone", amount: 30.0 },
  ]

  const handleLogout = () => {
    router.push("/login")
  }

  const handlePhotoCapture = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setEvidencePhoto(file)
      const reader = new FileReader()
      reader.onload = (e) => {
        setPhotoPreview(e.target?.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setError("")

    try {
      if (!plateNumber.trim() || !selectedZone || !violationType) {
        throw new Error("Please fill in all required fields")
      }

      if (!evidencePhoto) {
        throw new Error("Evidence photo is required")
      }

      // Simulate violation submission
      await new Promise((resolve) => setTimeout(resolve, 2000))

      // Redirect to violations list with success message
      router.push("/officer/violations?success=violation_issued")
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to issue violation")
    } finally {
      setIsSubmitting(false)
    }
  }

  const selectedViolation = violationTypes.find((v) => v.id === violationType)

  return (
    <div className="min-h-screen bg-background">
      <AppHeader user={user} title="Issue Violation" onLogout={handleLogout} />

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
              <AlertTriangle className="h-5 w-5" />
              Issue Parking Violation
            </CardTitle>
            <CardDescription>Document and issue a parking violation citation</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Plate Number */}
              <div className="space-y-2">
                <Label htmlFor="plateNumber">Plate Number *</Label>
                <Input
                  id="plateNumber"
                  type="text"
                  placeholder="Enter plate number"
                  value={plateNumber}
                  onChange={(e) => setPlateNumber(e.target.value.toUpperCase())}
                  className="text-center text-lg font-mono"
                  maxLength={10}
                  required
                />
              </div>

              {/* Zone Selection */}
              <div className="space-y-2">
                <Label htmlFor="zone">Parking Zone *</Label>
                <Select value={selectedZone} onValueChange={setSelectedZone}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select parking zone" />
                  </SelectTrigger>
                  <SelectContent>
                    {zones.map((zone) => (
                      <SelectItem key={zone.id} value={zone.id}>
                        {zone.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Violation Type */}
              <div className="space-y-2">
                <Label htmlFor="violationType">Violation Type *</Label>
                <Select value={violationType} onValueChange={setViolationType}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select violation type" />
                  </SelectTrigger>
                  <SelectContent>
                    {violationTypes.map((violation) => (
                      <SelectItem key={violation.id} value={violation.id}>
                        <div className="flex items-center justify-between w-full">
                          <span>{violation.name}</span>
                          <span className="ml-4 font-medium">${violation.amount.toFixed(2)}</span>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Evidence Photo */}
              <div className="space-y-2">
                <Label>Evidence Photo *</Label>
                <div className="space-y-4">
                  {photoPreview ? (
                    <div className="relative">
                      <img
                        src={photoPreview || "/placeholder.svg"}
                        alt="Evidence"
                        className="w-full h-48 object-cover rounded-lg border"
                      />
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          setEvidencePhoto(null)
                          setPhotoPreview(null)
                          if (fileInputRef.current) {
                            fileInputRef.current.value = ""
                          }
                        }}
                        className="absolute top-2 right-2"
                      >
                        Remove
                      </Button>
                    </div>
                  ) : (
                    <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-8 text-center">
                      <Camera className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                      <p className="text-muted-foreground mb-4">Take a photo of the violation</p>
                    </div>
                  )}

                  <div className="grid grid-cols-2 gap-4">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => fileInputRef.current?.click()}
                      className="flex-1"
                    >
                      <Camera className="h-4 w-4 mr-2" />
                      Take Photo
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => fileInputRef.current?.click()}
                      className="flex-1"
                    >
                      <Upload className="h-4 w-4 mr-2" />
                      Upload Photo
                    </Button>
                  </div>

                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    capture="environment"
                    onChange={handlePhotoCapture}
                    className="hidden"
                  />
                </div>
              </div>

              {/* Notes */}
              <div className="space-y-2">
                <Label htmlFor="notes">Additional Notes</Label>
                <Textarea
                  id="notes"
                  placeholder="Enter any additional details about the violation..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  rows={3}
                />
              </div>

              {/* Summary */}
              {selectedViolation && (
                <Card className="bg-muted/50">
                  <CardContent className="pt-6">
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span>Violation Type:</span>
                        <span className="font-medium">{selectedViolation.name}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Fine Amount:</span>
                        <span className="font-semibold text-lg">${selectedViolation.amount.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Plate Number:</span>
                        <span className="font-medium font-mono">{plateNumber}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Zone:</span>
                        <span className="font-medium">{selectedZone.toUpperCase()}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}

              {error && (
                <Alert variant="destructive">
                  <AlertTriangle className="h-4 w-4" />
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              <Button
                type="submit"
                className="w-full"
                size="lg"
                disabled={isSubmitting || !plateNumber || !selectedZone || !violationType || !evidencePhoto}
              >
                {isSubmitting ? (
                  <LoadingSpinner size="sm" text="Issuing Violation..." />
                ) : (
                  <>
                    <FileText className="h-5 w-5 mr-2" />
                    Issue Violation - ${selectedViolation?.amount.toFixed(2) || "0.00"}
                  </>
                )}
              </Button>
            </form>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
