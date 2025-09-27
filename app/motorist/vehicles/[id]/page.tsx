'use client';

import { useState } from 'react';
import { notFound, useParams, useRouter } from 'next/navigation';
import { AppHeader } from '@/components/layout/app-header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
	ArrowLeft,
	Car,
	Edit,
	Trash2,
	Calendar,
	MapPin,
	Clock,
} from 'lucide-react';
import { ConfirmationDialog } from '@/components/shared/confirmation-dialog';
import { toast } from 'sonner';
import type { User, Vehicle, ParkingSession } from '@/lib/types';

export default function VehicleDetailPage() {
	const params = useParams();
	const id = params?.id as string;

	if (!id) return notFound();
	return <VehicleDetailPageClient id={id} />;
}

function VehicleDetailPageClient({ id }: { id: string }) {
	const router = useRouter();
	const [showDeleteDialog, setShowDeleteDialog] = useState(false);
	const [isDeleting, setIsDeleting] = useState(false);
	const [user] = useState<User>({
		id: '1',
		email: 'john.doe@example.com',
		role: 'motorist',
		firstName: 'John',
		lastName: 'Doe',
		createdAt: new Date(),
		updatedAt: new Date(),
	});

	// Mock vehicle data
	const [vehicle] = useState<Vehicle>({
		id: id,
		userId: '1',
		plateNumber: 'ABC-123',
		make: 'Toyota',
		model: 'Camry',
		color: 'Blue',
		isActive: true,
		createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000), // 30 days ago
	});

	// Mock recent sessions for this vehicle
	const [recentSessions] = useState<ParkingSession[]>([
		{
			id: 'session-1',
			userId: '1',
			vehicleId: id,
			zoneId: 'zone-a',
			startTime: new Date(Date.now() - 24 * 60 * 60 * 1000),
			endTime: new Date(Date.now() - 21 * 60 * 60 * 1000),
			amount: 15.0,
			paymentMethod: 'pssp',
			status: 'expired',
			qrCode: 'MP-SESSION-1',
			receiptUrl: '/receipts/session-1.pdf',
			createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000),
		},
		{
			id: 'session-2',
			userId: '1',
			vehicleId: id,
			zoneId: 'zone-b',
			startTime: new Date(Date.now() - 48 * 60 * 60 * 1000),
			endTime: new Date(Date.now() - 45 * 60 * 60 * 1000),
			amount: 20.0,
			paymentMethod: 'pssp',
			status: 'expired',
			qrCode: 'MP-SESSION-2',
			receiptUrl: '/receipts/session-2.pdf',
			createdAt: new Date(Date.now() - 48 * 60 * 60 * 1000),
		},
	]);

	const handleLogout = () => {
		router.push('/login');
	};

	const handleDelete = async () => {
		setIsDeleting(true);
		try {
			// Simulate API call
			await new Promise((resolve) => setTimeout(resolve, 1000));

			console.log('[v0] Deleting vehicle:', id);
			toast.success('Vehicle deleted successfully!');
			router.push('/motorist/vehicles');
		} catch (error) {
			console.error('[v0] Error deleting vehicle:', error);
			toast.error('Failed to delete vehicle. Please try again.');
		} finally {
			setIsDeleting(false);
			setShowDeleteDialog(false);
		}
	};

	const totalSpent = recentSessions.reduce(
		(sum, session) => sum + session.amount,
		0
	);

	return (
		<div className='min-h-screen bg-background'>
			<AppHeader
				user={user}
				title='Vehicle Details'
				onLogout={handleLogout}
			/>

			<main className='container mx-auto p-4 md:p-6 max-w-4xl'>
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

				{/* Vehicle Info */}
				<Card className='mb-6'>
					<CardHeader>
						<div className='flex items-start justify-between'>
							<div className='flex items-center gap-3'>
								<Car className='h-8 w-8 text-primary' />
								<div>
									<CardTitle className='text-2xl'>
										{vehicle.plateNumber}
									</CardTitle>
									<p className='text-muted-foreground'>
										{vehicle.make} {vehicle.model} •{' '}
										{vehicle.color}
									</p>
								</div>
							</div>
							<Badge
								variant={
									vehicle.isActive ? 'default' : 'secondary'
								}
							>
								{vehicle.isActive ? 'Active' : 'Inactive'}
							</Badge>
						</div>
					</CardHeader>
					<CardContent>
						<div className='grid grid-cols-1 md:grid-cols-3 gap-4 mb-6'>
							<div className='flex items-center gap-2'>
								<Calendar className='h-4 w-4 text-muted-foreground' />
								<div>
									<p className='text-sm font-medium'>Added</p>
									<p className='text-sm text-muted-foreground'>
										{vehicle.createdAt.toLocaleDateString()}
									</p>
								</div>
							</div>
							<div className='flex items-center gap-2'>
								<Clock className='h-4 w-4 text-muted-foreground' />
								<div>
									<p className='text-sm font-medium'>
										Total Sessions
									</p>
									<p className='text-sm text-muted-foreground'>
										{recentSessions.length}
									</p>
								</div>
							</div>
							<div className='flex items-center gap-2'>
								<MapPin className='h-4 w-4 text-muted-foreground' />
								<div>
									<p className='text-sm font-medium'>
										Total Spent
									</p>
									<p className='text-sm text-muted-foreground'>
										₦{totalSpent.toFixed(2)}
									</p>
								</div>
							</div>
						</div>

						<div className='flex gap-2'>
							<Button
								onClick={() =>
									router.push(`/motorist/vehicles/${id}/edit`)
								}
								className='flex-1'
							>
								<Edit className='h-4 w-4 mr-2' />
								Edit Vehicle
							</Button>
							<Button
								variant='destructive'
								onClick={() => setShowDeleteDialog(true)}
								className='flex-1'
							>
								<Trash2 className='h-4 w-4 mr-2' />
								Delete Vehicle
							</Button>
						</div>
					</CardContent>
				</Card>

				{/* Recent Sessions */}
				<Card>
					<CardHeader>
						<CardTitle>Recent Parking Sessions</CardTitle>
					</CardHeader>
					<CardContent>
						{recentSessions.length === 0 ? (
							<div className='text-center py-8'>
								<Car className='h-12 w-12 text-muted-foreground mx-auto mb-4' />
								<p className='text-muted-foreground'>
									No parking sessions yet
								</p>
							</div>
						) : (
							<div className='space-y-4'>
								{recentSessions.map((session) => (
									<div
										key={session.id}
										className='flex items-center justify-between p-4 border rounded-lg'
									>
										<div className='flex items-center gap-3'>
											<MapPin className='h-4 w-4 text-muted-foreground' />
											<div>
												<p className='font-medium'>
													Zone{' '}
													{session.zoneId.toUpperCase()}
												</p>
												<p className='text-sm text-muted-foreground'>
													{session.startTime.toLocaleDateString()}{' '}
													•
													{session.startTime.toLocaleTimeString()}{' '}
													-{' '}
													{session.endTime.toLocaleTimeString()}
												</p>
											</div>
										</div>
										<div className='text-right'>
											<p className='font-medium'>
												₦{session.amount.toFixed(2)}
											</p>
											<Badge
												variant='outline'
												className='text-xs'
											>
												{session.status}
											</Badge>
										</div>
									</div>
								))}
							</div>
						)}
					</CardContent>
				</Card>

				<ConfirmationDialog
					open={showDeleteDialog}
					onOpenChange={setShowDeleteDialog}
					title='Delete Vehicle'
					description={`Are you sure you want to delete ${vehicle.plateNumber}? This action cannot be undone.`}
					confirmLabel='Delete'
					cancelLabel='Cancel'
					onConfirm={handleDelete}
					// isLoading={isDeleting}
					variant='destructive'
				/>
			</main>
		</div>
	);
}
