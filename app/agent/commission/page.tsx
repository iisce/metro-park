'use client';

import { useState } from 'react';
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
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from '@/components/ui/select';
import {
	DollarSign,
	TrendingUp,
	Calendar,
	Download,
	Award,
	Target,
	BarChart3,
} from 'lucide-react';
import type { User } from '@/lib/types';
import { useRouter } from 'next/navigation';

interface CommissionRecord {
	id: string;
	period: string;
	totalSales: number;
	commissionRate: number;
	commissionAmount: number;
	vouchersSold: number;
	status: 'pending' | 'paid' | 'processing';
	paidDate?: Date;
}

export default function CommissionPage() {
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

	const [selectedPeriod, setSelectedPeriod] = useState('2024');
	const [commissionRecords] = useState<CommissionRecord[]>([
		{
			id: '1',
			period: 'January 2024',
			totalSales: 2450.0,
			commissionRate: 0.15,
			commissionAmount: 367.5,
			vouchersSold: 150,
			status: 'paid',
			paidDate: new Date('2024-02-05'),
		},
		{
			id: '2',
			period: 'February 2024',
			totalSales: 3200.0,
			commissionRate: 0.15,
			commissionAmount: 480.0,
			vouchersSold: 200,
			status: 'paid',
			paidDate: new Date('2024-03-05'),
		},
		{
			id: '3',
			period: 'March 2024',
			totalSales: 2800.0,
			commissionRate: 0.15,
			commissionAmount: 420.0,
			vouchersSold: 175,
			status: 'paid',
			paidDate: new Date('2024-04-05'),
		},
		{
			id: '4',
			period: 'April 2024',
			totalSales: 3500.0,
			commissionRate: 0.15,
			commissionAmount: 525.0,
			vouchersSold: 220,
			status: 'processing',
		},
		{
			id: '5',
			period: 'May 2024',
			totalSales: 1800.0,
			commissionRate: 0.15,
			commissionAmount: 270.0,
			vouchersSold: 120,
			status: 'pending',
		},
	]);

	const handleLogout = () => {
		router.push('/login');
	};

	const getStatusBadge = (status: string) => {
		switch (status) {
			case 'paid':
				return (
					<Badge className='bg-green-100 text-green-800 border-green-200'>
						Paid
					</Badge>
				);
			case 'processing':
				return (
					<Badge className='bg-blue-100 text-blue-800 border-blue-200'>
						Processing
					</Badge>
				);
			case 'pending':
				return <Badge variant='secondary'>Pending</Badge>;
			default:
				return <Badge variant='outline'>Unknown</Badge>;
		}
	};

	const formatCurrency = (amount: number) => `$${amount.toFixed(2)}`;

	const totalCommissionEarned = commissionRecords
		.filter((record) => record.status === 'paid')
		.reduce((sum, record) => sum + record.commissionAmount, 0);

	const pendingCommission = commissionRecords
		.filter(
			(record) =>
				record.status === 'pending' || record.status === 'processing'
		)
		.reduce((sum, record) => sum + record.commissionAmount, 0);

	const totalSales = commissionRecords.reduce(
		(sum, record) => sum + record.totalSales,
		0
	);
	const totalVouchers = commissionRecords.reduce(
		(sum, record) => sum + record.vouchersSold,
		0
	);

	const currentMonthRecord = commissionRecords.find((record) =>
		record.period.includes('May 2024')
	);
	const monthlyTarget = 600; // $600 commission target
	const targetProgress = currentMonthRecord
		? (currentMonthRecord.commissionAmount / monthlyTarget) * 100
		: 0;

	const handleDownloadStatement = (recordId: string) => {
		alert(`Downloading commission statement for record ${recordId}`);
	};

	const handleDownloadAllStatements = () => {
		alert('Downloading all commission statements');
	};

	return (
		<div className='min-h-screen bg-background'>
			<AppHeader
				user={user}
				title='Commission Statements'
				onLogout={handleLogout}
			/>

			<main className='container mx-auto p-4 md:p-6 space-y-6'>
				{/* Commission Overview */}
				<div className='grid grid-cols-2 md:grid-cols-4 gap-4'>
					<Card>
						<CardContent className='pt-6'>
							<div className='flex items-center justify-between'>
								<div>
									<p className='text-2xl font-bold text-green-600'>
										{formatCurrency(totalCommissionEarned)}
									</p>
									<p className='text-sm text-muted-foreground'>
										Total Earned
									</p>
								</div>
								<Award className='h-8 w-8 text-green-600' />
							</div>
						</CardContent>
					</Card>

					<Card>
						<CardContent className='pt-6'>
							<div className='flex items-center justify-between'>
								<div>
									<p className='text-2xl font-bold text-blue-600'>
										{formatCurrency(pendingCommission)}
									</p>
									<p className='text-sm text-muted-foreground'>
										Pending
									</p>
								</div>
								<DollarSign className='h-8 w-8 text-blue-600' />
							</div>
						</CardContent>
					</Card>

					<Card>
						<CardContent className='pt-6'>
							<div className='flex items-center justify-between'>
								<div>
									<p className='text-2xl font-bold'>
										{formatCurrency(totalSales)}
									</p>
									<p className='text-sm text-muted-foreground'>
										Total Sales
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
										{totalVouchers}
									</p>
									<p className='text-sm text-muted-foreground'>
										Vouchers Sold
									</p>
								</div>
								<BarChart3 className='h-8 w-8 text-muted-foreground' />
							</div>
						</CardContent>
					</Card>
				</div>

				{/* Monthly Target Progress */}
				{currentMonthRecord && (
					<Card>
						<CardHeader>
							<CardTitle className='flex items-center gap-2'>
								<Target className='h-5 w-5' />
								May 2024 Commission Target
							</CardTitle>
							<CardDescription>
								Track your progress towards this month&apos;s
								commission target
							</CardDescription>
						</CardHeader>
						<CardContent>
							<div className='space-y-4'>
								<div className='flex items-center justify-between'>
									<span className='text-sm font-medium'>
										{formatCurrency(
											currentMonthRecord.commissionAmount
										)}{' '}
										of {formatCurrency(monthlyTarget)}
									</span>
									<span className='text-sm text-muted-foreground'>
										{targetProgress.toFixed(1)}% complete
									</span>
								</div>
								<div className='w-full bg-muted rounded-full h-2'>
									<div
										className='bg-primary h-2 rounded-full transition-all duration-300'
										style={{
											width: `${Math.min(
												targetProgress,
												100
											)}%`,
										}}
									></div>
								</div>
								<p className='text-sm text-muted-foreground'>
									{formatCurrency(
										monthlyTarget -
											currentMonthRecord.commissionAmount
									)}{' '}
									remaining to reach target
								</p>
							</div>
						</CardContent>
					</Card>
				)}

				{/* Commission Records */}
				<Card>
					<CardHeader>
						<div className='flex items-center justify-between'>
							<div>
								<CardTitle className='flex items-center gap-2'>
									<Calendar className='h-5 w-5' />
									Commission History
								</CardTitle>
								<CardDescription>
									Your monthly commission statements and
									payments
								</CardDescription>
							</div>
							<div className='flex gap-2'>
								<Select
									value={selectedPeriod}
									onValueChange={setSelectedPeriod}
								>
									<SelectTrigger className='w-32'>
										<SelectValue />
									</SelectTrigger>
									<SelectContent>
										<SelectItem value='2024'>
											2024
										</SelectItem>
										<SelectItem value='2023'>
											2023
										</SelectItem>
									</SelectContent>
								</Select>
								<Button
									variant='outline'
									onClick={handleDownloadAllStatements}
								>
									<Download className='h-4 w-4 mr-2' />
									Download All
								</Button>
							</div>
						</div>
					</CardHeader>
					<CardContent>
						<Tabs
							defaultValue='all'
							className='space-y-4'
						>
							<TabsList className='grid w-full grid-cols-4'>
								<TabsTrigger value='all'>All</TabsTrigger>
								<TabsTrigger value='paid'>Paid</TabsTrigger>
								<TabsTrigger value='processing'>
									Processing
								</TabsTrigger>
								<TabsTrigger value='pending'>
									Pending
								</TabsTrigger>
							</TabsList>

							<TabsContent
								value='all'
								className='space-y-4'
							>
								{commissionRecords.map((record) => (
									<Card key={record.id}>
										<CardContent className='p-4'>
											<div className='flex items-center justify-between'>
												<div className='flex-1'>
													<div className='flex items-center gap-2 mb-2'>
														<h4 className='font-semibold'>
															{record.period}
														</h4>
														{getStatusBadge(
															record.status
														)}
													</div>

													<div className='grid grid-cols-2 md:grid-cols-4 gap-4 text-sm'>
														<div>
															<p className='text-muted-foreground'>
																Total Sales
															</p>
															<p className='font-medium'>
																{formatCurrency(
																	record.totalSales
																)}
															</p>
														</div>
														<div>
															<p className='text-muted-foreground'>
																Commission Rate
															</p>
															<p className='font-medium'>
																{record.commissionRate *
																	100}
																%
															</p>
														</div>
														<div>
															<p className='text-muted-foreground'>
																Commission
																Amount
															</p>
															<p className='font-medium text-green-600'>
																{formatCurrency(
																	record.commissionAmount
																)}
															</p>
														</div>
														<div>
															<p className='text-muted-foreground'>
																Vouchers Sold
															</p>
															<p className='font-medium'>
																{
																	record.vouchersSold
																}
															</p>
														</div>
													</div>

													{record.paidDate && (
														<p className='text-sm text-muted-foreground mt-2'>
															Paid on{' '}
															{record.paidDate.toLocaleDateString()}
														</p>
													)}
												</div>

												<div className='ml-4'>
													<Button
														variant='outline'
														size='sm'
														onClick={() =>
															handleDownloadStatement(
																record.id
															)
														}
													>
														<Download className='h-4 w-4 mr-2' />
														Download
													</Button>
												</div>
											</div>
										</CardContent>
									</Card>
								))}
							</TabsContent>

							<TabsContent
								value='paid'
								className='space-y-4'
							>
								{commissionRecords
									.filter(
										(record) => record.status === 'paid'
									)
									.map((record) => (
										<Card key={record.id}>
											<CardContent className='p-4'>
												<div className='flex items-center justify-between'>
													<div className='flex-1'>
														<div className='flex items-center gap-2 mb-2'>
															<h4 className='font-semibold'>
																{record.period}
															</h4>
															{getStatusBadge(
																record.status
															)}
														</div>

														<div className='grid grid-cols-2 md:grid-cols-4 gap-4 text-sm'>
															<div>
																<p className='text-muted-foreground'>
																	Total Sales
																</p>
																<p className='font-medium'>
																	{formatCurrency(
																		record.totalSales
																	)}
																</p>
															</div>
															<div>
																<p className='text-muted-foreground'>
																	Commission
																	Rate
																</p>
																<p className='font-medium'>
																	{record.commissionRate *
																		100}
																	%
																</p>
															</div>
															<div>
																<p className='text-muted-foreground'>
																	Commission
																	Amount
																</p>
																<p className='font-medium text-green-600'>
																	{formatCurrency(
																		record.commissionAmount
																	)}
																</p>
															</div>
															<div>
																<p className='text-muted-foreground'>
																	Vouchers
																	Sold
																</p>
																<p className='font-medium'>
																	{
																		record.vouchersSold
																	}
																</p>
															</div>
														</div>

														{record.paidDate && (
															<p className='text-sm text-muted-foreground mt-2'>
																Paid on{' '}
																{record.paidDate.toLocaleDateString()}
															</p>
														)}
													</div>

													<div className='ml-4'>
														<Button
															variant='outline'
															size='sm'
															onClick={() =>
																handleDownloadStatement(
																	record.id
																)
															}
														>
															<Download className='h-4 w-4 mr-2' />
															Download
														</Button>
													</div>
												</div>
											</CardContent>
										</Card>
									))}
							</TabsContent>

							<TabsContent
								value='processing'
								className='space-y-4'
							>
								{commissionRecords
									.filter(
										(record) =>
											record.status === 'processing'
									)
									.map((record) => (
										<Card key={record.id}>
											<CardContent className='p-4'>
												<div className='flex items-center justify-between'>
													<div className='flex-1'>
														<div className='flex items-center gap-2 mb-2'>
															<h4 className='font-semibold'>
																{record.period}
															</h4>
															{getStatusBadge(
																record.status
															)}
														</div>

														<div className='grid grid-cols-2 md:grid-cols-4 gap-4 text-sm'>
															<div>
																<p className='text-muted-foreground'>
																	Total Sales
																</p>
																<p className='font-medium'>
																	{formatCurrency(
																		record.totalSales
																	)}
																</p>
															</div>
															<div>
																<p className='text-muted-foreground'>
																	Commission
																	Rate
																</p>
																<p className='font-medium'>
																	{record.commissionRate *
																		100}
																	%
																</p>
															</div>
															<div>
																<p className='text-muted-foreground'>
																	Commission
																	Amount
																</p>
																<p className='font-medium text-green-600'>
																	{formatCurrency(
																		record.commissionAmount
																	)}
																</p>
															</div>
															<div>
																<p className='text-muted-foreground'>
																	Vouchers
																	Sold
																</p>
																<p className='font-medium'>
																	{
																		record.vouchersSold
																	}
																</p>
															</div>
														</div>

														<p className='text-sm text-blue-600 mt-2'>
															Payment is being
															processed
														</p>
													</div>

													<div className='ml-4'>
														<Button
															variant='outline'
															size='sm'
															onClick={() =>
																handleDownloadStatement(
																	record.id
																)
															}
														>
															<Download className='h-4 w-4 mr-2' />
															Download
														</Button>
													</div>
												</div>
											</CardContent>
										</Card>
									))}
							</TabsContent>

							<TabsContent
								value='pending'
								className='space-y-4'
							>
								{commissionRecords
									.filter(
										(record) => record.status === 'pending'
									)
									.map((record) => (
										<Card key={record.id}>
											<CardContent className='p-4'>
												<div className='flex items-center justify-between'>
													<div className='flex-1'>
														<div className='flex items-center gap-2 mb-2'>
															<h4 className='font-semibold'>
																{record.period}
															</h4>
															{getStatusBadge(
																record.status
															)}
														</div>

														<div className='grid grid-cols-2 md:grid-cols-4 gap-4 text-sm'>
															<div>
																<p className='text-muted-foreground'>
																	Total Sales
																</p>
																<p className='font-medium'>
																	{formatCurrency(
																		record.totalSales
																	)}
																</p>
															</div>
															<div>
																<p className='text-muted-foreground'>
																	Commission
																	Rate
																</p>
																<p className='font-medium'>
																	{record.commissionRate *
																		100}
																	%
																</p>
															</div>
															<div>
																<p className='text-muted-foreground'>
																	Commission
																	Amount
																</p>
																<p className='font-medium text-green-600'>
																	{formatCurrency(
																		record.commissionAmount
																	)}
																</p>
															</div>
															<div>
																<p className='text-muted-foreground'>
																	Vouchers
																	Sold
																</p>
																<p className='font-medium'>
																	{
																		record.vouchersSold
																	}
																</p>
															</div>
														</div>

														<p className='text-sm text-muted-foreground mt-2'>
															Payment will be
															processed next month
														</p>
													</div>

													<div className='ml-4'>
														<Button
															variant='outline'
															size='sm'
															onClick={() =>
																handleDownloadStatement(
																	record.id
																)
															}
														>
															<Download className='h-4 w-4 mr-2' />
															Download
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
	);
}
