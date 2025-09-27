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
import {
	Scan,
	AlertTriangle,
	CheckCircle,
	Clock,
	Car,
	FileText,
} from 'lucide-react';
import type { User, Violation } from '@/lib/types';

export default function OfficerDashboard() {
	const router = useRouter();
	const [user] = useState<User>({
		id: '1',
		email: 'officer@metropark.com',
		role: 'officer',
		firstName: 'Mike',
		lastName: 'Rodriguez',
		createdAt: new Date(),
		updatedAt: new Date(),
	});

	const [todayStats] = useState({
		scansCompleted: 47,
		violationsIssued: 8,
		validParkingFound: 39,
		hoursOnDuty: 6.5,
	});

	const [recentViolations] = useState<Violation[]>([
		{
			id: '1',
			officerId: '1',
			plateNumber: 'ABC-123',
			zoneId: 'zone-a',
			violationType: 'expired',
			amount: 25.0,
			status: 'pending',
			evidenceUrl: '/evidence/violation-1.jpg',
			createdAt: new Date(Date.now() - 30 * 60 * 1000),
		},
		{
			id: '2',
			officerId: '1',
			plateNumber: 'XYZ-789',
			zoneId: 'zone-b',
			violationType: 'no_payment',
			amount: 35.0,
			status: 'pending',
			evidenceUrl: '/evidence/violation-2.jpg',
			createdAt: new Date(Date.now() - 45 * 60 * 1000),
		},
	]);

	const handleLogout = () => {
		router.push('/login');
	};

	const getViolationTypeLabel = (type: string) => {
		switch (type) {
			case 'expired':
				return 'Expired Parking';
			case 'no_payment':
				return 'No Payment';
			case 'invalid_zone':
				return 'Invalid Zone';
			default:
				return type;
		}
	};

	const getStatusColor = (status: string) => {
		switch (status) {
			case 'pending':
				return 'secondary';
			case 'paid':
				return 'default';
			case 'disputed':
				return 'destructive';
			default:
				return 'secondary';
		}
	};

	return (
		<div className='min-h-screen bg-background'>
			<AppHeader
				user={user}
				title='Enforcement Dashboard'
				onLogout={handleLogout}
			/>

			<main className='container mx-auto p-4 md:p-6 space-y-6'>
				{/* Today's Stats */}
				<div className='grid grid-cols-2 md:grid-cols-4 gap-4'>
					<Card>
						<CardContent className='pt-6'>
							<div className='flex items-center justify-between'>
								<div>
									<p className='text-2xl font-bold'>
										{todayStats.scansCompleted}
									</p>
									<p className='text-sm text-muted-foreground'>
										Scans Today
									</p>
								</div>
								<Scan className='h-8 w-8 text-muted-foreground' />
							</div>
						</CardContent>
					</Card>

					<Card>
						<CardContent className='pt-6'>
							<div className='flex items-center justify-between'>
								<div>
									<p className='text-2xl font-bold'>
										{todayStats.violationsIssued}
									</p>
									<p className='text-sm text-muted-foreground'>
										Violations
									</p>
								</div>
								<AlertTriangle className='h-8 w-8 text-muted-foreground' />
							</div>
						</CardContent>
					</Card>

					<Card>
						<CardContent className='pt-6'>
							<div className='flex items-center justify-between'>
								<div>
									<p className='text-2xl font-bold'>
										{todayStats.validParkingFound}
									</p>
									<p className='text-sm text-muted-foreground'>
										Valid Parking
									</p>
								</div>
								<CheckCircle className='h-8 w-8 text-muted-foreground' />
							</div>
						</CardContent>
					</Card>

					<Card>
						<CardContent className='pt-6'>
							<div className='flex items-center justify-between'>
								<div>
									<p className='text-2xl font-bold'>
										{todayStats.hoursOnDuty}h
									</p>
									<p className='text-sm text-muted-foreground'>
										On Duty
									</p>
								</div>
								<Clock className='h-8 w-8 text-muted-foreground' />
							</div>
						</CardContent>
					</Card>
				</div>

				{/* Quick Actions - Mobile First Design */}
				<div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
					<Button
						onClick={() => router.push('/officer/scan')}
						className='h-24 flex-col gap-3 text-lg'
						size='lg'
					>
						<Scan className='h-8 w-8' />
						<span>Scan QR Code</span>
					</Button>

					<Button
						variant='outline'
						onClick={() => router.push('/officer/plate-check')}
						className='h-24 flex-col gap-3 text-lg'
						size='lg'
					>
						<Car className='h-8 w-8' />
						<span>Check Plate</span>
					</Button>
				</div>

				<div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
					<Button
						variant='outline'
						onClick={() => router.push('/officer/violation')}
						className='h-20 flex-col gap-2'
					>
						<AlertTriangle className='h-6 w-6' />
						<span>Issue Violation</span>
					</Button>

					<Button
						variant='outline'
						onClick={() => router.push('/officer/violations')}
						className='h-20 flex-col gap-2'
					>
						<FileText className='h-6 w-6' />
						<span>My Violations</span>
					</Button>
				</div>

				{/* Recent Violations */}
				<Card>
					<CardHeader>
						<CardTitle className='flex items-center gap-2'>
							<AlertTriangle className='h-5 w-5' />
							Recent Violations
						</CardTitle>
						<CardDescription>
							Violations issued today
						</CardDescription>
					</CardHeader>
					<CardContent>
						{recentViolations.length === 0 ? (
							<div className='text-center py-8'>
								<CheckCircle className='h-12 w-12 text-muted-foreground mx-auto mb-4' />
								<p className='text-muted-foreground'>
									No violations issued today
								</p>
								<p className='text-sm text-muted-foreground'>
									Keep up the good work!
								</p>
							</div>
						) : (
							<div className='space-y-4'>
								{recentViolations.map((violation) => (
									<div
										key={violation.id}
										className='border rounded-lg p-4'
									>
										<div className='flex items-start justify-between'>
											<div className='space-y-2'>
												<div className='flex items-center gap-2'>
													<Badge
														variant={getStatusColor(
															violation.status
														)}
													>
														{violation.status.toUpperCase()}
													</Badge>
													<span className='font-medium'>
														{getViolationTypeLabel(
															violation.violationType
														)}
													</span>
												</div>

												<div className='text-sm text-muted-foreground'>
													<p>
														Plate:{' '}
														{violation.plateNumber}
													</p>
													<p>
														Zone:{' '}
														{violation.zoneId.toUpperCase()}
													</p>
													<p>
														Time:{' '}
														{violation.createdAt.toLocaleTimeString()}
													</p>
												</div>
											</div>

											<div className='text-right'>
												<p className='font-semibold'>
													$
													{violation.amount.toFixed(
														2
													)}
												</p>
												<Button
													variant='outline'
													size='sm'
													onClick={() =>
														router.push(
															`/officer/violations/${violation.id}`
														)
													}
													className='mt-2'
												>
													View Details
												</Button>
											</div>
										</div>
									</div>
								))}

								<Button
									variant='outline'
									onClick={() =>
										router.push('/officer/violations')
									}
									className='w-full'
								>
									View All Violations
								</Button>
							</div>
						)}
					</CardContent>
				</Card>

				{/* Performance Summary */}
				<Card>
					<CardHeader>
						<CardTitle className='flex items-center gap-2'>
							<CheckCircle className='h-5 w-5' />
							Today&apos;s Performance
						</CardTitle>
						<CardDescription>
							Your enforcement activity summary
						</CardDescription>
					</CardHeader>
					<CardContent>
						<div className='grid grid-cols-2 gap-4'>
							<div className='text-center p-4 border rounded-lg'>
								<p className='text-2xl font-bold text-green-600'>
									{(
										(todayStats.validParkingFound /
											todayStats.scansCompleted) *
										100
									).toFixed(0)}
									%
								</p>
								<p className='text-sm text-muted-foreground'>
									Compliance Rate
								</p>
							</div>

							<div className='text-center p-4 border rounded-lg'>
								<p className='text-2xl font-bold'>
									{(
										todayStats.scansCompleted /
										todayStats.hoursOnDuty
									).toFixed(1)}
								</p>
								<p className='text-sm text-muted-foreground'>
									Scans per Hour
								</p>
							</div>
						</div>

						<div className='mt-4 p-4 bg-muted/50 rounded-lg'>
							<p className='text-sm text-muted-foreground text-center'>
								Great work! You&apos;ve maintained a high
								compliance rate while staying efficient.
							</p>
						</div>
					</CardContent>
				</Card>
			</main>
		</div>
	);
}
