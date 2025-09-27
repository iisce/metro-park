import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Car, Search, MessageCircle, Phone, Mail, ArrowLeft, HelpCircle, Book, Users, Shield } from "lucide-react"
import Link from "next/link"

export default function HelpPage() {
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
          <h1 className="text-4xl font-bold mb-4">Help Center</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Find answers to common questions and get support for MetroPark
          </p>
        </div>

        {/* Search */}
        <div className="max-w-2xl mx-auto mb-12">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Search for help articles..." className="pl-10 h-12 text-lg" />
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <Card className="text-center">
            <CardHeader>
              <MessageCircle className="h-12 w-12 text-primary mx-auto mb-4" />
              <CardTitle>Live Chat</CardTitle>
              <CardDescription>Get instant help from our support team</CardDescription>
            </CardHeader>
            <CardContent>
              <Button className="w-full">Start Chat</Button>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardHeader>
              <Phone className="h-12 w-12 text-primary mx-auto mb-4" />
              <CardTitle>Phone Support</CardTitle>
              <CardDescription>Call us for immediate assistance</CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="outline" className="w-full bg-transparent">
                Call (555) 123-4567
              </Button>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardHeader>
              <Mail className="h-12 w-12 text-primary mx-auto mb-4" />
              <CardTitle>Email Support</CardTitle>
              <CardDescription>Send us a detailed message</CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="outline" className="w-full bg-transparent">
                Send Email
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Help Categories */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <Card>
            <CardHeader>
              <Car className="h-8 w-8 text-primary mb-2" />
              <CardTitle className="text-lg">Motorist Guide</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link href="#" className="text-primary hover:underline">
                    How to pay for parking
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-primary hover:underline">
                    Managing your vehicles
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-primary hover:underline">
                    Viewing receipts
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-primary hover:underline">
                    Payment methods
                  </Link>
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <Users className="h-8 w-8 text-primary mb-2" />
              <CardTitle className="text-lg">Agent Guide</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link href="#" className="text-primary hover:underline">
                    Creating vouchers
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-primary hover:underline">
                    Commission tracking
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-primary hover:underline">
                    Customer management
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-primary hover:underline">
                    Sales reporting
                  </Link>
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <Shield className="h-8 w-8 text-primary mb-2" />
              <CardTitle className="text-lg">Officer Guide</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link href="#" className="text-primary hover:underline">
                    Scanning QR codes
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-primary hover:underline">
                    Plate verification
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-primary hover:underline">
                    Issuing violations
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-primary hover:underline">
                    Mobile app usage
                  </Link>
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <HelpCircle className="h-8 w-8 text-primary mb-2" />
              <CardTitle className="text-lg">Admin Guide</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link href="#" className="text-primary hover:underline">
                    User management
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-primary hover:underline">
                    System configuration
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-primary hover:underline">
                    Reports & analytics
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-primary hover:underline">
                    Payment processing
                  </Link>
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* Popular Articles */}
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold mb-6">Popular Articles</h2>
          <div className="space-y-4">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-semibold mb-2">How to pay for parking using the mobile app</h3>
                    <p className="text-sm text-muted-foreground mb-2">
                      Step-by-step guide to making parking payments through the MetroPark motorist portal
                    </p>
                    <Badge variant="secondary">Motorist</Badge>
                  </div>
                  <Book className="h-5 w-5 text-muted-foreground" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-semibold mb-2">Understanding QR code scanning for enforcement</h3>
                    <p className="text-sm text-muted-foreground mb-2">
                      Learn how to use the mobile scanner to verify parking compliance
                    </p>
                    <Badge variant="secondary">Officer</Badge>
                  </div>
                  <Book className="h-5 w-5 text-muted-foreground" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-semibold mb-2">Setting up voucher sales and commission tracking</h3>
                    <p className="text-sm text-muted-foreground mb-2">
                      Complete guide for parking agents to manage voucher sales and track earnings
                    </p>
                    <Badge variant="secondary">Agent</Badge>
                  </div>
                  <Book className="h-5 w-5 text-muted-foreground" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-semibold mb-2">System configuration and user management</h3>
                    <p className="text-sm text-muted-foreground mb-2">
                      Administrative guide to configuring MetroPark settings and managing users
                    </p>
                    <Badge variant="secondary">Admin</Badge>
                  </div>
                  <Book className="h-5 w-5 text-muted-foreground" />
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
