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
import { Input } from '@/components/ui/input';
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from '@/components/ui/select';
import {
	Calendar,
	Download,
	Eye,
	Filter,
	Receipt,
	Search,
	Share,
} from 'lucide-react';
import type { User, ParkingSession, Vehicle } from '@/lib/types';
import { useRouter } from 'next/navigation';

interface ReceiptData extends ParkingSession {
	vehicle?: Vehicle;
	receiptNumber: string;
}

export default function ReceiptsPage() {
	const router = useRouter();
	const [user] = useState<User>({
		id: '1',
		email: 'john.doe@example.com',
		role: 'motorist',
		firstName: 'John',
		lastName: 'Doe',
		createdAt: new Date(),
		updatedAt: new Date(),
	});

	const [searchTerm, setSearchTerm] = useState('');
	const [statusFilter, setStatusFilter] = useState('all');
	const [dateFilter, setDateFilter] = useState('all');

	const [receipts] = useState<ReceiptData[]>([
		{
			id: '1',
			userId: '1',
			vehicleId: '1',
			zoneId: 'zone-a',
			startTime: new Date(Date.now() - 24 * 60 * 60 * 1000),
			endTime: new Date(Date.now() - 22 * 60 * 60 * 1000),
			amount: 15.0,
			paymentMethod: 'pssp',
			status: 'expired',
			qrCode: 'MP-SESSION-1-ABC123',
			createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000),
			receiptNumber: 'RCP-2024-001',
			vehicle: {
				id: '1',
				userId: '1',
				plateNumber: 'ABC-123',
				make: 'Toyota',
				model: 'Camry',
				color: 'Blue',
				isActive: true,
				createdAt: new Date(),
			},
		},
		{
			id: '2',
			userId: '1',
			vehicleId: '1',
			zoneId: 'zone-b',
			startTime: new Date(Date.now() - 48 * 60 * 60 * 1000),
			endTime: new Date(Date.now() - 46 * 60 * 60 * 1000),
			amount: 12.5,
			paymentMethod: 'pssp',
			status: 'active',
			qrCode: 'MP-SESSION-2-DEF456',
			createdAt: new Date(Date.now() - 48 * 60 * 60 * 1000),
			receiptNumber: 'RCP-2024-002',
			vehicle: {
				id: '1',
				userId: '1',
				plateNumber: 'ABC-123',
				make: 'Toyota',
				model: 'Camry',
				color: 'Blue',
				isActive: true,
				createdAt: new Date(),
			},
		},
		{
			id: '3',
			userId: '1',
			vehicleId: '1',
			zoneId: 'zone-c',
			startTime: new Date(Date.now() - 72 * 60 * 60 * 1000),
			endTime: new Date(Date.now() - 70 * 60 * 60 * 1000),
			amount: 8.0,
			paymentMethod: 'pssp',
			status: 'active',
			qrCode: 'MP-SESSION-3-GHI789',
			createdAt: new Date(Date.now() - 72 * 60 * 60 * 1000),
			receiptNumber: 'RCP-2024-003',
			vehicle: {
				id: '1',
				userId: '1',
				plateNumber: 'ABC-123',
				make: 'Toyota',
				model: 'Camry',
				color: 'Blue',
				isActive: true,
				createdAt: new Date(),
			},
		},
	]);

	const handleLogout = () => {
		router.push('/login');
	};

	const filteredReceipts = receipts.filter((receipt) => {
		const matchesSearch =
			receipt.receiptNumber
				.toLowerCase()
				.includes(searchTerm.toLowerCase()) ||
			receipt.vehicle?.plateNumber
				.toLowerCase()
				.includes(searchTerm.toLowerCase()) ||
			receipt.zoneId.toLowerCase().includes(searchTerm.toLowerCase());

		const matchesStatus =
			statusFilter === 'all' || receipt.status === statusFilter;

		const matchesDate = (() => {
			if (dateFilter === 'all') return true;
			const receiptDate = new Date(receipt.createdAt);
			const now = new Date();

			switch (dateFilter) {
				case 'today':
					return receiptDate.toDateString() === now.toDateString();
				case 'week':
					const weekAgo = new Date(
						now.getTime() - 7 * 24 * 60 * 60 * 1000
					);
					return receiptDate >= weekAgo;
				case 'month':
					const monthAgo = new Date(
						now.getTime() - 30 * 24 * 60 * 60 * 1000
					);
					return receiptDate >= monthAgo;
				default:
					return true;
			}
		})();

		return matchesSearch && matchesStatus && matchesDate;
	});

	const handleDownloadReceipt = (receiptId: string) => {
		// In a real app, this would generate and download a PDF
		console.log('Downloading receipt:', receiptId);
	};

	const handleShareReceipt = (receiptId: string) => {
		// In a real app, this would open share dialog
		console.log('Sharing receipt:', receiptId);
	};

	const getPaymentMethodLabel = (method: string) => {
		switch (method) {
			case 'pssp':
				return 'PSSP';
			case 'voucher':
				return 'Voucher';
			case 'card':
				return 'Card';
			default:
				return method.toUpperCase();
		}
	};

	const getStatusColor = (status: string) => {
		switch (status) {
			case 'completed':
				return 'default';
			case 'active':
				return 'secondary';
			case 'expired':
				return 'destructive';
			default:
				return 'outline';
		}
	};

	return (
		<div className='min-h-screen bg-background'>
			<AppHeader
				user={user}
				title='My Receipts'
				onLogout={handleLogout}
			/>

			<main className='container mx-auto p-4 md:p-6 space-y-6'>
				{/* Filters */}
				<Card>
					<CardHeader>
						<CardTitle className='flex items-center gap-2'>
							<Filter className='h-5 w-5' />
							Filter Receipts
						</CardTitle>
					</CardHeader>
					<CardContent>
						<div className='grid grid-cols-1 md:grid-cols-3 gap-4'>
							<div className='space-y-2'>
								<label className='text-sm font-medium'>
									Search
								</label>
								<div className='relative'>
									<Search className='absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground' />
									<Input
										placeholder='Receipt number, plate, zone...'
										value={searchTerm}
										onChange={(e) =>
											setSearchTerm(e.target.value)
										}
										className='pl-10'
									/>
								</div>
							</div>

							<div className='space-y-2'>
								<label className='text-sm font-medium'>
									Status
								</label>
								<Select
									value={statusFilter}
									onValueChange={setStatusFilter}
								>
									<SelectTrigger>
										<SelectValue />
									</SelectTrigger>
									<SelectContent>
										<SelectItem value='all'>
											All Status
										</SelectItem>
										<SelectItem value='completed'>
											Completed
										</SelectItem>
										<SelectItem value='active'>
											Active
										</SelectItem>
										<SelectItem value='expired'>
											Expired
										</SelectItem>
									</SelectContent>
								</Select>
							</div>

							<div className='space-y-2'>
								<label className='text-sm font-medium'>
									Date Range
								</label>
								<Select
									value={dateFilter}
									onValueChange={setDateFilter}
								>
									<SelectTrigger>
										<SelectValue />
									</SelectTrigger>
									<SelectContent>
										<SelectItem value='all'>
											All Time
										</SelectItem>
										<SelectItem value='today'>
											Today
										</SelectItem>
										<SelectItem value='week'>
											Last 7 Days
										</SelectItem>
										<SelectItem value='month'>
											Last 30 Days
										</SelectItem>
									</SelectContent>
								</Select>
							</div>
						</div>
					</CardContent>
				</Card>

				{/* Receipts List */}
				<Card>
					<CardHeader>
						<CardTitle className='flex items-center gap-2'>
							<Receipt className='h-5 w-5' />
							Receipts ({filteredReceipts.length})
						</CardTitle>
						<CardDescription>
							Your parking receipts and transaction history
						</CardDescription>
					</CardHeader>
					<CardContent>
						{filteredReceipts.length === 0 ? (
							<div className='text-center py-8'>
								<Receipt className='h-12 w-12 mx-auto text-muted-foreground mb-4' />
								<p className='text-muted-foreground mb-2'>
									No receipts found
								</p>
								<p className='text-sm text-muted-foreground'>
									{searchTerm ||
									statusFilter !== 'all' ||
									dateFilter !== 'all'
										? 'Try adjusting your filters'
										: 'Start parking to generate receipts'}
								</p>
								{!searchTerm &&
									statusFilter === 'all' &&
									dateFilter === 'all' && (
										<Button
											onClick={() =>
												router.push('/motorist/park')
											}
											className='mt-4'
										>
											Start Parking
										</Button>
									)}
							</div>
						) : (
							<div className='space-y-4'>
								{filteredReceipts.map((receipt) => (
									<div
										key={receipt.id}
										className='border rounded-lg p-4'
									>
										<div className='flex items-start justify-between mb-3'>
											<div className='space-y-1'>
												<div className='flex items-center gap-2'>
													<span className='font-medium'>
														{receipt.receiptNumber}
													</span>
													<Badge
														variant={getStatusColor(
															receipt.status
														)}
													>
														{receipt.status.toUpperCase()}
													</Badge>
												</div>
												<p className='text-sm text-muted-foreground'>
													{receipt.createdAt.toLocaleDateString()}{' '}
													at{' '}
													{receipt.createdAt.toLocaleTimeString()}
												</p>
											</div>
											<div className='text-right'>
												<p className='font-semibold text-lg'>
													${receipt.amount.toFixed(2)}
												</p>
												<p className='text-sm text-muted-foreground'>
													{getPaymentMethodLabel(
														receipt.paymentMethod
													)}
												</p>
											</div>
										</div>

										<div className='grid grid-cols-1 md:grid-cols-2 gap-4 mb-4'>
											<div className='space-y-2'>
												<div className='flex items-center gap-2'>
													<Calendar className='h-4 w-4 text-muted-foreground' />
													<span className='text-sm'>
														{receipt.startTime.toLocaleString()}{' '}
														-{' '}
														{receipt.endTime.toLocaleString()}
													</span>
												</div>
												<p className='text-sm'>
													<span className='font-medium'>
														Zone:
													</span>{' '}
													{receipt.zoneId.toUpperCase()}
												</p>
											</div>

											<div className='space-y-2'>
												<p className='text-sm'>
													<span className='font-medium'>
														Vehicle:
													</span>{' '}
													{
														receipt.vehicle
															?.plateNumber
													}
												</p>
												<p className='text-sm text-muted-foreground'>
													{receipt.vehicle?.make}{' '}
													{receipt.vehicle?.model} •{' '}
													{receipt.vehicle?.color}
												</p>
											</div>
										</div>

										<div className='flex flex-wrap gap-2'>
											<Button
												variant='outline'
												size='sm'
												onClick={() =>
													router.push(
														`/motorist/receipt/${receipt.id}`
													)
												}
											>
												<Eye className='h-4 w-4 mr-2' />
												View Details
											</Button>
											<Button
												variant='outline'
												size='sm'
												onClick={() =>
													handleDownloadReceipt(
														receipt.id
													)
												}
											>
												<Download className='h-4 w-4 mr-2' />
												Download PDF
											</Button>
											<Button
												variant='outline'
												size='sm'
												onClick={() =>
													handleShareReceipt(
														receipt.id
													)
												}
											>
												<Share className='h-4 w-4 mr-2' />
												Share
											</Button>
										</div>
									</div>
								))}
							</div>
						)}
					</CardContent>
				</Card>

				{/* Summary Stats */}
				<div className='grid grid-cols-1 md:grid-cols-3 gap-4'>
					<Card>
						<CardContent className='p-6'>
							<div className='text-center'>
								<p className='text-2xl font-bold'>
									{receipts.length}
								</p>
								<p className='text-sm text-muted-foreground'>
									Total Receipts
								</p>
							</div>
						</CardContent>
					</Card>

					<Card>
						<CardContent className='p-6'>
							<div className='text-center'>
								<p className='text-2xl font-bold'>
									$
									{receipts
										.reduce((sum, r) => sum + r.amount, 0)
										.toFixed(2)}
								</p>
								<p className='text-sm text-muted-foreground'>
									Total Spent
								</p>
							</div>
						</CardContent>
					</Card>

					<Card>
						<CardContent className='p-6'>
							<div className='text-center'>
								<p className='text-2xl font-bold'>
									$
									{(
										receipts.reduce(
											(sum, r) => sum + r.amount,
											0
										) / receipts.length
									).toFixed(2)}
								</p>
								<p className='text-sm text-muted-foreground'>
									Average per Session
								</p>
							</div>
						</CardContent>
					</Card>
				</div>
			</main>
		</div>
	);
}
