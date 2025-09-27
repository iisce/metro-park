import { Button } from '@/components/ui/button';
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
	Car,
	Shield,
	Users,
	Smartphone,
	QrCode,
	CreditCard,
} from 'lucide-react';
import Link from 'next/link';

export default function LandingPage() {
	return (
		<div className='min-h-screen bg-background'>
			{/* Header */}
			<header className='border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60'>
				<div className='container mx-auto px-4 py-4 flex items-center justify-between'>
					<div className='flex items-center space-x-2'>
						<Car className='h-8 w-8 text-primary' />
						<span className='text-2xl font-bold text-primary'>
							MetroPark
						</span>
					</div>
					<div className='flex items-center space-x-4'>
						<Link href='/login'>
							<Button variant='outline'>Sign In</Button>
						</Link>
						<Link href='/register'>
							<Button>Get Started</Button>
						</Link>
					</div>
				</div>
			</header>

			{/* Hero Section */}
			<section className='py-20 px-4'>
				<div className='container mx-auto text-center'>
					<Badge
						variant='secondary'
						className='mb-4'
					>
						Smart Parking Management
					</Badge>
					<h1 className='text-4xl md:text-6xl font-bold text-balance mb-6'>
						Streamline Your City&apos;s{' '}
						<span className='text-primary'>Parking System</span>
					</h1>
					<p className='text-xl text-muted-foreground text-balance mb-8 max-w-2xl mx-auto'>
						Complete digital parking solution for municipalities,
						enforcement officers, agents, and motorists. Manage
						parking payments, violations, and compliance all in one
						platform.
					</p>
					<div className='flex flex-col sm:flex-row gap-4 justify-center'>
						<Link href='/register'>
							<Button
								size='lg'
								className='w-full sm:w-auto'
							>
								Start Free Trial
							</Button>
						</Link>
						<Link href='/demo'>
							<Button
								variant='outline'
								size='lg'
								className='w-full sm:w-auto bg-transparent'
							>
								View Demo
							</Button>
						</Link>
					</div>
				</div>
			</section>

			{/* Features Section */}
			<section className='py-20 px-4 bg-muted/50'>
				<div className='container mx-auto'>
					<div className='text-center mb-16'>
						<h2 className='text-3xl md:text-4xl font-bold mb-4'>
							Everything You Need for Modern Parking Management
						</h2>
						<p className='text-xl text-muted-foreground max-w-2xl mx-auto'>
							Four specialized portals designed for different user
							roles in your parking ecosystem
						</p>
					</div>

					<div className='grid md:grid-cols-2 lg:grid-cols-4 gap-6'>
						<Card>
							<CardHeader>
								<Car className='h-12 w-12 text-primary mb-4' />
								<CardTitle>Motorist Portal</CardTitle>
								<CardDescription>
									Easy parking payments, receipt management,
									and vehicle registration
								</CardDescription>
							</CardHeader>
							<CardContent>
								<ul className='text-sm text-muted-foreground space-y-2'>
									<li>• Quick parking payments</li>
									<li>• Digital receipts with QR codes</li>
									<li>• Vehicle management</li>
									<li>• Payment history</li>
								</ul>
							</CardContent>
						</Card>

						<Card>
							<CardHeader>
								<Users className='h-12 w-12 text-primary mb-4' />
								<CardTitle>Agent Portal</CardTitle>
								<CardDescription>
									Voucher sales management with commission
									tracking
								</CardDescription>
							</CardHeader>
							<CardContent>
								<ul className='text-sm text-muted-foreground space-y-2'>
									<li>• Voucher creation & sales</li>
									<li>• Commission tracking</li>
									<li>• Customer management</li>
									<li>• Sales analytics</li>
								</ul>
							</CardContent>
						</Card>

						<Card>
							<CardHeader>
								<Shield className='h-12 w-12 text-primary mb-4' />
								<CardTitle>Enforcement Portal</CardTitle>
								<CardDescription>
									Mobile-first compliance checking and
									violation management
								</CardDescription>
							</CardHeader>
							<CardContent>
								<ul className='text-sm text-muted-foreground space-y-2'>
									<li>• QR code scanning</li>
									<li>• Plate verification</li>
									<li>• Violation issuance</li>
									<li>• Photo evidence</li>
								</ul>
							</CardContent>
						</Card>

						<Card>
							<CardHeader>
								<Smartphone className='h-12 w-12 text-primary mb-4' />
								<CardTitle>Admin Portal</CardTitle>
								<CardDescription>
									Complete system oversight and management
									tools
								</CardDescription>
							</CardHeader>
							<CardContent>
								<ul className='text-sm text-muted-foreground space-y-2'>
									<li>• User management</li>
									<li>• Payment processing</li>
									<li>• Analytics & reports</li>
									<li>• System configuration</li>
								</ul>
							</CardContent>
						</Card>
					</div>
				</div>
			</section>

			{/* Technology Section */}
			<section className='py-20 px-4'>
				<div className='container mx-auto'>
					<div className='text-center mb-16'>
						<h2 className='text-3xl md:text-4xl font-bold mb-4'>
							Built with Modern Technology
						</h2>
						<p className='text-xl text-muted-foreground max-w-2xl mx-auto'>
							Secure, scalable, and user-friendly parking
							management platform
						</p>
					</div>

					<div className='grid md:grid-cols-3 gap-8'>
						<div className='text-center'>
							<QrCode className='h-16 w-16 text-primary mx-auto mb-4' />
							<h3 className='text-xl font-semibold mb-2'>
								QR Code Integration
							</h3>
							<p className='text-muted-foreground'>
								Instant verification with secure QR codes for
								receipts and compliance checking
							</p>
						</div>

						<div className='text-center'>
							<CreditCard className='h-16 w-16 text-primary mx-auto mb-4' />
							<h3 className='text-xl font-semibold mb-2'>
								Secure Payments
							</h3>
							<p className='text-muted-foreground'>
								PSSP-compliant payment processing with multiple
								payment methods
							</p>
						</div>

						<div className='text-center'>
							<Smartphone className='h-16 w-16 text-primary mx-auto mb-4' />
							<h3 className='text-xl font-semibold mb-2'>
								Mobile-First Design
							</h3>
							<p className='text-muted-foreground'>
								Optimized for field officers and on-the-go
								parking management
							</p>
						</div>
					</div>
				</div>
			</section>

			{/* Footer */}
			<footer className='border-t bg-muted/50 py-12 px-4'>
				<div className='container mx-auto'>
					<div className='grid md:grid-cols-4 gap-8'>
						<div>
							<div className='flex items-center space-x-2 mb-4'>
								<Car className='h-6 w-6 text-primary' />
								<span className='text-lg font-bold'>
									MetroPark
								</span>
							</div>
							<p className='text-sm text-muted-foreground'>
								Modern parking management for smart cities
							</p>
						</div>

						<div>
							<h4 className='font-semibold mb-4'>Product</h4>
							<ul className='space-y-2 text-sm text-muted-foreground'>
								<li>
									<Link href='/features'>Features</Link>
								</li>
								<li>
									<Link href='/pricing'>Pricing</Link>
								</li>
								<li>
									<Link href='/demo'>Demo</Link>
								</li>
							</ul>
						</div>

						<div>
							<h4 className='font-semibold mb-4'>Support</h4>
							<ul className='space-y-2 text-sm text-muted-foreground'>
								<li>
									<Link href='/help'>Help Center</Link>
								</li>
								<li>
									<Link href='/contact'>Contact</Link>
								</li>
								<li>
									<Link href='/status'>System Status</Link>
								</li>
							</ul>
						</div>

						<div>
							<h4 className='font-semibold mb-4'>Legal</h4>
							<ul className='space-y-2 text-sm text-muted-foreground'>
								<li>
									<Link href='/privacy'>Privacy Policy</Link>
								</li>
								<li>
									<Link href='/terms'>Terms of Service</Link>
								</li>
								<li>
									<Link href='/security'>Security</Link>
								</li>
							</ul>
						</div>
					</div>

					<div className='border-t mt-8 pt-8 text-center text-sm text-muted-foreground'>
						<p>&copy; 2024 MetroPark. All rights reserved.</p>
					</div>
				</div>
			</footer>
		</div>
	);
}
