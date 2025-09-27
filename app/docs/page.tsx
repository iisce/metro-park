import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Car, ArrowLeft, Book, Users, Shield, Settings, FileText, Video, Download } from "lucide-react"
import Link from "next/link"

export default function DocsPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-2">
            <Car className="h-8 w-8 text-primary" />
            <span className="text-2xl font-bold text-primary">MetroPark</span>
          </Link>
          <Link href="/">
            <Button variant="outline" size="sm">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Home
            </Button>
          </Link>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">MetroPark Documentation</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Complete system guide and training manual for all MetroPark users
          </p>
        </div>

        {/* Quick Access Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader className="text-center">
              <Car className="h-12 w-12 text-primary mx-auto mb-4" />
              <CardTitle>Motorist Guide</CardTitle>
              <CardDescription>Complete guide for vehicle owners</CardDescription>
            </CardHeader>
            <CardContent>
              <Link href="/docs/motorist">
                <Button className="w-full">View Guide</Button>
              </Link>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader className="text-center">
              <Users className="h-12 w-12 text-primary mx-auto mb-4" />
              <CardTitle>Agent Manual</CardTitle>
              <CardDescription>Training for parking agents</CardDescription>
            </CardHeader>
            <CardContent>
              <Link href="/docs/agent">
                <Button className="w-full">View Manual</Button>
              </Link>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader className="text-center">
              <Shield className="h-12 w-12 text-primary mx-auto mb-4" />
              <CardTitle>Officer Training</CardTitle>
              <CardDescription>Enforcement procedures</CardDescription>
            </CardHeader>
            <CardContent>
              <Link href="/docs/officer">
                <Button className="w-full">View Training</Button>
              </Link>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader className="text-center">
              <Settings className="h-12 w-12 text-primary mx-auto mb-4" />
              <CardTitle>Admin Guide</CardTitle>
              <CardDescription>System administration</CardDescription>
            </CardHeader>
            <CardContent>
              <Link href="/docs/admin">
                <Button className="w-full">View Guide</Button>
              </Link>
            </CardContent>
          </Card>
        </div>

        {/* Documentation Sections */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div>
            <h2 className="text-2xl font-bold mb-6">System Documentation</h2>
            <div className="space-y-4">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <Book className="h-6 w-6 text-primary mt-1" />
                    <div className="flex-1">
                      <h3 className="font-semibold mb-2">Complete System Guide</h3>
                      <p className="text-sm text-muted-foreground mb-3">
                        Comprehensive documentation covering all aspects of the MetroPark system
                      </p>
                      <div className="flex space-x-2">
                        <Link href="/docs/complete">
                          <Button size="sm">Read Online</Button>
                        </Link>
                        <Button size="sm" variant="outline">
                          <Download className="h-4 w-4 mr-2" />
                          Download PDF
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <FileText className="h-6 w-6 text-primary mt-1" />
                    <div className="flex-1">
                      <h3 className="font-semibold mb-2">API Documentation</h3>
                      <p className="text-sm text-muted-foreground mb-3">
                        Technical documentation for developers and integrators
                      </p>
                      <Link href="/docs/api">
                        <Button size="sm">View API Docs</Button>
                      </Link>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <Video className="h-6 w-6 text-primary mt-1" />
                    <div className="flex-1">
                      <h3 className="font-semibold mb-2">Video Tutorials</h3>
                      <p className="text-sm text-muted-foreground mb-3">Step-by-step video guides for all user types</p>
                      <Link href="/docs/videos">
                        <Button size="sm">Watch Videos</Button>
                      </Link>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-bold mb-6">Quick Reference</h2>
            <div className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">System Overview</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm">
                    <li>
                      • <strong>4 User Portals:</strong> Motorist, Agent, Officer, Admin
                    </li>
                    <li>
                      • <strong>QR Code Technology:</strong> Instant verification
                    </li>
                    <li>
                      • <strong>Mobile-First Design:</strong> Optimized for field use
                    </li>
                    <li>
                      • <strong>Secure Payments:</strong> PSSP-compliant processing
                    </li>
                    <li>
                      • <strong>Real-time Analytics:</strong> Comprehensive reporting
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Key Features</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-2">
                    <Badge variant="secondary">Digital Payments</Badge>
                    <Badge variant="secondary">QR Verification</Badge>
                    <Badge variant="secondary">Mobile Enforcement</Badge>
                    <Badge variant="secondary">Commission Tracking</Badge>
                    <Badge variant="secondary">Violation Management</Badge>
                    <Badge variant="secondary">Analytics Dashboard</Badge>
                    <Badge variant="secondary">User Management</Badge>
                    <Badge variant="secondary">Receipt System</Badge>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Support Resources</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <Link href="/help" className="block text-sm text-primary hover:underline">
                      → Help Center & FAQ
                    </Link>
                    <Link href="/contact" className="block text-sm text-primary hover:underline">
                      → Contact Support
                    </Link>
                    <Link href="/docs/training" className="block text-sm text-primary hover:underline">
                      → Training Materials
                    </Link>
                    <Link href="/docs/troubleshooting" className="block text-sm text-primary hover:underline">
                      → Troubleshooting Guide
                    </Link>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>

        {/* Recent Updates */}
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold mb-6">Recent Updates</h2>
          <div className="space-y-4">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-semibold mb-2">Documentation v1.0 Released</h3>
                    <p className="text-sm text-muted-foreground mb-2">
                      Complete system documentation with training materials for all user types
                    </p>
                    <Badge variant="outline">December 2024</Badge>
                  </div>
                  <Badge variant="secondary">New</Badge>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-semibold mb-2">Mobile Enforcement Features</h3>
                    <p className="text-sm text-muted-foreground mb-2">
                      Enhanced mobile scanning and violation management for field officers
                    </p>
                    <Badge variant="outline">December 2024</Badge>
                  </div>
                  <Badge variant="secondary">Updated</Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
