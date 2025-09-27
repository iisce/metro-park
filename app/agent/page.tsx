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
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
	DollarSign,
	Ticket,
	TrendingUp,
	Plus,
	Eye,
	Target,
	Award,
} from 'lucide-react';
import type { User, Agent, Voucher } from '@/lib/types';

export default function AgentDashboard() {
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

	const [agent] = useState<Agent>({
		id: '1',
		userId: '1',
		commissionRate: 0.15, // 15%
		totalSales: 2450.0,
		isActive: true,
		createdAt: new Date(),
	});

	const [recentVouchers] = useState<Voucher[]>([
		{
			id: '1',
			agentId: '1',
			code: 'VP-001-ABC',
			duration: 2,
			amount: 10.0,
			isRedeemed: true,
			redeemedAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
			createdAt: new Date(Date.now() - 3 * 60 * 60 * 1000),
		},
		{
			id: '2',
			agentId: '1',
			code: 'VP-002-DEF',
			duration: 4,
			amount: 20.0,
			isRedeemed: false,
			createdAt: new Date(Date.now() - 1 * 60 * 60 * 1000),
		},
		{
			id: '3',
			agentId: '1',
			code: 'VP-003-GHI',
			duration: 1,
			amount: 5.0,
			isRedeemed: true,
			redeemedAt: new Date(Date.now() - 30 * 60 * 1000),
			createdAt: new Date(Date.now() - 45 * 60 * 1000),
		},
	]);

	const handleLogout = () => {
		router.push('/login');
	};

	// Calculate stats
	const totalCommission = agent.totalSales * agent.commissionRate;
	const todaysSales = recentVouchers
		.filter((v) => v.createdAt.toDateString() === new Date().toDateString())
		.reduce((sum, v) => sum + v.amount, 0);
	const redeemedCount = recentVouchers.filter((v) => v.isRedeemed).length;
	const redemptionRate = (redeemedCount / recentVouchers.length) * 100;

	// Monthly target (mock)
	const monthlyTarget = 3000;
	const targetProgress = (agent.totalSales / monthlyTarget) * 100;

	return (
		<div className='min-h-screen bg-background'>
			<AppHeader
				user={user}
				title='Agent Dashboard'
				onLogout={handleLogout}
			/>

			<main className='container mx-auto p-4 md:p-6 space-y-6'>
				{/* Quick Stats */}
				<div className='grid grid-cols-2 md:grid-cols-4 gap-4'>
					<Card>
						<CardContent className='pt-6'>
							<div className='flex items-center justify-between'>
								<div>
									<p className='text-2xl font-bold'>
										${agent.totalSales.toFixed(2)}
									</p>
									<p className='text-sm text-muted-foreground'>
										Total Sales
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
										${totalCommission.toFixed(2)}
									</p>
									<p className='text-sm text-muted-foreground'>
										Commission
									</p>
								</div>
								<Award className='h-8 w-8 text-muted-foreground' />
							</div>
						</CardContent>
					</Card>

					<Card>
						<CardContent className='pt-6'>
							<div className='flex items-center justify-between'>
								<div>
									<p className='text-2xl font-bold'>
										${todaysSales.toFixed(2)}
									</p>
									<p className='text-sm text-muted-foreground'>
										Today&apos;s Sales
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
										{redemptionRate.toFixed(0)}%
									</p>
									<p className='text-sm text-muted-foreground'>
										Redemption Rate
									</p>
								</div>
								<Target className='h-8 w-8 text-muted-foreground' />
							</div>
						</CardContent>
					</Card>
				</div>

				{/* Monthly Target Progress */}
				<Card>
					<CardHeader>
						<CardTitle className='flex items-center gap-2'>
							<Target className='h-5 w-5' />
							Monthly Target Progress
						</CardTitle>
						<CardDescription>
							Track your progress towards this month&apos;s sales
							target
						</CardDescription>
					</CardHeader>
					<CardContent>
						<div className='space-y-4'>
							<div className='flex items-center justify-between'>
								<span className='text-sm font-medium'>
									${agent.totalSales.toFixed(2)} of $
									{monthlyTarget.toFixed(2)}
								</span>
								<span className='text-sm text-muted-foreground'>
									{targetProgress.toFixed(1)}% complete
								</span>
							</div>
							<Progress
								value={targetProgress}
								className='h-2'
							/>
							<p className='text-sm text-muted-foreground'>
								${(monthlyTarget - agent.totalSales).toFixed(2)}{' '}
								remaining to reach target
							</p>
						</div>
					</CardContent>
				</Card>

				{/* Quick Actions */}
				<div className='grid grid-cols-2 md:grid-cols-3 gap-4'>
					<Button
						onClick={() => router.push('/agent/vouchers/create')}
						className='h-20 flex-col gap-2'
					>
						<Plus className='h-5 w-5' />
						<span className='text-sm'>Create Voucher</span>
					</Button>

					<Button
						variant='outline'
						onClick={() => router.push('/agent/vouchers')}
						className='h-20 flex-col gap-2'
					>
						<Ticket className='h-5 w-5' />
						<span className='text-sm'>My Vouchers</span>
					</Button>

					<Button
						variant='outline'
						onClick={() => router.push('/agent/sales')}
						className='h-20 flex-col gap-2'
					>
						<DollarSign className='h-5 w-5' />
						<span className='text-sm'>Sales Report</span>
					</Button>
				</div>

				{/* Recent Activity */}
				<Tabs
					defaultValue='vouchers'
					className='space-y-4'
				>
					<TabsList>
						<TabsTrigger value='vouchers'>
							Recent Vouchers
						</TabsTrigger>
						<TabsTrigger value='sales'>Sales Summary</TabsTrigger>
					</TabsList>

					<TabsContent value='vouchers'>
						<Card>
							<CardHeader>
								<CardTitle className='flex items-center gap-2'>
									<Ticket className='h-5 w-5' />
									Recent Vouchers
								</CardTitle>
								<CardDescription>
									Your latest voucher sales and redemptions
								</CardDescription>
							</CardHeader>
							<CardContent>
								<div className='space-y-4'>
									{recentVouchers.map((voucher) => (
										<div
											key={voucher.id}
											className='flex items-center justify-between p-4 border rounded-lg'
										>
											<div className='space-y-1'>
												<div className='flex items-center gap-2'>
													<Badge
														variant={
															voucher.isRedeemed
																? 'default'
																: 'secondary'
														}
													>
														{voucher.isRedeemed
															? 'Redeemed'
															: 'Active'}
													</Badge>
													<span className='font-medium'>
														{voucher.code}
													</span>
												</div>
												<p className='text-sm text-muted-foreground'>
													{voucher.duration}h parking
													• Created{' '}
													{voucher.createdAt.toLocaleTimeString()}
												</p>
												{voucher.isRedeemed &&
													voucher.redeemedAt && (
														<p className='text-sm text-muted-foreground'>
															Redeemed{' '}
															{voucher.redeemedAt.toLocaleTimeString()}
														</p>
													)}
											</div>
											<div className='text-right'>
												<p className='font-semibold'>
													${voucher.amount.toFixed(2)}
												</p>
												<p className='text-sm text-muted-foreground'>
													Commission: $
													{(
														voucher.amount *
														agent.commissionRate
													).toFixed(2)}
												</p>
											</div>
										</div>
									))}

									<Button
										variant='outline'
										onClick={() =>
											router.push('/agent/vouchers')
										}
										className='w-full'
									>
										View All Vouchers
									</Button>
								</div>
							</CardContent>
						</Card>
					</TabsContent>

					<TabsContent value='sales'>
						<Card>
							<CardHeader>
								<CardTitle className='flex items-center gap-2'>
									<TrendingUp className='h-5 w-5' />
									Sales Summary
								</CardTitle>
								<CardDescription>
									Your sales performance overview
								</CardDescription>
							</CardHeader>
							<CardContent>
								<div className='grid grid-cols-2 md:grid-cols-3 gap-4'>
									<div className='text-center p-4 border rounded-lg'>
										<p className='text-2xl font-bold'>
											{recentVouchers.length}
										</p>
										<p className='text-sm text-muted-foreground'>
											Total Vouchers
										</p>
									</div>

									<div className='text-center p-4 border rounded-lg'>
										<p className='text-2xl font-bold'>
											{redeemedCount}
										</p>
										<p className='text-sm text-muted-foreground'>
											Redeemed
										</p>
									</div>

									<div className='text-center p-4 border rounded-lg'>
										<p className='text-2xl font-bold'>
											{agent.commissionRate * 100}%
										</p>
										<p className='text-sm text-muted-foreground'>
											Commission Rate
										</p>
									</div>
								</div>

								<Button
									variant='outline'
									onClick={() => router.push('/agent/sales')}
									className='w-full mt-4'
								>
									<Eye className='h-4 w-4 mr-2' />
									View Detailed Report
								</Button>
							</CardContent>
						</Card>
					</TabsContent>
				</Tabs>
			</main>
		</div>
	);
}
