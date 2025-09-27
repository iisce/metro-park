import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import { Car, ArrowLeft, Download, Share, Printer as Print, BookOpen, Clock, Users } from "lucide-react"
import Link from "next/link"

export default function CompleteDocsPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/docs" className="flex items-center space-x-2">
            <Car className="h-8 w-8 text-primary" />
            <span className="text-2xl font-bold text-primary">MetroPark Docs</span>
          </Link>
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              Download PDF
            </Button>
            <Button variant="outline" size="sm">
              <Share className="h-4 w-4 mr-2" />
              Share
            </Button>
            <Button variant="outline" size="sm">
              <Print className="h-4 w-4 mr-2" />
              Print
            </Button>
            <Link href="/docs">
              <Button variant="outline" size="sm">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Docs
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Document Header */}
          <div className="mb-12">
            <div className="flex items-center space-x-2 mb-4">
              <BookOpen className="h-6 w-6 text-primary" />
              <Badge variant="secondary">Complete Guide</Badge>
              <Badge variant="outline">v1.0</Badge>
            </div>
            <h1 className="text-4xl font-bold mb-4">MetroPark System - Complete User Guide & Training Manual</h1>
            <div className="flex items-center space-x-6 text-sm text-muted-foreground">
              <div className="flex items-center space-x-2">
                <Clock className="h-4 w-4" />
                <span>Last updated: December 2024</span>
              </div>
              <div className="flex items-center space-x-2">
                <Users className="h-4 w-4" />
                <span>All user types</span>
              </div>
            </div>
          </div>

          {/* Table of Contents */}
          <Card className="mb-12">
            <CardContent className="p-6">
              <h2 className="text-xl font-bold mb-4">Table of Contents</h2>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <h3 className="font-semibold mb-2">System Overview</h3>
                  <ul className="space-y-1 text-sm text-muted-foreground">
                    <li>
                      <Link href="#overview" className="hover:text-primary">
                        1. System Overview
                      </Link>
                    </li>
                    <li>
                      <Link href="#architecture" className="hover:text-primary">
                        2. Architecture & Technology
                      </Link>
                    </li>
                    <li>
                      <Link href="#portals" className="hover:text-primary">
                        3. User Portals
                      </Link>
                    </li>
                    <li>
                      <Link href="#public" className="hover:text-primary">
                        4. Global/Public Pages
                      </Link>
                    </li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold mb-2">User Guides</h3>
                  <ul className="space-y-1 text-sm text-muted-foreground">
                    <li>
                      <Link href="#motorist" className="hover:text-primary">
                        5. Motorist Portal
                      </Link>
                    </li>
                    <li>
                      <Link href="#agent" className="hover:text-primary">
                        6. Agent Portal
                      </Link>
                    </li>
                    <li>
                      <Link href="#officer" className="hover:text-primary">
                        7. Enforcement Portal
                      </Link>
                    </li>
                    <li>
                      <Link href="#admin" className="hover:text-primary">
                        8. Admin Portal
                      </Link>
                    </li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Technical Details</h3>
                  <ul className="space-y-1 text-sm text-muted-foreground">
                    <li>
                      <Link href="#components" className="hover:text-primary">
                        9. Shared Components
                      </Link>
                    </li>
                    <li>
                      <Link href="#workflows" className="hover:text-primary">
                        10. User Workflows
                      </Link>
                    </li>
                    <li>
                      <Link href="#technical" className="hover:text-primary">
                        11. Technical Implementation
                      </Link>
                    </li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Training</h3>
                  <ul className="space-y-1 text-sm text-muted-foreground">
                    <li>
                      <Link href="#training" className="hover:text-primary">
                        12. Training Guidelines
                      </Link>
                    </li>
                    <li>
                      <Link href="#support" className="hover:text-primary">
                        13. Support Resources
                      </Link>
                    </li>
                    <li>
                      <Link href="#appendix" className="hover:text-primary">
                        14. Appendix
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Document Content */}
          <div className="prose prose-lg max-w-none">
            <section id="overview" className="mb-12">
              <h2 className="text-3xl font-bold mb-6">System Overview</h2>
              <p className="text-lg text-muted-foreground mb-6">
                MetroPark is a comprehensive digital parking management system designed for modern municipalities. It
                provides a complete ecosystem for managing parking payments, enforcement, violations, and compliance
                through four specialized portals.
              </p>

              <Card className="mb-6">
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-4">Core Purpose</h3>
                  <ul className="space-y-2">
                    <li>
                      • <strong>Digitize parking operations</strong> from payment to enforcement
                    </li>
                    <li>
                      • <strong>Streamline compliance checking</strong> with QR code technology
                    </li>
                    <li>
                      • <strong>Provide transparent revenue tracking</strong> for municipalities
                    </li>
                    <li>
                      • <strong>Enable mobile-first enforcement</strong> for field officers
                    </li>
                    <li>
                      • <strong>Offer convenient payment options</strong> for motorists
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-4">Key Features</h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <h4 className="font-semibold mb-2">For Motorists</h4>
                      <ul className="space-y-1 text-sm">
                        <li>• Mobile parking payments</li>
                        <li>• QR code receipts</li>
                        <li>• Vehicle management</li>
                        <li>• Payment history</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">For Enforcement</h4>
                      <ul className="space-y-1 text-sm">
                        <li>• Mobile QR scanning</li>
                        <li>• Violation management</li>
                        <li>• Evidence collection</li>
                        <li>• Real-time verification</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">For Agents</h4>
                      <ul className="space-y-1 text-sm">
                        <li>• Voucher sales</li>
                        <li>• Commission tracking</li>
                        <li>• Customer management</li>
                        <li>• Sales analytics</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">For Administrators</h4>
                      <ul className="space-y-1 text-sm">
                        <li>• System oversight</li>
                        <li>• User management</li>
                        <li>• Revenue analytics</li>
                        <li>• Configuration control</li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </section>

            <Separator className="my-12" />

            <section id="architecture" className="mb-12">
              <h2 className="text-3xl font-bold mb-6">Architecture & Technology</h2>

              <Card className="mb-6">
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-4">Technical Stack</h3>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-semibold mb-2">Frontend</h4>
                      <ul className="space-y-1 text-sm">
                        <li>
                          • <strong>Framework:</strong> Next.js 15 with App Router
                        </li>
                        <li>
                          • <strong>Styling:</strong> Tailwind CSS v4
                        </li>
                        <li>
                          • <strong>Components:</strong> shadcn/ui
                        </li>
                        <li>
                          • <strong>Forms:</strong> React Hook Form + Zod
                        </li>
                        <li>
                          • <strong>State:</strong> Server Components
                        </li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">Backend</h4>
                      <ul className="space-y-1 text-sm">
                        <li>
                          • <strong>Database:</strong> Prisma ORM
                        </li>
                        <li>
                          • <strong>Authentication:</strong> Session-based
                        </li>
                        <li>
                          • <strong>Payments:</strong> PSSP-compliant
                        </li>
                        <li>
                          • <strong>Mobile:</strong> PWA capabilities
                        </li>
                        <li>
                          • <strong>Security:</strong> Role-based access
                        </li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-4">System Architecture</h3>
                  <div className="bg-muted p-4 rounded-lg font-mono text-sm">
                    <div>app/</div>
                    <div>├── page.tsx # Landing page</div>
                    <div>├── layout.tsx # Root layout</div>
                    <div>├── globals.css # Global styles</div>
                    <div>├── auth/ # Authentication pages</div>
                    <div>├── legal/ # Legal pages</div>
                    <div>├── motorist/ # Motorist portal</div>
                    <div>├── agent/ # Agent portal</div>
                    <div>├── officer/ # Enforcement portal</div>
                    <div>├── admin/ # Admin portal</div>
                    <div>└── status/ # Public status pages</div>
                    <div className="mt-4">components/</div>
                    <div>├── ui/ # shadcn/ui components</div>
                    <div>├── shared/ # Reusable components</div>
                    <div>└── layout/ # Layout components</div>
                  </div>
                </CardContent>
              </Card>
            </section>

            {/* Continue with more sections... */}
            <div className="text-center py-12">
              <p className="text-muted-foreground mb-4">
                This is a preview of the complete documentation. The full guide contains detailed information about all
                system components, user workflows, and training materials.
              </p>
              <div className="flex justify-center space-x-4">
                <Button>
                  <Download className="h-4 w-4 mr-2" />
                  Download Complete PDF
                </Button>
                <Link href="/docs">
                  <Button variant="outline">Back to Documentation Hub</Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
