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
	ArrowLeft,
	TrendingUp,
	DollarSign,
	Calendar,
	Download,
	Award,
} from 'lucide-react';
import type { User } from '@/lib/types';

export default function SalesReportPage() {
	const router = useRouter();
	const [user] = useState<User>({
		id: '1',
		email: 'agent@metropark.com',
		role: 'agent',
		firstName: 'Sarah',
		lastName: 'Johnson',
		createdAt: new Date(),
		updatedAt: new Date(),
	});

	// Mock sales data
	const salesData = {
		today: { sales: 45.0, vouchers: 5, commission: 6.75 },
		week: { sales: 280.0, vouchers: 28, commission: 42.0 },
		month: { sales: 2450.0, vouchers: 156, commission: 367.5 },
		total: { sales: 8750.0, vouchers: 425, commission: 1312.5 },
	};

	const dailySales = [
		{ date: 'Mon', sales: 35.0, vouchers: 4 },
		{ date: 'Tue', sales: 50.0, vouchers: 6 },
		{ date: 'Wed', sales: 25.0, vouchers: 3 },
		{ date: 'Thu', sales: 65.0, vouchers: 7 },
		{ date: 'Fri', sales: 80.0, vouchers: 8 },
		{ date: 'Sat', sales: 45.0, vouchers: 5 },
		{ date: 'Sun', sales: 30.0, vouchers: 3 },
	];

	const handleLogout = () => {
		router.push('/login');
	};

	return (
		<div className='min-h-screen bg-background'>
			<AppHeader
				user={user}
				title='Sales Report'
				onLogout={handleLogout}
			/>

			<main className='container mx-auto p-4 md:p-6 max-w-6xl'>
				<div className='mb-6'>
					<Button
						variant='ghost'
						onClick={() => router.back()}
						className='mb-4'
					>
						<ArrowLeft className='h-4 w-4 mr-2' />
						Back
					</Button>
				</div>

				{/* Summary Cards */}
				<div className='grid grid-cols-2 md:grid-cols-4 gap-4 mb-6'>
					<Card>
						<CardContent className='pt-6'>
							<div className='flex items-center justify-between'>
								<div>
									<p className='text-2xl font-bold'>
										${salesData.today.sales.toFixed(2)}
									</p>
									<p className='text-sm text-muted-foreground'>
										Today
									</p>
								</div>
								<Calendar className='h-8 w-8 text-muted-foreground' />
							</div>
						</CardContent>
					</Card>

					<Card>
						<CardContent className='pt-6'>
							<div className='flex items-center justify-between'>
								<div>
									<p className='text-2xl font-bold'>
										${salesData.week.sales.toFixed(2)}
									</p>
									<p className='text-sm text-muted-foreground'>
										This Week
									</p>
								</div>
								<TrendingUp className='h-8 w-8 text-muted-foreground' />
							</div>
						</CardContent>
					</Card>

					<Card>
						<CardContent className='pt-6'>
							<div className='flex items-center justify-between'>
								<div>
									<p className='text-2xl font-bold'>
										${salesData.month.sales.toFixed(2)}
									</p>
									<p className='text-sm text-muted-foreground'>
										This Month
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
										${salesData.total.commission.toFixed(2)}
									</p>
									<p className='text-sm text-muted-foreground'>
										Total Commission
									</p>
								</div>
								<Award className='h-8 w-8 text-muted-foreground' />
							</div>
						</CardContent>
					</Card>
				</div>

				<Tabs
					defaultValue='overview'
					className='space-y-6'
				>
					<div className='flex items-center justify-between'>
						<TabsList>
							<TabsTrigger value='overview'>Overview</TabsTrigger>
							<TabsTrigger value='daily'>
								Daily Breakdown
							</TabsTrigger>
							<TabsTrigger value='commission'>
								Commission
							</TabsTrigger>
						</TabsList>

						<Button variant='outline'>
							<Download className='h-4 w-4 mr-2' />
							Export Report
						</Button>
					</div>

					<TabsContent value='overview'>
						<div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
							<Card>
								<CardHeader>
									<CardTitle>Sales Performance</CardTitle>
									<CardDescription>
										Your sales metrics across different
										periods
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
													{salesData.today.vouchers}{' '}
													vouchers
												</p>
											</div>
											<div className='text-right'>
												<p className='font-semibold'>
													$
													{salesData.today.sales.toFixed(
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
													{salesData.week.vouchers}{' '}
													vouchers
												</p>
											</div>
											<div className='text-right'>
												<p className='font-semibold'>
													$
													{salesData.week.sales.toFixed(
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
													{salesData.month.vouchers}{' '}
													vouchers
												</p>
											</div>
											<div className='text-right'>
												<p className='font-semibold'>
													$
													{salesData.month.sales.toFixed(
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
									<CardTitle>Key Metrics</CardTitle>
									<CardDescription>
										Important performance indicators
									</CardDescription>
								</CardHeader>
								<CardContent>
									<div className='space-y-4'>
										<div className='text-center p-4 border rounded-lg'>
											<p className='text-2xl font-bold'>
												$
												{(
													salesData.month.sales /
													salesData.month.vouchers
												).toFixed(2)}
											</p>
											<p className='text-sm text-muted-foreground'>
												Average Sale Value
											</p>
										</div>

										<div className='text-center p-4 border rounded-lg'>
											<p className='text-2xl font-bold'>
												15%
											</p>
											<p className='text-sm text-muted-foreground'>
												Commission Rate
											</p>
										</div>

										<div className='text-center p-4 border rounded-lg'>
											<p className='text-2xl font-bold'>
												92%
											</p>
											<p className='text-sm text-muted-foreground'>
												Redemption Rate
											</p>
										</div>
									</div>
								</CardContent>
							</Card>
						</div>
					</TabsContent>

					<TabsContent value='daily'>
						<Card>
							<CardHeader>
								<CardTitle>Daily Sales Breakdown</CardTitle>
								<CardDescription>
									Your sales performance for the past 7 days
								</CardDescription>
							</CardHeader>
							<CardContent>
								<div className='space-y-4'>
									{dailySales.map((day, index) => (
										<div
											key={index}
											className='flex items-center justify-between p-4 border rounded-lg'
										>
											<div>
												<p className='font-medium'>
													{day.date}
												</p>
												<p className='text-sm text-muted-foreground'>
													{day.vouchers} vouchers sold
												</p>
											</div>
											<div className='text-right'>
												<p className='font-semibold'>
													${day.sales.toFixed(2)}
												</p>
												<p className='text-sm text-muted-foreground'>
													Commission: $
													{(day.sales * 0.15).toFixed(
														2
													)}
												</p>
											</div>
										</div>
									))}
								</div>
							</CardContent>
						</Card>
					</TabsContent>

					<TabsContent value='commission'>
						<Card>
							<CardHeader>
								<CardTitle>Commission Breakdown</CardTitle>
								<CardDescription>
									Your earnings from voucher sales
								</CardDescription>
							</CardHeader>
							<CardContent>
								<div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
									<div className='space-y-4'>
										<div className='flex items-center justify-between p-4 border rounded-lg'>
											<span>Today&apos;s Commission</span>
											<span className='font-semibold'>
												$
												{salesData.today.commission.toFixed(
													2
												)}
											</span>
										</div>

										<div className='flex items-center justify-between p-4 border rounded-lg'>
											<span>Weekly Commission</span>
											<span className='font-semibold'>
												$
												{salesData.week.commission.toFixed(
													2
												)}
											</span>
										</div>

										<div className='flex items-center justify-between p-4 border rounded-lg'>
											<span>Monthly Commission</span>
											<span className='font-semibold'>
												$
												{salesData.month.commission.toFixed(
													2
												)}
											</span>
										</div>

										<div className='flex items-center justify-between p-4 border rounded-lg bg-primary/5'>
											<span className='font-medium'>
												Total Commission
											</span>
											<span className='font-bold text-lg'>
												$
												{salesData.total.commission.toFixed(
													2
												)}
											</span>
										</div>
									</div>

									<div className='space-y-4'>
										<div className='text-center p-6 border rounded-lg'>
											<p className='text-3xl font-bold text-primary'>
												$
												{salesData.total.commission.toFixed(
													2
												)}
											</p>
											<p className='text-muted-foreground'>
												Total Earnings
											</p>
										</div>

										<div className='text-center p-4 border rounded-lg'>
											<p className='text-xl font-semibold'>
												{salesData.total.vouchers}
											</p>
											<p className='text-sm text-muted-foreground'>
												Total Vouchers Sold
											</p>
										</div>
									</div>
								</div>
							</CardContent>
						</Card>
					</TabsContent>
				</Tabs>
			</main>
		</div>
	);
}
