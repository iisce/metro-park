'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { AppHeader } from '@/components/layout/app-header';
import { Card, CardContent } from '@/components/ui/card';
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
import { EmptyState } from '@/components/shared/empty-state';
import {
	ArrowLeft,
	Search,
	Download,
	Eye,
	Calendar,
	Car,
	MapPin,
} from 'lucide-react';
import type { User, ParkingSession, Vehicle } from '@/lib/types';

export default function ReceiptPage() {
	const router = useRouter();
	const [searchTerm, setSearchTerm] = useState('');
	const [statusFilter, setStatusFilter] = useState('all');
	const [user] = useState<User>({
		id: '1',
		email: 'john.doe@example.com',
		role: 'motorist',
		firstName: 'John',
		lastName: 'Doe',
		createdAt: new Date(),
		updatedAt: new Date(),
	});

	// Mock receipts data
	const [receipts] = useState<(ParkingSession & { vehicle: Vehicle })[]>([
		{
			id: 'receipt-001',
			userId: '1',
			vehicleId: '1',
			zoneId: 'zone-a',
			startTime: new Date(Date.now() - 24 * 60 * 60 * 1000),
			endTime: new Date(Date.now() - 21 * 60 * 60 * 1000),
			amount: 15.0,
			paymentMethod: 'pssp',
			status: 'expired',
			qrCode: 'MP-RECEIPT-001',
			receiptUrl: '/receipts/receipt-001.pdf',
			createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000),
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
			id: 'receipt-002',
			userId: '1',
			vehicleId: '1',
			zoneId: 'zone-b',
			startTime: new Date(Date.now() - 48 * 60 * 60 * 1000),
			endTime: new Date(Date.now() - 45 * 60 * 60 * 1000),
			amount: 20.0,
			paymentMethod: 'pssp',
			status: 'expired',
			qrCode: 'MP-RECEIPT-002',
			receiptUrl: '/receipts/receipt-002.pdf',
			createdAt: new Date(Date.now() - 48 * 60 * 60 * 1000),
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
			receipt.vehicle.plateNumber
				.toLowerCase()
				.includes(searchTerm.toLowerCase()) ||
			receipt.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
			receipt.zoneId.toLowerCase().includes(searchTerm.toLowerCase());

		const matchesStatus =
			statusFilter === 'all' || receipt.status === statusFilter;

		return matchesSearch && matchesStatus;
	});

	const totalSpent = receipts.reduce(
		(sum, receipt) => sum + receipt.amount,
		0
	);

	return (
		<div className='min-h-screen bg-background'>
			<AppHeader
				user={user}
				title='Receipts'
				onLogout={handleLogout}
			/>

			<main className='container mx-auto p-4 md:p-6'>
				<div className='mb-6'>
					<Button
						variant='ghost'
						onClick={() => router.back()}
						className='mb-4'
					>
						<ArrowLeft className='h-4 w-4 mr-2' />
						Back
					</Button>

					<div className='flex flex-col sm:flex-row gap-4 mb-6'>
						<div className='relative flex-1'>
							<Search className='absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground' />
							<Input
								placeholder='Search by plate number, receipt ID, or zone...'
								value={searchTerm}
								onChange={(e) => setSearchTerm(e.target.value)}
								className='pl-10'
							/>
						</div>
						<Select
							value={statusFilter}
							onValueChange={setStatusFilter}
						>
							<SelectTrigger className='w-full sm:w-48'>
								<SelectValue placeholder='Filter by status' />
							</SelectTrigger>
							<SelectContent>
								<SelectItem value='all'>
									All Receipts
								</SelectItem>
								<SelectItem value='completed'>
									Completed
								</SelectItem>
								<SelectItem value='active'>Active</SelectItem>
								<SelectItem value='expired'>Expired</SelectItem>
							</SelectContent>
						</Select>
					</div>

					{/* Summary Stats */}
					<div className='grid grid-cols-1 md:grid-cols-3 gap-4 mb-6'>
						<Card>
							<CardContent className='p-4'>
								<div className='flex items-center justify-between'>
									<div>
										<p className='text-sm text-muted-foreground'>
											Total Receipts
										</p>
										<p className='text-2xl font-bold'>
											{receipts.length}
										</p>
									</div>
									<Calendar className='h-8 w-8 text-muted-foreground' />
								</div>
							</CardContent>
						</Card>
						<Card>
							<CardContent className='p-4'>
								<div className='flex items-center justify-between'>
									<div>
										<p className='text-sm text-muted-foreground'>
											Total Spent
										</p>
										<p className='text-2xl font-bold'>
											₦{totalSpent.toFixed(2)}
										</p>
									</div>
									<Download className='h-8 w-8 text-muted-foreground' />
								</div>
							</CardContent>
						</Card>
						<Card>
							<CardContent className='p-4'>
								<div className='flex items-center justify-between'>
									<div>
										<p className='text-sm text-muted-foreground'>
											Avg. Per Session
										</p>
										<p className='text-2xl font-bold'>
											₦
											{receipts.length > 0
												? (
														totalSpent /
														receipts.length
												  ).toFixed(2)
												: '0.00'}
										</p>
									</div>
									<Car className='h-8 w-8 text-muted-foreground' />
								</div>
							</CardContent>
						</Card>
					</div>
				</div>

				{/* Receipts List */}
				{filteredReceipts.length === 0 ? (
					<EmptyState
						// @ts-expect-error: TS2322
						icon={<Calendar className='h-12 w-12' />}
						title='No receipts found'
						description={
							searchTerm || statusFilter !== 'all'
								? 'Try adjusting your search or filter criteria'
								: "You haven't made any parking payments yet"
						}
						action={
							<Button
								onClick={() =>
									router.push('/motorist/find-parking')
								}
							>
								Find Parking
							</Button>
						}
					/>
				) : (
					<div className='space-y-4'>
						{filteredReceipts.map((receipt) => (
							<Card
								key={receipt.id}
								className='hover:shadow-md transition-shadow'
							>
								<CardContent className='p-4'>
									<div className='flex items-start justify-between mb-4'>
										<div className='flex items-center gap-3'>
											<Car className='h-5 w-5 text-muted-foreground' />
											<div>
												<p className='font-medium'>
													{
														receipt.vehicle
															.plateNumber
													}
												</p>
												<p className='text-sm text-muted-foreground'>
													{receipt.vehicle.make}{' '}
													{receipt.vehicle.model}
												</p>
											</div>
										</div>
										<Badge
											variant={
												receipt.status === 'expired'
													? 'default'
													: 'secondary'
											}
										>
											{receipt.status}
										</Badge>
									</div>

									<div className='grid grid-cols-1 md:grid-cols-3 gap-4 mb-4'>
										<div className='flex items-center gap-2'>
											<MapPin className='h-4 w-4 text-muted-foreground' />
											<div>
												<p className='text-sm font-medium'>
													Zone{' '}
													{receipt.zoneId.toUpperCase()}
												</p>
												<p className='text-xs text-muted-foreground'>
													Location
												</p>
											</div>
										</div>
										<div className='flex items-center gap-2'>
											<Calendar className='h-4 w-4 text-muted-foreground' />
											<div>
												<p className='text-sm font-medium'>
													{receipt.startTime.toLocaleDateString()}
												</p>
												<p className='text-xs text-muted-foreground'>
													{receipt.startTime.toLocaleTimeString()}{' '}
													-{' '}
													{receipt.endTime.toLocaleTimeString()}
												</p>
											</div>
										</div>
										<div className='flex items-center gap-2'>
											<Download className='h-4 w-4 text-muted-foreground' />
											<div>
												<p className='text-sm font-medium'>
													₦{receipt.amount.toFixed(2)}
												</p>
												<p className='text-xs text-muted-foreground'>
													via{' '}
													{receipt.paymentMethod.toUpperCase()}
												</p>
											</div>
										</div>
									</div>

									<div className='flex gap-2'>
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
										>
											<Download className='h-4 w-4 mr-2' />
											Download PDF
										</Button>
									</div>
								</CardContent>
							</Card>
						))}
					</div>
				)}
			</main>
		</div>
	);
}
