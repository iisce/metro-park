'use client';

import { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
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
import { Label } from '@/components/ui/label';
import { QRCodeDisplay } from '@/components/shared/qr-code-display';
import {
	ArrowLeft,
	Download,
	Share,
	Clock,
	Car,
	MapPin,
	CreditCard,
} from 'lucide-react';
import type { User, ParkingSession, Vehicle } from '@/lib/types';

export default function ReceiptPage() {
	const params = useParams();
	const id = params?.id as string;

	if (!id) {
		return (
			<div className='min-h-screen flex items-center justify-center'>
				<p className='text-muted-foreground'>No receipt ID provided.</p>
			</div>
		);
	}

	return <ReceiptPageClient id={id} />;
}

function ReceiptPageClient({ id }: { id: string }) {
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

	// Mock data - in real app, fetch based on ID
	const [session] = useState<ParkingSession>({
		id: id,
		userId: '1',
		vehicleId: '1',
		zoneId: 'zone-a',
		startTime: new Date(Date.now() - 30 * 60 * 1000), // 30 minutes ago
		endTime: new Date(Date.now() + 2.5 * 60 * 60 * 1000), // 2.5 hours from now
		amount: 15.0,
		paymentMethod: 'pssp',
		status: 'active',
		qrCode: `MP-${id.toUpperCase()}-${Date.now()}`,
		receiptUrl: `/receipts/${id}.pdf`,
		createdAt: new Date(),
	});

	const [vehicle] = useState<Vehicle>({
		id: '1',
		userId: '1',
		plateNumber: 'ABC-123',
		make: 'Toyota',
		model: 'Camry',
		color: 'Blue',
		isActive: true,
		createdAt: new Date(),
	});

	const handleLogout = () => {
		router.push('/login');
	};

	const handleShare = async () => {
		if (navigator.share) {
			try {
				await navigator.share({
					title: 'MetroPark Receipt',
					text: `Parking receipt for ${vehicle.plateNumber}`,
					url: window.location.href,
				});
			} catch (err) {
				console.log('Error sharing:', err);
			}
		} else {
			// Fallback: copy to clipboard
			navigator.clipboard.writeText(window.location.href);
		}
	};

	const getTimeRemaining = () => {
		const now = new Date();
		const diff = session.endTime.getTime() - now.getTime();
		const hours = Math.floor(diff / (1000 * 60 * 60));
		const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

		if (diff <= 0) return 'Expired';
		if (hours > 0) return `${hours}h ${minutes}m remaining`;
		return `${minutes}m remaining`;
	};

	return (
		<div className='min-h-screen bg-background'>
			<AppHeader
				user={user}
				title='Parking Receipt'
				onLogout={handleLogout}
			/>

			<main className='container mx-auto p-4 md:p-6 max-w-2xl'>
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

				{/* Receipt Header */}
				<Card className='mb-6'>
					<CardHeader className='text-center'>
						<CardTitle className='text-2xl'>
							MetroPark Receipt
						</CardTitle>
						<CardDescription>
							Session ID: {session.id}
						</CardDescription>
						<Badge
							variant={
								session.status === 'active'
									? 'default'
									: 'secondary'
							}
							className='mx-auto w-fit'
						>
							{session.status.toUpperCase()}
						</Badge>
					</CardHeader>
				</Card>

				{/* QR Code */}
				<QRCodeDisplay
					value={session.qrCode}
					title='Show this QR code to enforcement officers'
					description='This code proves your valid parking payment'
					className='mb-6'
				/>

				{/* Session Details */}
				<Card className='mb-6'>
					<CardHeader>
						<CardTitle className='flex items-center gap-2'>
							<Clock className='h-5 w-5' />
							Session Details
						</CardTitle>
					</CardHeader>
					<CardContent className='space-y-4'>
						<div className='grid grid-cols-2 gap-4'>
							<div>
								<Label className='text-sm text-muted-foreground'>
									Start Time
								</Label>
								<p className='font-medium'>
									{session.startTime.toLocaleString()}
								</p>
							</div>
							<div>
								<Label className='text-sm text-muted-foreground'>
									End Time
								</Label>
								<p className='font-medium'>
									{session.endTime.toLocaleString()}
								</p>
							</div>
						</div>

						<div className='flex items-center justify-between p-3 bg-muted rounded-lg'>
							<div className='flex items-center gap-2'>
								<Clock className='h-4 w-4' />
								<span>Time Remaining</span>
							</div>
							<span className='font-semibold text-lg'>
								{getTimeRemaining()}
							</span>
						</div>
					</CardContent>
				</Card>

				{/* Vehicle & Location */}
				<Card className='mb-6'>
					<CardContent className='pt-6 space-y-4'>
						<div className='flex items-center gap-3'>
							<Car className='h-5 w-5 text-muted-foreground' />
							<div>
								<p className='font-medium'>
									{vehicle.plateNumber}
								</p>
								<p className='text-sm text-muted-foreground'>
									{vehicle.make} {vehicle.model} •{' '}
									{vehicle.color}
								</p>
							</div>
						</div>

						<div className='flex items-center gap-3'>
							<MapPin className='h-5 w-5 text-muted-foreground' />
							<div>
								<p className='font-medium'>
									Zone {session.zoneId.toUpperCase()}
								</p>
								<p className='text-sm text-muted-foreground'>
									Downtown Area
								</p>
							</div>
						</div>

						<div className='flex items-center gap-3'>
							<CreditCard className='h-5 w-5 text-muted-foreground' />
							<div>
								<p className='font-medium'>
									${session.amount.toFixed(2)}
								</p>
								<p className='text-sm text-muted-foreground'>
									Paid via{' '}
									{session.paymentMethod.toUpperCase()}
								</p>
							</div>
						</div>
					</CardContent>
				</Card>

				{/* Actions */}
				<div className='grid grid-cols-2 gap-4'>
					<Button
						variant='outline'
						onClick={handleShare}
					>
						<Share className='h-4 w-4 mr-2' />
						Share
					</Button>
					<Button variant='outline'>
						<Download className='h-4 w-4 mr-2' />
						Download PDF
					</Button>
				</div>
			</main>
		</div>
	);
}
