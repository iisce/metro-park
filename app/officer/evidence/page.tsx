"use client"

import type React from "react"

import { useState } from "react"
import { AppHeader } from "@/components/layout/app-header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Camera, Upload, Search, Eye, Download, Trash2, MapPin, Clock, AlertTriangle } from "lucide-react"
import type { User } from "@/lib/types"
import { useRouter } from "next/navigation"

interface Evidence {
  id: string
  violationId: string
  plateNumber: string
  type: "photo" | "video" | "document"
  filename: string
  fileSize: number
  location: string
  timestamp: Date
  description: string
  status: "pending" | "approved" | "rejected"
}

export default function EvidencePage() {
  const router = useRouter()
  const [user] = useState<User>({
    id: "1",
    email: "officer@metropark.com",
    role: "officer",
    firstName: "Mike",
    lastName: "Rodriguez",
    createdAt: new Date(),
    updatedAt: new Date(),
  })

  const [searchQuery, setSearchQuery] = useState("")
  const [evidenceList] = useState<Evidence[]>([
    {
      id: "1",
      violationId: "VIO-001",
      plateNumber: "ABC-123",
      type: "photo",
      filename: "violation_abc123_001.jpg",
      fileSize: 2.4,
      location: "Zone A - Downtown Core",
      timestamp: new Date(Date.now() - 30 * 60 * 1000),
      description: "Vehicle parked in expired zone, no valid receipt visible",
      status: "approved",
    },
    {
      id: "2",
      violationId: "VIO-002",
      plateNumber: "XYZ-789",
      type: "photo",
      filename: "violation_xyz789_001.jpg",
      fileSize: 1.8,
      location: "Zone B - Shopping District",
      timestamp: new Date(Date.now() - 45 * 60 * 1000),
      description: "No payment receipt found, vehicle present for over 2 hours",
      status: "pending",
    },
    {
      id: "3",
      violationId: "VIO-003",
      plateNumber: "DEF-456",
      type: "video",
      filename: "violation_def456_001.mp4",
      fileSize: 15.2,
      location: "Zone A - Downtown Core",
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
      description: "Video evidence of vehicle parking without payment",
      status: "approved",
    },
    {
      id: "4",
      violationId: "VIO-004",
      plateNumber: "GHI-789",
      type: "photo",
      filename: "violation_ghi789_001.jpg",
      fileSize: 2.1,
      location: "Zone C - Residential Area",
      timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000),
      description: "Expired parking receipt, vehicle overstayed by 1 hour",
      status: "rejected",
    },
  ])

  const [newEvidence, setNewEvidence] = useState({
    plateNumber: "",
    location: "",
    description: "",
    file: null as File | null,
  })

  const handleLogout = () => {
    router.push("/login")
  }

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      setNewEvidence({ ...newEvidence, file })
    }
  }

  const handleSubmitEvidence = () => {
    if (!newEvidence.plateNumber || !newEvidence.location || !newEvidence.file) {
      alert("Please fill in all required fields and select a file")
      return
    }

    console.log("[v0] Submitting evidence:", newEvidence)
    alert("Evidence uploaded successfully!")

    // Reset form
    setNewEvidence({
      plateNumber: "",
      location: "",
      description: "",
      file: null,
    })
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "approved":
        return <Badge className="bg-green-100 text-green-800 border-green-200">Approved</Badge>
      case "pending":
        return <Badge variant="secondary">Pending Review</Badge>
      case "rejected":
        return <Badge variant="destructive">Rejected</Badge>
      default:
        return <Badge variant="outline">Unknown</Badge>
    }
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "photo":
        return <Camera className="h-4 w-4" />
      case "video":
        return <Camera className="h-4 w-4" />
      case "document":
        return <Upload className="h-4 w-4" />
      default:
        return <Upload className="h-4 w-4" />
    }
  }

  const formatFileSize = (sizeInMB: number) => {
    if (sizeInMB < 1) {
      return `${(sizeInMB * 1024).toFixed(0)} KB`
    }
    return `${sizeInMB.toFixed(1)} MB`
  }

  const formatTimestamp = (timestamp: Date) => {
    const now = new Date()
    const diff = now.getTime() - timestamp.getTime()
    const minutes = Math.floor(diff / (1000 * 60))
    const hours = Math.floor(diff / (1000 * 60 * 60))

    if (minutes < 60) {
      return `${minutes} minutes ago`
    } else if (hours < 24) {
      return `${hours} hours ago`
    } else {
      return timestamp.toLocaleDateString()
    }
  }

  const filteredEvidence = evidenceList.filter(
    (evidence) =>
      evidence.plateNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      evidence.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      evidence.description.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const pendingEvidence = filteredEvidence.filter((e) => e.status === "pending")
  const approvedEvidence = filteredEvidence.filter((e) => e.status === "approved")
  const rejectedEvidence = filteredEvidence.filter((e) => e.status === "rejected")

  return (
    <div className="min-h-screen bg-background">
      <AppHeader user={user} title="Evidence Management" onLogout={handleLogout} />

      <main className="container mx-auto p-4 md:p-6 space-y-6">
        {/* Evidence Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-2xl font-bold">{evidenceList.length}</p>
                <p className="text-sm text-muted-foreground">Total Evidence</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-2xl font-bold text-yellow-600">{pendingEvidence.length}</p>
                <p className="text-sm text-muted-foreground">Pending Review</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-2xl font-bold text-green-600">{approvedEvidence.length}</p>
                <p className="text-sm text-muted-foreground">Approved</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-2xl font-bold text-red-600">{rejectedEvidence.length}</p>
                <p className="text-sm text-muted-foreground">Rejected</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Upload New Evidence */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Upload className="h-5 w-5" />
              Upload New Evidence
            </CardTitle>
            <CardDescription>Submit photo or video evidence for violations</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="plateNumber">Plate Number *</Label>
                <Input
                  id="plateNumber"
                  value={newEvidence.plateNumber}
                  onChange={(e) => setNewEvidence({ ...newEvidence, plateNumber: e.target.value.toUpperCase() })}
                  placeholder="ABC-123"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="location">Location *</Label>
                <Input
                  id="location"
                  value={newEvidence.location}
                  onChange={(e) => setNewEvidence({ ...newEvidence, location: e.target.value })}
                  placeholder="Zone A - Downtown Core"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                value={newEvidence.description}
                onChange={(e) => setNewEvidence({ ...newEvidence, description: e.target.value })}
                placeholder="Describe the violation and circumstances..."
                className="min-h-[80px]"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="file">Evidence File *</Label>
              <Input id="file" type="file" accept="image/*,video/*" onChange={handleFileUpload} required />
              {newEvidence.file && (
                <p className="text-sm text-muted-foreground">
                  Selected: {newEvidence.file.name} ({formatFileSize(newEvidence.file.size / (1024 * 1024))})
                </p>
              )}
            </div>

            <Button onClick={handleSubmitEvidence} className="w-full">
              <Upload className="h-4 w-4 mr-2" />
              Upload Evidence
            </Button>
          </CardContent>
        </Card>

        {/* Evidence List */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <Camera className="h-5 w-5" />
                  Evidence Library
                </CardTitle>
                <CardDescription>Manage your submitted evidence files</CardDescription>
              </div>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search evidence..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 w-64"
                />
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="all" className="space-y-4">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="all">All ({filteredEvidence.length})</TabsTrigger>
                <TabsTrigger value="pending">Pending ({pendingEvidence.length})</TabsTrigger>
                <TabsTrigger value="approved">Approved ({approvedEvidence.length})</TabsTrigger>
                <TabsTrigger value="rejected">Rejected ({rejectedEvidence.length})</TabsTrigger>
              </TabsList>

              <TabsContent value="all" className="space-y-4">
                {filteredEvidence.length === 0 ? (
                  <div className="text-center py-8">
                    <Camera className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-lg font-semibold mb-2">No evidence found</h3>
                    <p className="text-muted-foreground">Try adjusting your search criteria</p>
                  </div>
                ) : (
                  filteredEvidence.map((evidence) => (
                    <Card key={evidence.id}>
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <div className="flex items-center gap-1">
                                {getTypeIcon(evidence.type)}
                                <span className="font-semibold">{evidence.plateNumber}</span>
                              </div>
                              {getStatusBadge(evidence.status)}
                              <Badge variant="outline">{evidence.violationId}</Badge>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-3">
                              <div className="space-y-1">
                                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                  <MapPin className="h-4 w-4" />
                                  <span>{evidence.location}</span>
                                </div>
                                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                  <Clock className="h-4 w-4" />
                                  <span>{formatTimestamp(evidence.timestamp)}</span>
                                </div>
                              </div>

                              <div className="space-y-1">
                                <p className="text-sm">
                                  <span className="font-medium">File:</span> {evidence.filename}
                                </p>
                                <p className="text-sm">
                                  <span className="font-medium">Size:</span> {formatFileSize(evidence.fileSize)}
                                </p>
                              </div>
                            </div>

                            {evidence.description && (
                              <div className="bg-muted/50 rounded-lg p-3 mb-3">
                                <p className="text-sm text-muted-foreground">{evidence.description}</p>
                              </div>
                            )}
                          </div>

                          <div className="ml-4 flex flex-col gap-2">
                            <Button variant="outline" size="sm">
                              <Eye className="h-4 w-4 mr-2" />
                              View
                            </Button>
                            <Button variant="outline" size="sm">
                              <Download className="h-4 w-4 mr-2" />
                              Download
                            </Button>
                            {evidence.status === "pending" && (
                              <Button variant="outline" size="sm">
                                <Trash2 className="h-4 w-4 mr-2" />
                                Delete
                              </Button>
                            )}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))
                )}
              </TabsContent>

              <TabsContent value="pending" className="space-y-4">
                {pendingEvidence.map((evidence) => (
                  <Card key={evidence.id} className="border-yellow-200 bg-yellow-50">
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <div className="flex items-center gap-1">
                              {getTypeIcon(evidence.type)}
                              <span className="font-semibold">{evidence.plateNumber}</span>
                            </div>
                            {getStatusBadge(evidence.status)}
                            <Badge variant="outline">{evidence.violationId}</Badge>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-3">
                            <div className="space-y-1">
                              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                <MapPin className="h-4 w-4" />
                                <span>{evidence.location}</span>
                              </div>
                              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                <Clock className="h-4 w-4" />
                                <span>{formatTimestamp(evidence.timestamp)}</span>
                              </div>
                            </div>

                            <div className="space-y-1">
                              <p className="text-sm">
                                <span className="font-medium">File:</span> {evidence.filename}
                              </p>
                              <p className="text-sm">
                                <span className="font-medium">Size:</span> {formatFileSize(evidence.fileSize)}
                              </p>
                            </div>
                          </div>

                          {evidence.description && (
                            <div className="bg-muted/50 rounded-lg p-3 mb-3">
                              <p className="text-sm text-muted-foreground">{evidence.description}</p>
                            </div>
                          )}
                        </div>

                        <div className="ml-4 flex flex-col gap-2">
                          <Button variant="outline" size="sm">
                            <Eye className="h-4 w-4 mr-2" />
                            View
                          </Button>
                          <Button variant="outline" size="sm">
                            <Download className="h-4 w-4 mr-2" />
                            Download
                          </Button>
                          <Button variant="outline" size="sm">
                            <Trash2 className="h-4 w-4 mr-2" />
                            Delete
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </TabsContent>

              <TabsContent value="approved" className="space-y-4">
                {approvedEvidence.map((evidence) => (
                  <Card key={evidence.id} className="border-green-200 bg-green-50">
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <div className="flex items-center gap-1">
                              {getTypeIcon(evidence.type)}
                              <span className="font-semibold">{evidence.plateNumber}</span>
                            </div>
                            {getStatusBadge(evidence.status)}
                            <Badge variant="outline">{evidence.violationId}</Badge>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-3">
                            <div className="space-y-1">
                              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                <MapPin className="h-4 w-4" />
                                <span>{evidence.location}</span>
                              </div>
                              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                <Clock className="h-4 w-4" />
                                <span>{formatTimestamp(evidence.timestamp)}</span>
                              </div>
                            </div>

                            <div className="space-y-1">
                              <p className="text-sm">
                                <span className="font-medium">File:</span> {evidence.filename}
                              </p>
                              <p className="text-sm">
                                <span className="font-medium">Size:</span> {formatFileSize(evidence.fileSize)}
                              </p>
                            </div>
                          </div>

                          {evidence.description && (
                            <div className="bg-muted/50 rounded-lg p-3 mb-3">
                              <p className="text-sm text-muted-foreground">{evidence.description}</p>
                            </div>
                          )}
                        </div>

                        <div className="ml-4 flex flex-col gap-2">
                          <Button variant="outline" size="sm">
                            <Eye className="h-4 w-4 mr-2" />
                            View
                          </Button>
                          <Button variant="outline" size="sm">
                            <Download className="h-4 w-4 mr-2" />
                            Download
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </TabsContent>

              <TabsContent value="rejected" className="space-y-4">
                {rejectedEvidence.map((evidence) => (
                  <Card key={evidence.id} className="border-red-200 bg-red-50">
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <div className="flex items-center gap-1">
                              {getTypeIcon(evidence.type)}
                              <span className="font-semibold">{evidence.plateNumber}</span>
                            </div>
                            {getStatusBadge(evidence.status)}
                            <Badge variant="outline">{evidence.violationId}</Badge>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-3">
                            <div className="space-y-1">
                              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                <MapPin className="h-4 w-4" />
                                <span>{evidence.location}</span>
                              </div>
                              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                <Clock className="h-4 w-4" />
                                <span>{formatTimestamp(evidence.timestamp)}</span>
                              </div>
                            </div>

                            <div className="space-y-1">
                              <p className="text-sm">
                                <span className="font-medium">File:</span> {evidence.filename}
                              </p>
                              <p className="text-sm">
                                <span className="font-medium">Size:</span> {formatFileSize(evidence.fileSize)}
                              </p>
                            </div>
                          </div>

                          {evidence.description && (
                            <div className="bg-muted/50 rounded-lg p-3 mb-3">
                              <p className="text-sm text-muted-foreground">{evidence.description}</p>
                            </div>
                          )}

                          <div className="bg-red-100 border border-red-200 rounded-lg p-3">
                            <div className="flex items-center gap-2 text-red-800">
                              <AlertTriangle className="h-4 w-4" />
                              <span className="font-medium">Evidence Rejected</span>
                            </div>
                            <p className="text-sm text-red-700 mt-1">
                              This evidence was rejected due to insufficient quality or missing information.
                            </p>
                          </div>
                        </div>

                        <div className="ml-4 flex flex-col gap-2">
                          <Button variant="outline" size="sm">
                            <Eye className="h-4 w-4 mr-2" />
                            View
                          </Button>
                          <Button variant="outline" size="sm">
                            <Trash2 className="h-4 w-4 mr-2" />
                            Delete
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
