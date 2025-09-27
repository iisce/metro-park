"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { AppHeader } from "@/components/layout/app-header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Settings, DollarSign, MapPin, Shield, Bell, Save, RotateCcw } from "lucide-react"
import type { User } from "@/lib/types"
import { toast } from "sonner"

interface SystemConfig {
  pricing: {
    baseRate: number
    hourlyRate: number
    dailyRate: number
    weeklyRate: number
    monthlyRate: number
  }
  zones: {
    zoneA: { name: string; rate: number; maxDuration: number }
    zoneB: { name: string; rate: number; maxDuration: number }
    zoneC: { name: string; rate: number; maxDuration: number }
    zoneD: { name: string; rate: number; maxDuration: number }
  }
  commissions: {
    agentRate: number
    bonusThreshold: number
    bonusRate: number
  }
  enforcement: {
    gracePeriod: number
    violationFee: number
    maxViolationFee: number
    autoIssue: boolean
  }
  notifications: {
    emailEnabled: boolean
    smsEnabled: boolean
    pushEnabled: boolean
    reminderHours: number
  }
  system: {
    maintenanceMode: boolean
    maxSessions: number
    sessionTimeout: number
    backupFrequency: string
  }
}

export default function ConfigPage() {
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

  const [config, setConfig] = useState<SystemConfig>({
    pricing: {
      baseRate: 2.5,
      hourlyRate: 2.5,
      dailyRate: 15.0,
      weeklyRate: 75.0,
      monthlyRate: 250.0,
    },
    zones: {
      zoneA: { name: "Downtown Core", rate: 3.0, maxDuration: 4 },
      zoneB: { name: "Shopping District", rate: 2.5, maxDuration: 8 },
      zoneC: { name: "Residential Area", rate: 1.5, maxDuration: 24 },
      zoneD: { name: "Business District", rate: 2.0, maxDuration: 12 },
    },
    commissions: {
      agentRate: 10,
      bonusThreshold: 1000,
      bonusRate: 15,
    },
    enforcement: {
      gracePeriod: 15,
      violationFee: 25.0,
      maxViolationFee: 100.0,
      autoIssue: true,
    },
    notifications: {
      emailEnabled: true,
      smsEnabled: false,
      pushEnabled: true,
      reminderHours: 2,
    },
    system: {
      maintenanceMode: false,
      maxSessions: 10000,
      sessionTimeout: 30,
      backupFrequency: "daily",
    },
  })

  const [hasChanges, setHasChanges] = useState(false)

  const handleLogout = () => {
    router.push("/login")
  }

  const updateConfig = (section: keyof SystemConfig, field: string, value: any) => {
    setConfig((prev) => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value,
      },
    }))
    setHasChanges(true)
  }

  const updateZoneConfig = (zone: keyof SystemConfig["zones"], field: string, value: any) => {
    setConfig((prev) => ({
      ...prev,
      zones: {
        ...prev.zones,
        [zone]: {
          ...prev.zones[zone],
          [field]: value,
        },
      },
    }))
    setHasChanges(true)
  }

  const handleSave = () => {
    // Simulate API call
    setTimeout(() => {
      toast.success("Configuration saved successfully")
      setHasChanges(false)
    }, 1000)
  }

  const handleReset = () => {
    // Reset to default values
    setConfig({
      pricing: {
        baseRate: 2.5,
        hourlyRate: 2.5,
        dailyRate: 15.0,
        weeklyRate: 75.0,
        monthlyRate: 250.0,
      },
      zones: {
        zoneA: { name: "Downtown Core", rate: 3.0, maxDuration: 4 },
        zoneB: { name: "Shopping District", rate: 2.5, maxDuration: 8 },
        zoneC: { name: "Residential Area", rate: 1.5, maxDuration: 24 },
        zoneD: { name: "Business District", rate: 2.0, maxDuration: 12 },
      },
      commissions: {
        agentRate: 10,
        bonusThreshold: 1000,
        bonusRate: 15,
      },
      enforcement: {
        gracePeriod: 15,
        violationFee: 25.0,
        maxViolationFee: 100.0,
        autoIssue: true,
      },
      notifications: {
        emailEnabled: true,
        smsEnabled: false,
        pushEnabled: true,
        reminderHours: 2,
      },
      system: {
        maintenanceMode: false,
        maxSessions: 10000,
        sessionTimeout: 30,
        backupFrequency: "daily",
      },
    })
    setHasChanges(false)
    toast.success("Configuration reset to defaults")
  }

  return (
    <div className="min-h-screen bg-background">
      <AppHeader user={user} title="System Configuration" onLogout={handleLogout} />

      <main className="container mx-auto p-4 md:p-6 space-y-6">
        {/* Configuration Header */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <Settings className="h-5 w-5" />
                  System Configuration
                </CardTitle>
                <CardDescription>Configure system settings, pricing, and operational parameters</CardDescription>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" onClick={handleReset} disabled={!hasChanges}>
                  <RotateCcw className="h-4 w-4 mr-2" />
                  Reset
                </Button>
                <Button onClick={handleSave} disabled={!hasChanges}>
                  <Save className="h-4 w-4 mr-2" />
                  Save Changes
                </Button>
              </div>
            </div>
          </CardHeader>
        </Card>

        {/* Configuration Tabs */}
        <Tabs defaultValue="pricing" className="space-y-4">
          <TabsList className="grid w-full grid-cols-6">
            <TabsTrigger value="pricing">Pricing</TabsTrigger>
            <TabsTrigger value="zones">Zones</TabsTrigger>
            <TabsTrigger value="commissions">Commissions</TabsTrigger>
            <TabsTrigger value="enforcement">Enforcement</TabsTrigger>
            <TabsTrigger value="notifications">Notifications</TabsTrigger>
            <TabsTrigger value="system">System</TabsTrigger>
          </TabsList>

          <TabsContent value="pricing" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <DollarSign className="h-5 w-5" />
                  Pricing Configuration
                </CardTitle>
                <CardDescription>Set base rates and pricing tiers for parking sessions</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="baseRate">Base Rate (per hour)</Label>
                      <div className="flex items-center gap-2">
                        <span className="text-sm">$</span>
                        <Input
                          id="baseRate"
                          type="number"
                          step="0.25"
                          value={config.pricing.baseRate}
                          onChange={(e) => updateConfig("pricing", "baseRate", Number.parseFloat(e.target.value))}
                        />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="hourlyRate">Hourly Rate</Label>
                      <div className="flex items-center gap-2">
                        <span className="text-sm">$</span>
                        <Input
                          id="hourlyRate"
                          type="number"
                          step="0.25"
                          value={config.pricing.hourlyRate}
                          onChange={(e) => updateConfig("pricing", "hourlyRate", Number.parseFloat(e.target.value))}
                        />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="dailyRate">Daily Rate</Label>
                      <div className="flex items-center gap-2">
                        <span className="text-sm">$</span>
                        <Input
                          id="dailyRate"
                          type="number"
                          step="1.00"
                          value={config.pricing.dailyRate}
                          onChange={(e) => updateConfig("pricing", "dailyRate", Number.parseFloat(e.target.value))}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="weeklyRate">Weekly Rate</Label>
                      <div className="flex items-center gap-2">
                        <span className="text-sm">$</span>
                        <Input
                          id="weeklyRate"
                          type="number"
                          step="5.00"
                          value={config.pricing.weeklyRate}
                          onChange={(e) => updateConfig("pricing", "weeklyRate", Number.parseFloat(e.target.value))}
                        />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="monthlyRate">Monthly Rate</Label>
                      <div className="flex items-center gap-2">
                        <span className="text-sm">$</span>
                        <Input
                          id="monthlyRate"
                          type="number"
                          step="10.00"
                          value={config.pricing.monthlyRate}
                          onChange={(e) => updateConfig("pricing", "monthlyRate", Number.parseFloat(e.target.value))}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-4 border rounded-lg bg-muted/50">
                  <h4 className="font-medium mb-2">Pricing Preview</h4>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                    <div>1 hour: ${config.pricing.hourlyRate.toFixed(2)}</div>
                    <div>1 day: ${config.pricing.dailyRate.toFixed(2)}</div>
                    <div>1 week: ${config.pricing.weeklyRate.toFixed(2)}</div>
                    <div>1 month: ${config.pricing.monthlyRate.toFixed(2)}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="zones" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="h-5 w-5" />
                  Zone Configuration
                </CardTitle>
                <CardDescription>Configure parking zones, rates, and duration limits</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {Object.entries(config.zones).map(([zoneKey, zone]) => (
                  <Card key={zoneKey}>
                    <CardContent className="p-4">
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                          <Label htmlFor={`${zoneKey}-name`}>Zone Name</Label>
                          <Input
                            id={`${zoneKey}-name`}
                            value={zone.name}
                            onChange={(e) =>
                              updateZoneConfig(zoneKey as keyof SystemConfig["zones"], "name", e.target.value)
                            }
                          />
                        </div>

                        <div>
                          <Label htmlFor={`${zoneKey}-rate`}>Hourly Rate</Label>
                          <div className="flex items-center gap-2">
                            <span className="text-sm">$</span>
                            <Input
                              id={`${zoneKey}-rate`}
                              type="number"
                              step="0.25"
                              value={zone.rate}
                              onChange={(e) =>
                                updateZoneConfig(
                                  zoneKey as keyof SystemConfig["zones"],
                                  "rate",
                                  Number.parseFloat(e.target.value),
                                )
                              }
                            />
                          </div>
                        </div>

                        <div>
                          <Label htmlFor={`${zoneKey}-duration`}>Max Duration (hours)</Label>
                          <Input
                            id={`${zoneKey}-duration`}
                            type="number"
                            value={zone.maxDuration}
                            onChange={(e) =>
                              updateZoneConfig(
                                zoneKey as keyof SystemConfig["zones"],
                                "maxDuration",
                                Number.parseInt(e.target.value),
                              )
                            }
                          />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="commissions" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <DollarSign className="h-5 w-5" />
                  Commission Configuration
                </CardTitle>
                <CardDescription>Set agent commission rates and bonus structures</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <Label htmlFor="agentRate">Agent Commission Rate (%)</Label>
                    <Input
                      id="agentRate"
                      type="number"
                      min="0"
                      max="50"
                      value={config.commissions.agentRate}
                      onChange={(e) => updateConfig("commissions", "agentRate", Number.parseInt(e.target.value))}
                    />
                    <p className="text-sm text-muted-foreground mt-1">Standard commission percentage for all sales</p>
                  </div>

                  <div>
                    <Label htmlFor="bonusThreshold">Bonus Threshold ($)</Label>
                    <Input
                      id="bonusThreshold"
                      type="number"
                      step="100"
                      value={config.commissions.bonusThreshold}
                      onChange={(e) => updateConfig("commissions", "bonusThreshold", Number.parseInt(e.target.value))}
                    />
                    <p className="text-sm text-muted-foreground mt-1">Monthly sales threshold for bonus rate</p>
                  </div>

                  <div>
                    <Label htmlFor="bonusRate">Bonus Commission Rate (%)</Label>
                    <Input
                      id="bonusRate"
                      type="number"
                      min="0"
                      max="50"
                      value={config.commissions.bonusRate}
                      onChange={(e) => updateConfig("commissions", "bonusRate", Number.parseInt(e.target.value))}
                    />
                    <p className="text-sm text-muted-foreground mt-1">Enhanced rate for sales above threshold</p>
                  </div>
                </div>

                <div className="p-4 border rounded-lg bg-muted/50">
                  <h4 className="font-medium mb-2">Commission Structure</h4>
                  <div className="space-y-2 text-sm">
                    <div>Standard Rate: {config.commissions.agentRate}% on all sales</div>
                    <div>
                      Bonus Rate: {config.commissions.bonusRate}% on sales above ${config.commissions.bonusThreshold}
                      /month
                    </div>
                    <div className="text-muted-foreground">
                      Example: Agent with $1,500 monthly sales earns {config.commissions.agentRate}% on first $1,000 +{" "}
                      {config.commissions.bonusRate}% on remaining $500
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="enforcement" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5" />
                  Enforcement Configuration
                </CardTitle>
                <CardDescription>Configure violation detection and penalty settings</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="gracePeriod">Grace Period (minutes)</Label>
                      <Input
                        id="gracePeriod"
                        type="number"
                        min="0"
                        max="60"
                        value={config.enforcement.gracePeriod}
                        onChange={(e) => updateConfig("enforcement", "gracePeriod", Number.parseInt(e.target.value))}
                      />
                      <p className="text-sm text-muted-foreground mt-1">Time buffer before violation is issued</p>
                    </div>

                    <div>
                      <Label htmlFor="violationFee">Standard Violation Fee ($)</Label>
                      <Input
                        id="violationFee"
                        type="number"
                        step="5.00"
                        value={config.enforcement.violationFee}
                        onChange={(e) => updateConfig("enforcement", "violationFee", Number.parseFloat(e.target.value))}
                      />
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="maxViolationFee">Maximum Violation Fee ($)</Label>
                      <Input
                        id="maxViolationFee"
                        type="number"
                        step="10.00"
                        value={config.enforcement.maxViolationFee}
                        onChange={(e) =>
                          updateConfig("enforcement", "maxViolationFee", Number.parseFloat(e.target.value))
                        }
                      />
                    </div>

                    <div className="flex items-center space-x-2">
                      <Switch
                        id="autoIssue"
                        checked={config.enforcement.autoIssue}
                        onCheckedChange={(checked) => updateConfig("enforcement", "autoIssue", checked)}
                      />
                      <Label htmlFor="autoIssue">Auto-issue violations</Label>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Automatically issue violations when grace period expires
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="notifications" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bell className="h-5 w-5" />
                  Notification Configuration
                </CardTitle>
                <CardDescription>Configure notification channels and timing</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h4 className="font-medium">Notification Channels</h4>

                    <div className="flex items-center space-x-2">
                      <Switch
                        id="emailEnabled"
                        checked={config.notifications.emailEnabled}
                        onCheckedChange={(checked) => updateConfig("notifications", "emailEnabled", checked)}
                      />
                      <Label htmlFor="emailEnabled">Email Notifications</Label>
                    </div>

                    <div className="flex items-center space-x-2">
                      <Switch
                        id="smsEnabled"
                        checked={config.notifications.smsEnabled}
                        onCheckedChange={(checked) => updateConfig("notifications", "smsEnabled", checked)}
                      />
                      <Label htmlFor="smsEnabled">SMS Notifications</Label>
                    </div>

                    <div className="flex items-center space-x-2">
                      <Switch
                        id="pushEnabled"
                        checked={config.notifications.pushEnabled}
                        onCheckedChange={(checked) => updateConfig("notifications", "pushEnabled", checked)}
                      />
                      <Label htmlFor="pushEnabled">Push Notifications</Label>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h4 className="font-medium">Timing Settings</h4>

                    <div>
                      <Label htmlFor="reminderHours">Expiry Reminder (hours before)</Label>
                      <Input
                        id="reminderHours"
                        type="number"
                        min="0"
                        max="24"
                        value={config.notifications.reminderHours}
                        onChange={(e) =>
                          updateConfig("notifications", "reminderHours", Number.parseInt(e.target.value))
                        }
                      />
                      <p className="text-sm text-muted-foreground mt-1">Send reminder before parking expires</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="system" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Settings className="h-5 w-5" />
                  System Configuration
                </CardTitle>
                <CardDescription>Configure system-wide settings and maintenance options</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="flex items-center space-x-2">
                      <Switch
                        id="maintenanceMode"
                        checked={config.system.maintenanceMode}
                        onCheckedChange={(checked) => updateConfig("system", "maintenanceMode", checked)}
                      />
                      <Label htmlFor="maintenanceMode">Maintenance Mode</Label>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Temporarily disable new parking sessions for system maintenance
                    </p>

                    <div>
                      <Label htmlFor="maxSessions">Maximum Active Sessions</Label>
                      <Input
                        id="maxSessions"
                        type="number"
                        min="1000"
                        max="50000"
                        step="1000"
                        value={config.system.maxSessions}
                        onChange={(e) => updateConfig("system", "maxSessions", Number.parseInt(e.target.value))}
                      />
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="sessionTimeout">Session Timeout (minutes)</Label>
                      <Input
                        id="sessionTimeout"
                        type="number"
                        min="5"
                        max="120"
                        value={config.system.sessionTimeout}
                        onChange={(e) => updateConfig("system", "sessionTimeout", Number.parseInt(e.target.value))}
                      />
                    </div>

                    <div>
                      <Label htmlFor="backupFrequency">Backup Frequency</Label>
                      <Select
                        value={config.system.backupFrequency}
                        onValueChange={(value) => updateConfig("system", "backupFrequency", value)}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="hourly">Hourly</SelectItem>
                          <SelectItem value="daily">Daily</SelectItem>
                          <SelectItem value="weekly">Weekly</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
