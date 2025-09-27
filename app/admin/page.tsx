'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { AppHeader } from '@/components/layout/app-header';
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
	DollarSign,
	Users,
	Car,
	AlertTriangle,
	Calendar,
	Settings,
	BarChart3,
	UserCheck,
	Shield,
} from 'lucide-react';
import type { User } from '@/lib/types';

export default function AdminDashboard() {
	const router = useRouter();
	const [user] = useState<User>({
		id: '1',
		email: 'admin@metropark.com',
		role: 'admin',
		firstName: 'Jennifer',
		lastName: 'Chen',
		createdAt: new Date(),
		updatedAt: new Date(),
	});

	// Mock dashboard data
	const [dashboardData] = useState({
		revenue: {
			today: 1250.0,
			week: 8750.0,
			month: 35200.0,
			year: 425000.0,
		},
		users: {
			total: 2847,
			motorists: 2650,
			agents: 15,
			officers: 12,
			newThisWeek: 47,
		},
		parking: {
			activeSessions: 156,
			totalSessions: 12847,
			averageSessionValue: 12.5,
			complianceRate: 87.5,
		},
		violations: {
			pending: 23,
			paid: 145,
			disputed: 8,
			totalAmount: 4250.0,
		},
	});

	const [recentActivity] = useState([
		{
			type: 'payment',
			description: 'Payment received - ABC-123',
			amount: 15.0,
			time: '2 min ago',
		},
		{
			type: 'violation',
			description: 'Violation issued - XYZ-789',
			amount: 25.0,
			time: '5 min ago',
		},
		{
			type: 'agent',
			description: 'New agent registered - Sarah Johnson',
			amount: 0,
			time: '12 min ago',
		},
		{
			type: 'payment',
			description: 'Payment received - DEF-456',
			amount: 20.0,
			time: '18 min ago',
		},
	]);

	const handleLogout = () => {
		router.push('/login');
	};

	const getActivityIcon = (type: string) => {
		switch (type) {
			case 'payment':
				return <DollarSign className='h-4 w-4 text-green-600' />;
			case 'violation':
				return <AlertTriangle className='h-4 w-4 text-red-600' />;
			case 'agent':
				return <Users className='h-4 w-4 text-blue-600' />;
			default:
				return <Car className='h-4 w-4 text-gray-600' />;
		}
	};

	return (
		<div className='min-h-screen bg-background'>
			<AppHeader
				user={user}
				title='Admin Dashboard'
				onLogout={handleLogout}
			/>

			<main className='container mx-auto p-4 md:p-6 space-y-6'>
				{/* Key Metrics */}
				<div className='grid grid-cols-2 md:grid-cols-4 gap-4'>
					<Card>
						<CardContent className='pt-6'>
							<div className='flex items-center justify-between'>
								<div>
									<p className='text-2xl font-bold'>
										$
										{dashboardData.revenue.today.toFixed(0)}
									</p>
									<p className='text-sm text-muted-foreground'>
										Today&apos;s Revenue
									</p>
								</div>
								<DollarSign className='h-8 w-8 text-muted-foreground' />
							</div>
						</CardContent>
					</Card>

					<Card>
						<CardContent className='pt-6'>
							<div className='flex items-center justify-between'>
								<div>
									<p className='text-2xl font-bold'>
										{dashboardData.users.total.toLocaleString()}
									</p>
									<p className='text-sm text-muted-foreground'>
										Total Users
									</p>
								</div>
								<Users className='h-8 w-8 text-muted-foreground' />
							</div>
						</CardContent>
					</Card>

					<Card>
						<CardContent className='pt-6'>
							<div className='flex items-center justify-between'>
								<div>
									<p className='text-2xl font-bold'>
										{dashboardData.parking.activeSessions}
									</p>
									<p className='text-sm text-muted-foreground'>
										Active Sessions
									</p>
								</div>
								<Car className='h-8 w-8 text-muted-foreground' />
							</div>
						</CardContent>
					</Card>

					<Card>
						<CardContent className='pt-6'>
							<div className='flex items-center justify-between'>
								<div>
									<p className='text-2xl font-bold'>
										{dashboardData.parking.complianceRate}%
									</p>
									<p className='text-sm text-muted-foreground'>
										Compliance Rate
									</p>
								</div>
								<Shield className='h-8 w-8 text-muted-foreground' />
							</div>
						</CardContent>
					</Card>
				</div>

				{/* Quick Actions */}
				<div className='grid grid-cols-2 md:grid-cols-4 gap-4'>
					<Button
						onClick={() => router.push('/admin/users')}
						variant='outline'
						className='h-20 flex-col gap-2'
					>
						<Users className='h-6 w-6' />
						<span className='text-sm'>Manage Users</span>
					</Button>

					<Button
						onClick={() => router.push('/admin/payments')}
						variant='outline'
						className='h-20 flex-col gap-2'
					>
						<DollarSign className='h-6 w-6' />
						<span className='text-sm'>Payments</span>
					</Button>

					<Button
						onClick={() => router.push('/admin/agents')}
						variant='outline'
						className='h-20 flex-col gap-2'
					>
						<UserCheck className='h-6 w-6' />
						<span className='text-sm'>Agents</span>
					</Button>

					<Button
						onClick={() => router.push('/admin/settings')}
						variant='outline'
						className='h-20 flex-col gap-2'
					>
						<Settings className='h-6 w-6' />
						<span className='text-sm'>Settings</span>
					</Button>
				</div>

				{/* Main Content Tabs */}
				<Tabs
					defaultValue='overview'
					className='space-y-4'
				>
					<TabsList className='grid w-full grid-cols-4'>
						<TabsTrigger value='overview'>Overview</TabsTrigger>
						<TabsTrigger value='revenue'>Revenue</TabsTrigger>
						<TabsTrigger value='users'>Users</TabsTrigger>
						<TabsTrigger value='violations'>Violations</TabsTrigger>
					</TabsList>

					<TabsContent
						value='overview'
						className='space-y-4'
					>
						<div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
							{/* Recent Activity */}
							<Card>
								<CardHeader>
									<CardTitle className='flex items-center gap-2'>
										<Calendar className='h-5 w-5' />
										Recent Activity
									</CardTitle>
									<CardDescription>
										Latest system activities
									</CardDescription>
								</CardHeader>
								<CardContent>
									<div className='space-y-4'>
										{recentActivity.map(
											(activity, index) => (
												<div
													key={index}
													className='flex items-center justify-between p-3 border rounded-lg'
												>
													<div className='flex items-center gap-3'>
														{getActivityIcon(
															activity.type
														)}
														<div>
															<p className='text-sm font-medium'>
																{
																	activity.description
																}
															</p>
															<p className='text-xs text-muted-foreground'>
																{activity.time}
															</p>
														</div>
													</div>
													{activity.amount > 0 && (
														<span className='font-medium'>
															$
															{activity.amount.toFixed(
																2
															)}
														</span>
													)}
												</div>
											)
										)}
									</div>
								</CardContent>
							</Card>

							{/* System Health */}
							<Card>
								<CardHeader>
									<CardTitle className='flex items-center gap-2'>
										<BarChart3 className='h-5 w-5' />
										System Health
									</CardTitle>
									<CardDescription>
										Key performance indicators
									</CardDescription>
								</CardHeader>
								<CardContent>
									<div className='space-y-4'>
										<div className='flex items-center justify-between p-3 border rounded-lg'>
											<span className='text-sm'>
												Payment Success Rate
											</span>
											<Badge variant='default'>
												98.5%
											</Badge>
										</div>
										<div className='flex items-center justify-between p-3 border rounded-lg'>
											<span className='text-sm'>
												Average Response Time
											</span>
											<Badge variant='default'>
												245ms
											</Badge>
										</div>
										<div className='flex items-center justify-between p-3 border rounded-lg'>
											<span className='text-sm'>
												System Uptime
											</span>
											<Badge variant='default'>
												99.9%
											</Badge>
										</div>
										<div className='flex items-center justify-between p-3 border rounded-lg'>
											<span className='text-sm'>
												Active Agents
											</span>
											<Badge variant='default'>
												{dashboardData.users.agents}
											</Badge>
										</div>
									</div>
								</CardContent>
							</Card>
						</div>
					</TabsContent>

					<TabsContent
						value='revenue'
						className='space-y-4'
					>
						<div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
							<Card>
								<CardHeader>
									<CardTitle>Revenue Breakdown</CardTitle>
									<CardDescription>
										Revenue across different time periods
									</CardDescription>
								</CardHeader>
								<CardContent>
									<div className='space-y-4'>
										<div className='flex items-center justify-between p-4 border rounded-lg'>
											<div>
												<p className='font-medium'>
													Today
												</p>
												<p className='text-sm text-muted-foreground'>
													Current day earnings
												</p>
											</div>
											<div className='text-right'>
												<p className='font-semibold text-lg'>
													$
													{dashboardData.revenue.today.toFixed(
														2
													)}
												</p>
												<Badge variant='default'>
													+12%
												</Badge>
											</div>
										</div>

										<div className='flex items-center justify-between p-4 border rounded-lg'>
											<div>
												<p className='font-medium'>
													This Week
												</p>
												<p className='text-sm text-muted-foreground'>
													Weekly earnings
												</p>
											</div>
											<div className='text-right'>
												<p className='font-semibold text-lg'>
													$
													{dashboardData.revenue.week.toFixed(
														2
													)}
												</p>
												<Badge variant='default'>
													+8%
												</Badge>
											</div>
										</div>

										<div className='flex items-center justify-between p-4 border rounded-lg'>
											<div>
												<p className='font-medium'>
													This Month
												</p>
												<p className='text-sm text-muted-foreground'>
													Monthly earnings
												</p>
											</div>
											<div className='text-right'>
												<p className='font-semibold text-lg'>
													$
													{dashboardData.revenue.month.toFixed(
														2
													)}
												</p>
												<Badge variant='default'>
													+15%
												</Badge>
											</div>
										</div>
									</div>
								</CardContent>
							</Card>

							<Card>
								<CardHeader>
									<CardTitle>Revenue Sources</CardTitle>
									<CardDescription>
										Breakdown by payment method
									</CardDescription>
								</CardHeader>
								<CardContent>
									<div className='space-y-4'>
										<div className='flex items-center justify-between p-4 border rounded-lg'>
											<span>PSSP Payments</span>
											<div className='text-right'>
												<p className='font-semibold'>
													$
													{(
														dashboardData.revenue
															.month * 0.75
													).toFixed(2)}
												</p>
												<p className='text-sm text-muted-foreground'>
													75%
												</p>
											</div>
										</div>

										<div className='flex items-center justify-between p-4 border rounded-lg'>
											<span>Cash Payments</span>
											<div className='text-right'>
												<p className='font-semibold'>
													$
													{(
														dashboardData.revenue
															.month * 0.25
													).toFixed(2)}
												</p>
												<p className='text-sm text-muted-foreground'>
													25%
												</p>
											</div>
										</div>

										<div className='flex items-center justify-between p-4 border rounded-lg bg-muted/50'>
											<span className='font-medium'>
												Total Revenue
											</span>
											<p className='font-bold text-lg'>
												$
												{dashboardData.revenue.month.toFixed(
													2
												)}
											</p>
										</div>
									</div>
								</CardContent>
							</Card>
						</div>
					</TabsContent>

					<TabsContent
						value='users'
						className='space-y-4'
					>
						<div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
							<Card>
								<CardHeader>
									<CardTitle>User Statistics</CardTitle>
									<CardDescription>
										User base breakdown by role
									</CardDescription>
								</CardHeader>
								<CardContent>
									<div className='space-y-4'>
										<div className='flex items-center justify-between p-4 border rounded-lg'>
											<div className='flex items-center gap-3'>
												<Car className='h-5 w-5 text-blue-600' />
												<span>Motorists</span>
											</div>
											<span className='font-semibold'>
												{dashboardData.users.motorists.toLocaleString()}
											</span>
										</div>

										<div className='flex items-center justify-between p-4 border rounded-lg'>
											<div className='flex items-center gap-3'>
												<UserCheck className='h-5 w-5 text-green-600' />
												<span>Agents</span>
											</div>
											<span className='font-semibold'>
												{dashboardData.users.agents}
											</span>
										</div>

										<div className='flex items-center justify-between p-4 border rounded-lg'>
											<div className='flex items-center gap-3'>
												<Shield className='h-5 w-5 text-orange-600' />
												<span>Officers</span>
											</div>
											<span className='font-semibold'>
												{dashboardData.users.officers}
											</span>
										</div>

										<div className='flex items-center justify-between p-4 border rounded-lg bg-muted/50'>
											<span className='font-medium'>
												Total Users
											</span>
											<span className='font-bold text-lg'>
												{dashboardData.users.total.toLocaleString()}
											</span>
										</div>
									</div>
								</CardContent>
							</Card>

							<Card>
								<CardHeader>
									<CardTitle>User Growth</CardTitle>
									<CardDescription>
										Recent user registration trends
									</CardDescription>
								</CardHeader>
								<CardContent>
									<div className='space-y-4'>
										<div className='text-center p-6 border rounded-lg'>
											<p className='text-3xl font-bold text-primary'>
												{
													dashboardData.users
														.newThisWeek
												}
											</p>
											<p className='text-muted-foreground'>
												New Users This Week
											</p>
										</div>

										<div className='grid grid-cols-2 gap-4'>
											<div className='text-center p-4 border rounded-lg'>
												<p className='text-xl font-semibold'>
													12.5%
												</p>
												<p className='text-sm text-muted-foreground'>
													Growth Rate
												</p>
											</div>
											<div className='text-center p-4 border rounded-lg'>
												<p className='text-xl font-semibold'>
													4.2
												</p>
												<p className='text-sm text-muted-foreground'>
													Avg Daily Signups
												</p>
											</div>
										</div>
									</div>
								</CardContent>
							</Card>
						</div>
					</TabsContent>

					<TabsContent
						value='violations'
						className='space-y-4'
					>
						<div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
							<Card>
								<CardHeader>
									<CardTitle>Violation Status</CardTitle>
									<CardDescription>
										Current violation statistics
									</CardDescription>
								</CardHeader>
								<CardContent>
									<div className='space-y-4'>
										<div className='flex items-center justify-between p-4 border rounded-lg'>
											<div>
												<p className='font-medium'>
													Pending Violations
												</p>
												<p className='text-sm text-muted-foreground'>
													Awaiting payment
												</p>
											</div>
											<Badge variant='secondary'>
												{
													dashboardData.violations
														.pending
												}
											</Badge>
										</div>

										<div className='flex items-center justify-between p-4 border rounded-lg'>
											<div>
												<p className='font-medium'>
													Paid Violations
												</p>
												<p className='text-sm text-muted-foreground'>
													Successfully resolved
												</p>
											</div>
											<Badge variant='default'>
												{dashboardData.violations.paid}
											</Badge>
										</div>

										<div className='flex items-center justify-between p-4 border rounded-lg'>
											<div>
												<p className='font-medium'>
													Disputed Violations
												</p>
												<p className='text-sm text-muted-foreground'>
													Under review
												</p>
											</div>
											<Badge variant='destructive'>
												{
													dashboardData.violations
														.disputed
												}
											</Badge>
										</div>
									</div>
								</CardContent>
							</Card>

							<Card>
								<CardHeader>
									<CardTitle>Violation Revenue</CardTitle>
									<CardDescription>
										Financial impact of violations
									</CardDescription>
								</CardHeader>
								<CardContent>
									<div className='space-y-4'>
										<div className='text-center p-6 border rounded-lg'>
											<p className='text-3xl font-bold text-primary'>
												$
												{dashboardData.violations.totalAmount.toFixed(
													2
												)}
											</p>
											<p className='text-muted-foreground'>
												Total Violation Revenue
											</p>
										</div>

										<div className='grid grid-cols-2 gap-4'>
											<div className='text-center p-4 border rounded-lg'>
												<p className='text-xl font-semibold'>
													$
													{(
														dashboardData.violations
															.totalAmount /
														(dashboardData
															.violations
															.pending +
															dashboardData
																.violations
																.paid +
															dashboardData
																.violations
																.disputed)
													).toFixed(2)}
												</p>
												<p className='text-sm text-muted-foreground'>
													Avg Fine Amount
												</p>
											</div>
											<div className='text-center p-4 border rounded-lg'>
												<p className='text-xl font-semibold'>
													{(
														(dashboardData
															.violations.paid /
															(dashboardData
																.violations
																.pending +
																dashboardData
																	.violations
																	.paid +
																dashboardData
																	.violations
																	.disputed)) *
														100
													).toFixed(1)}
													%
												</p>
												<p className='text-sm text-muted-foreground'>
													Payment Rate
												</p>
											</div>
										</div>
									</div>
								</CardContent>
							</Card>
						</div>
					</TabsContent>
				</Tabs>
			</main>
		</div>
	);
}
