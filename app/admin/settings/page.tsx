"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { AppHeader } from "@/components/layout/app-header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { ArrowLeft, Settings, DollarSign, Clock, Save } from "lucide-react"
import type { User } from "@/lib/types"

export default function SettingsPage() {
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

  // System settings state
  const [pricingSettings, setPricingSettings] = useState({
    zoneARate: 5.0,
    zoneBRate: 3.5,
    zoneCRate: 2.0,
    expiredFine: 25.0,
    noPaymentFine: 35.0,
    invalidZoneFine: 30.0,
  })

  const [operationalSettings, setOperationalSettings] = useState({
    maxParkingDuration: 24,
    gracePeriodMinutes: 15,
    autoExpireEnabled: true,
    weekendRatesEnabled: false,
    holidayRatesEnabled: false,
  })

  const [notificationSettings, setNotificationSettings] = useState({
    emailNotifications: true,
    smsNotifications: false,
    pushNotifications: true,
    violationAlerts: true,
    paymentAlerts: true,
    systemAlerts: true,
  })

  const [securitySettings, setSecuritySettings] = useState({
    twoFactorRequired: false,
    sessionTimeout: 30,
    passwordExpiry: 90,
    loginAttempts: 5,
    auditLogging: true,
  })

  const [isSaving, setIsSaving] = useState(false)
  const [saveSuccess, setSaveSuccess] = useState(false)

  const handleLogout = () => {
    router.push("/login")
  }

  const handleSave = async () => {
    setIsSaving(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    setSaveSuccess(true)
    setIsSaving(false)

    // Hide success message after 3 seconds
    setTimeout(() => setSaveSuccess(false), 3000)
  }

  return (
    <div className="min-h-screen bg-background">
      <AppHeader user={user} title="System Settings" onLogout={handleLogout} />

      <main className="container mx-auto p-4 md:p-6 max-w-4xl">
        <div className="mb-6">
          <Button variant="ghost" onClick={() => router.back()} className="mb-4">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
        </div>

        {saveSuccess && (
          <Alert className="mb-6 border-green-500 bg-green-50">
            <Save className="h-4 w-4 text-green-600" />
            <AlertDescription className="text-green-800">Settings have been saved successfully.</AlertDescription>
          </Alert>
        )}

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Settings className="h-5 w-5" />
              System Configuration
            </CardTitle>
            <CardDescription>Configure system-wide settings for MetroPark</CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="pricing" className="space-y-4">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="pricing">Pricing</TabsTrigger>
                <TabsTrigger value="operations">Operations</TabsTrigger>
                <TabsTrigger value="notifications">Notifications</TabsTrigger>
                <TabsTrigger value="security">Security</TabsTrigger>
              </TabsList>

              <TabsContent value="pricing" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <DollarSign className="h-5 w-5" />
                      Parking Rates
                    </CardTitle>
                    <CardDescription>Set hourly parking rates for each zone</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="zoneARate">Zone A Rate ($/hour)</Label>
                        <Input
                          id="zoneARate"
                          type="number"
                          step="0.50"
                          min="0"
                          value={pricingSettings.zoneARate}
                          onChange={(e) =>
                            setPricingSettings((prev) => ({
                              ...prev,
                              zoneARate: Number.parseFloat(e.target.value) || 0,
                            }))
                          }
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="zoneBRate">Zone B Rate ($/hour)</Label>
                        <Input
                          id="zoneBRate"
                          type="number"
                          step="0.50"
                          min="0"
                          value={pricingSettings.zoneBRate}
                          onChange={(e) =>
                            setPricingSettings((prev) => ({
                              ...prev,
                              zoneBRate: Number.parseFloat(e.target.value) || 0,
                            }))
                          }
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="zoneCRate">Zone C Rate ($/hour)</Label>
                        <Input
                          id="zoneCRate"
                          type="number"
                          step="0.50"
                          min="0"
                          value={pricingSettings.zoneCRate}
                          onChange={(e) =>
                            setPricingSettings((prev) => ({
                              ...prev,
                              zoneCRate: Number.parseFloat(e.target.value) || 0,
                            }))
                          }
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Violation Fines</CardTitle>
                    <CardDescription>Set fine amounts for different violation types</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="expiredFine">Expired Parking ($)</Label>
                        <Input
                          id="expiredFine"
                          type="number"
                          step="5.00"
                          min="0"
                          value={pricingSettings.expiredFine}
                          onChange={(e) =>
                            setPricingSettings((prev) => ({
                              ...prev,
                              expiredFine: Number.parseFloat(e.target.value) || 0,
                            }))
                          }
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="noPaymentFine">No Payment ($)</Label>
                        <Input
                          id="noPaymentFine"
                          type="number"
                          step="5.00"
                          min="0"
                          value={pricingSettings.noPaymentFine}
                          onChange={(e) =>
                            setPricingSettings((prev) => ({
                              ...prev,
                              noPaymentFine: Number.parseFloat(e.target.value) || 0,
                            }))
                          }
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="invalidZoneFine">Invalid Zone ($)</Label>
                        <Input
                          id="invalidZoneFine"
                          type="number"
                          step="5.00"
                          min="0"
                          value={pricingSettings.invalidZoneFine}
                          onChange={(e) =>
                            setPricingSettings((prev) => ({
                              ...prev,
                              invalidZoneFine: Number.parseFloat(e.target.value) || 0,
                            }))
                          }
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="operations" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Clock className="h-5 w-5" />
                      Operational Settings
                    </CardTitle>
                    <CardDescription>Configure parking operation parameters</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="maxDuration">Maximum Parking Duration (hours)</Label>
                        <Input
                          id="maxDuration"
                          type="number"
                          min="1"
                          max="168"
                          value={operationalSettings.maxParkingDuration}
                          onChange={(e) =>
                            setOperationalSettings((prev) => ({
                              ...prev,
                              maxParkingDuration: Number.parseInt(e.target.value) || 24,
                            }))
                          }
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="gracePeriod">Grace Period (minutes)</Label>
                        <Input
                          id="gracePeriod"
                          type="number"
                          min="0"
                          max="60"
                          value={operationalSettings.gracePeriodMinutes}
                          onChange={(e) =>
                            setOperationalSettings((prev) => ({
                              ...prev,
                              gracePeriodMinutes: Number.parseInt(e.target.value) || 15,
                            }))
                          }
                        />
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="space-y-0.5">
                          <Label>Auto-expire sessions</Label>
                          <p className="text-sm text-muted-foreground">
                            Automatically expire parking sessions when time runs out
                          </p>
                        </div>
                        <Button
                          variant={operationalSettings.autoExpireEnabled ? "default" : "outline"}
                          size="sm"
                          onClick={() =>
                            setOperationalSettings((prev) => ({
                              ...prev,
                              autoExpireEnabled: !prev.autoExpireEnabled,
                            }))
                          }
                        >
                          {operationalSettings.autoExpireEnabled ? "Enabled" : "Disabled"}
                        </Button>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="space-y-0.5">
                          <Label>Weekend rates</Label>
                          <p className="text-sm text-muted-foreground">Apply different rates on weekends</p>
                        </div>
                        <Button
                          variant={operationalSettings.weekendRatesEnabled ? "default" : "outline"}
                          size="sm"
                          onClick={() =>
                            setOperationalSettings((prev) => ({
                              ...prev,
                              weekendRatesEnabled: !prev.weekendRatesEnabled,
                            }))
                          }
                        >
                          {operationalSettings.weekendRatesEnabled ? "Enabled" : "Disabled"}
                        </Button>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="space-y-0.5">
                          <Label>Holiday rates</Label>
                          <p className="text-sm text-muted-foreground">Apply special rates on holidays</p>
                        </div>
                        <Button
                          variant={operationalSettings.holidayRatesEnabled ? "default" : "outline"}
                          size="sm"
                          onClick={() =>
                            setOperationalSettings((prev) => ({
                              ...prev,
                              holidayRatesEnabled: !prev.holidayRatesEnabled,
                            }))
                          }
                        >
                          {operationalSettings.holidayRatesEnabled ? "Enabled" : "Disabled"}
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="notifications" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Notification Preferences</CardTitle>
                    <CardDescription>Configure system notification settings</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="space-y-0.5">
                          <Label>Email notifications</Label>
                          <p className="text-sm text-muted-foreground">Send notifications via email</p>
                        </div>
                        <Button
                          variant={notificationSettings.emailNotifications ? "default" : "outline"}
                          size="sm"
                          onClick={() =>
                            setNotificationSettings((prev) => ({
                              ...prev,
                              emailNotifications: !prev.emailNotifications,
                            }))
                          }
                        >
                          {notificationSettings.emailNotifications ? "Enabled" : "Disabled"}
                        </Button>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="space-y-0.5">
                          <Label>SMS notifications</Label>
                          <p className="text-sm text-muted-foreground">Send notifications via SMS</p>
                        </div>
                        <Button
                          variant={notificationSettings.smsNotifications ? "default" : "outline"}
                          size="sm"
                          onClick={() =>
                            setNotificationSettings((prev) => ({
                              ...prev,
                              smsNotifications: !prev.smsNotifications,
                            }))
                          }
                        >
                          {notificationSettings.smsNotifications ? "Enabled" : "Disabled"}
                        </Button>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="space-y-0.5">
                          <Label>Push notifications</Label>
                          <p className="text-sm text-muted-foreground">Send push notifications to mobile apps</p>
                        </div>
                        <Button
                          variant={notificationSettings.pushNotifications ? "default" : "outline"}
                          size="sm"
                          onClick={() =>
                            setNotificationSettings((prev) => ({
                              ...prev,
                              pushNotifications: !prev.pushNotifications,
                            }))
                          }
                        >
                          {notificationSettings.pushNotifications ? "Enabled" : "Disabled"}
                        </Button>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="space-y-0.5">
                          <Label>Violation alerts</Label>
                          <p className="text-sm text-muted-foreground">Alert when violations are issued</p>
                        </div>
                        <Button
                          variant={notificationSettings.violationAlerts ? "default" : "outline"}
                          size="sm"
                          onClick={() =>
                            setNotificationSettings((prev) => ({
                              ...prev,
                              violationAlerts: !prev.violationAlerts,
                            }))
                          }
                        >
                          {notificationSettings.violationAlerts ? "Enabled" : "Disabled"}
                        </Button>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="space-y-0.5">
                          <Label>Payment alerts</Label>
                          <p className="text-sm text-muted-foreground">Alert on payment transactions</p>
                        </div>
                        <Button
                          variant={notificationSettings.paymentAlerts ? "default" : "outline"}
                          size="sm"
                          onClick={() =>
                            setNotificationSettings((prev) => ({
                              ...prev,
                              paymentAlerts: !prev.paymentAlerts,
                            }))
                          }
                        >
                          {notificationSettings.paymentAlerts ? "Enabled" : "Disabled"}
                        </Button>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="space-y-0.5">
                          <Label>System alerts</Label>
                          <p className="text-sm text-muted-foreground">Alert on system events and errors</p>
                        </div>
                        <Button
                          variant={notificationSettings.systemAlerts ? "default" : "outline"}
                          size="sm"
                          onClick={() =>
                            setNotificationSettings((prev) => ({
                              ...prev,
                              systemAlerts: !prev.systemAlerts,
                            }))
                          }
                        >
                          {notificationSettings.systemAlerts ? "Enabled" : "Disabled"}
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="security" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Security Settings</CardTitle>
                    <CardDescription>Configure system security parameters</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="sessionTimeout">Session Timeout (minutes)</Label>
                        <Input
                          id="sessionTimeout"
                          type="number"
                          min="5"
                          max="480"
                          value={securitySettings.sessionTimeout}
                          onChange={(e) =>
                            setSecuritySettings((prev) => ({
                              ...prev,
                              sessionTimeout: Number.parseInt(e.target.value) || 30,
                            }))
                          }
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="passwordExpiry">Password Expiry (days)</Label>
                        <Input
                          id="passwordExpiry"
                          type="number"
                          min="30"
                          max="365"
                          value={securitySettings.passwordExpiry}
                          onChange={(e) =>
                            setSecuritySettings((prev) => ({
                              ...prev,
                              passwordExpiry: Number.parseInt(e.target.value) || 90,
                            }))
                          }
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="loginAttempts">Max Login Attempts</Label>
                        <Input
                          id="loginAttempts"
                          type="number"
                          min="3"
                          max="10"
                          value={securitySettings.loginAttempts}
                          onChange={(e) =>
                            setSecuritySettings((prev) => ({
                              ...prev,
                              loginAttempts: Number.parseInt(e.target.value) || 5,
                            }))
                          }
                        />
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="space-y-0.5">
                          <Label>Two-factor authentication</Label>
                          <p className="text-sm text-muted-foreground">Require 2FA for all admin accounts</p>
                        </div>
                        <Button
                          variant={securitySettings.twoFactorRequired ? "default" : "outline"}
                          size="sm"
                          onClick={() =>
                            setSecuritySettings((prev) => ({
                              ...prev,
                              twoFactorRequired: !prev.twoFactorRequired,
                            }))
                          }
                        >
                          {securitySettings.twoFactorRequired ? "Required" : "Optional"}
                        </Button>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="space-y-0.5">
                          <Label>Audit logging</Label>
                          <p className="text-sm text-muted-foreground">Log all administrative actions</p>
                        </div>
                        <Button
                          variant={securitySettings.auditLogging ? "default" : "outline"}
                          size="sm"
                          onClick={() =>
                            setSecuritySettings((prev) => ({
                              ...prev,
                              auditLogging: !prev.auditLogging,
                            }))
                          }
                        >
                          {securitySettings.auditLogging ? "Enabled" : "Disabled"}
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>

            <div className="flex justify-end pt-6 border-t">
              <Button onClick={handleSave} disabled={isSaving}>
                {isSaving ? "Saving..." : "Save Settings"}
              </Button>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
