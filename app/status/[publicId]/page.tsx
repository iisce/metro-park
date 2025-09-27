'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { QRCodeDisplay } from '@/components/shared/qr-code-display';
import {
	Car,
	Clock,
	MapPin,
	CheckCircle,
	AlertCircle,
	XCircle,
} from 'lucide-react';
import Link from 'next/link';
import { useParams } from 'next/navigation';

export default function PublicStatusPage() {
	const params = useParams();
	const publicId = params?.publicId as string;

	if (!publicId) {
		return (
			<div className='min-h-screen flex items-center justify-center'>
				<p className='text-muted-foreground'>No session ID provided.</p>
			</div>
		);
	}

	return <PublicStatusPageClient publicId={publicId} />;
}

function PublicStatusPageClient({ publicId }: { publicId: string }) {
	// Mock data - in real app, fetch based on publicId
	const [sessionData] = useState({
		id: publicId,
		plateNumber: 'ABC-123',
		vehicle: 'Toyota Camry (Blue)',
		zone: 'Zone A - Downtown Core',
		startTime: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
		endTime: new Date(Date.now() + 1 * 60 * 60 * 1000), // 1 hour from now
		amount: 15.0,
		status: 'active' as 'active' | 'expired' | 'invalid',
		qrCode: `MP-${publicId.toUpperCase()}`,
	});

	const getStatusInfo = () => {
		const now = new Date();
		const timeRemaining = sessionData.endTime.getTime() - now.getTime();

		if (sessionData.status === 'invalid') {
			return {
				icon: <XCircle className='h-8 w-8 text-red-500' />,
				title: 'Invalid Session',
				description: 'This parking session is not valid',
				color: 'text-red-600',
				bgColor: 'bg-red-50 border-red-200',
				badge: 'destructive' as const,
			};
		}

		if (timeRemaining <= 0) {
			return {
				icon: <AlertCircle className='h-8 w-8 text-orange-500' />,
				title: 'Session Expired',
				description: 'This parking session has expired',
				color: 'text-orange-600',
				bgColor: 'bg-orange-50 border-orange-200',
				badge: 'secondary' as const,
			};
		}

		return {
			icon: <CheckCircle className='h-8 w-8 text-green-500' />,
			title: 'Valid Parking',
			description: 'This parking session is currently active',
			color: 'text-green-600',
			bgColor: 'bg-green-50 border-green-200',
			badge: 'default' as const,
		};
	};

	const getTimeRemaining = () => {
		const now = new Date();
		const diff = sessionData.endTime.getTime() - now.getTime();

		if (diff <= 0) return 'Expired';

		const hours = Math.floor(diff / (1000 * 60 * 60));
		const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

		if (hours > 0) return `${hours}h ${minutes}m remaining`;
		return `${minutes}m remaining`;
	};

	const statusInfo = getStatusInfo();

	return (
		<div className='min-h-screen bg-background'>
			{/* Header */}
			<div className='border-b'>
				<div className='container mx-auto px-4 py-4'>
					<div className='flex items-center justify-between'>
						<Link
							href='/'
							className='flex items-center space-x-2'
						>
							<Car className='h-6 w-6 text-primary' />
							<span className='text-xl font-bold text-primary'>
								MetroPark
							</span>
						</Link>
						<div className='text-sm text-muted-foreground'>
							Public Status Check
						</div>
					</div>
				</div>
			</div>

			<main className='container mx-auto px-4 py-8 max-w-2xl'>
				{/* Status Header */}
				<Card className={`mb-6 ${statusInfo.bgColor}`}>
					<CardContent className='text-center py-8'>
						<div className='mb-4'>{statusInfo.icon}</div>
						<h1
							className={`text-2xl font-bold mb-2 ${statusInfo.color}`}
						>
							{statusInfo.title}
						</h1>
						<p className='text-muted-foreground mb-4'>
							{statusInfo.description}
						</p>
						<Badge
							variant={statusInfo.badge}
							className='text-sm'
						>
							Session ID: {sessionData.id}
						</Badge>
					</CardContent>
				</Card>

				{/* Session Details */}
				<Card className='mb-6'>
					<CardHeader>
						<CardTitle>Parking Session Details</CardTitle>
					</CardHeader>
					<CardContent className='space-y-4'>
						<div className='flex items-center gap-3'>
							<Car className='h-5 w-5 text-muted-foreground' />
							<div>
								<p className='font-medium'>
									{sessionData.plateNumber}
								</p>
								<p className='text-sm text-muted-foreground'>
									{sessionData.vehicle}
								</p>
							</div>
						</div>

						<div className='flex items-center gap-3'>
							<MapPin className='h-5 w-5 text-muted-foreground' />
							<div>
								<p className='font-medium'>
									{sessionData.zone}
								</p>
								<p className='text-sm text-muted-foreground'>
									Parking Location
								</p>
							</div>
						</div>

						<div className='flex items-center gap-3'>
							<Clock className='h-5 w-5 text-muted-foreground' />
							<div>
								<p className='font-medium'>
									{getTimeRemaining()}
								</p>
								<p className='text-sm text-muted-foreground'>
									Valid until{' '}
									{sessionData.endTime.toLocaleString()}
								</p>
							</div>
						</div>

						<div className='border-t pt-4'>
							<div className='flex justify-between items-center'>
								<span className='text-muted-foreground'>
									Amount Paid:
								</span>
								<span className='font-semibold text-lg'>
									${sessionData.amount.toFixed(2)}
								</span>
							</div>
							<div className='flex justify-between items-center'>
								<span className='text-muted-foreground'>
									Started:
								</span>
								<span>
									{sessionData.startTime.toLocaleString()}
								</span>
							</div>
						</div>
					</CardContent>
				</Card>

				{/* QR Code */}
				{sessionData.status === 'active' && (
					<Card>
						<CardHeader>
							<CardTitle className='text-center'>
								Verification QR Code
							</CardTitle>
						</CardHeader>
						<CardContent className='text-center'>
							<QRCodeDisplay
								value={sessionData.qrCode}
								size={200}
								className='mx-auto'
							/>
							<p className='text-sm text-muted-foreground mt-4'>
								This QR code can be scanned by enforcement
								officers for verification
							</p>
						</CardContent>
					</Card>
				)}

				{/* Footer */}
				<div className='text-center mt-8 text-sm text-muted-foreground'>
					<p>
						Need help?{' '}
						<Link
							href='/support'
							className='text-primary hover:underline'
						>
							Contact Support
						</Link>
					</p>
					<p className='mt-2'>
						© 2024 MetroPark. All rights reserved.
					</p>
				</div>
			</main>
		</div>
	);
}
