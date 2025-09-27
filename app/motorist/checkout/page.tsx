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
import { Separator } from '@/components/ui/separator';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import {
	CreditCard,
	Wallet,
	MapPin,
	DollarSign,
	Shield,
	ArrowRight,
} from 'lucide-react';
import type { User, Vehicle } from '@/lib/types';
import { useRouter, useSearchParams } from 'next/navigation';

export default function CheckoutPage() {
	const router = useRouter();
	const searchParams = useSearchParams();

	const [user] = useState<User>({
		id: '1',
		email: 'john.doe@example.com',
		role: 'motorist',
		firstName: 'John',
		lastName: 'Doe',
		createdAt: new Date(),
		updatedAt: new Date(),
	});

	const [vehicles] = useState<Vehicle[]>([
		{
			id: '1',
			userId: '1',
			plateNumber: 'ABC-123',
			make: 'Toyota',
			model: 'Camry',
			color: 'Blue',
			isActive: true,
			createdAt: new Date(),
		},
	]);

	const [paymentMethod, setPaymentMethod] = useState('pssp');
	const [isProcessing, setIsProcessing] = useState(false);

	// Extract booking details from URL params
	const bookingDetails = {
		zone: searchParams.get('zone') || '',
		vehicleId: searchParams.get('vehicle') || '',
		startDate: searchParams.get('startDate') || '',
		startTime: searchParams.get('startTime') || '',
		duration: searchParams.get('duration') || '',
		cost: Number.parseFloat(searchParams.get('cost') || '0'),
	};

	const zoneData = {
		'zone-a': { name: 'Zone A - Downtown Core', hourlyRate: 5.0 },
		'zone-b': { name: 'Zone B - Shopping District', hourlyRate: 3.5 },
		'zone-c': { name: 'Zone C - Residential Area', hourlyRate: 2.0 },
		'zone-d': { name: 'Zone D - Entertainment District', hourlyRate: 4.0 },
	};

	const currentZone = zoneData[bookingDetails.zone as keyof typeof zoneData];
	const selectedVehicle = vehicles.find(
		(v) => v.id === bookingDetails.vehicleId
	);

	const handleLogout = () => {
		router.push('/login');
	};

	const handlePayment = async () => {
		setIsProcessing(true);

		// Simulate payment processing
		setTimeout(() => {
			const sessionId = `MP-${Date.now()}-${Math.random()
				.toString(36)
				.substr(2, 9)}`;

			if (paymentMethod === 'pssp') {
				// Simulate PSSP redirect
				router.push(
					`/motorist/verify?session=${sessionId}&method=pssp`
				);
			} else {
				// Direct payment completion
				router.push(
					`/motorist/verify?session=${sessionId}&method=cash`
				);
			}
		}, 2000);
	};

	const formatDateTime = (date: string, time: string) => {
		const dateObj = new Date(`${date}T${time}`);
		return dateObj.toLocaleString();
	};

	const calculateEndTime = (
		startDate: string,
		startTime: string,
		duration: string
	) => {
		const startDateTime = new Date(`${startDate}T${startTime}`);
		const durationHours = Number.parseFloat(duration);
		const endDateTime = new Date(
			startDateTime.getTime() + durationHours * 60 * 60 * 1000
		);
		return endDateTime.toLocaleString();
	};

	if (!currentZone || !selectedVehicle) {
		return (
			<div className='min-h-screen bg-background'>
				<AppHeader
					user={user}
					title='Checkout'
					onLogout={handleLogout}
				/>
				<main className='container mx-auto p-4 md:p-6'>
					<Card>
						<CardContent className='text-center py-8'>
							<h3 className='text-lg font-semibold mb-2'>
								Invalid booking details
							</h3>
							<p className='text-muted-foreground mb-4'>
								Please start over with a new booking
							</p>
							<Button
								onClick={() =>
									router.push('/motorist/find-parking')
								}
							>
								Find Parking
							</Button>
						</CardContent>
					</Card>
				</main>
			</div>
		);
	}

	return (
		<div className='min-h-screen bg-background'>
			<AppHeader
				user={user}
				title='Checkout'
				onLogout={handleLogout}
			/>

			<main className='container mx-auto p-4 md:p-6 space-y-6'>
				{/* Booking Summary */}
				<Card>
					<CardHeader>
						<CardTitle className='flex items-center gap-2'>
							<MapPin className='h-5 w-5' />
							Booking Summary
						</CardTitle>
						<CardDescription>
							Review your parking details before payment
						</CardDescription>
					</CardHeader>
					<CardContent className='space-y-4'>
						<div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
							<div>
								<Label className='text-sm font-medium text-muted-foreground'>
									Parking Zone
								</Label>
								<p className='font-medium'>
									{currentZone.name}
								</p>
							</div>
							<div>
								<Label className='text-sm font-medium text-muted-foreground'>
									Vehicle
								</Label>
								<p className='font-medium'>
									{selectedVehicle.plateNumber} -{' '}
									{selectedVehicle.make}{' '}
									{selectedVehicle.model}
								</p>
							</div>
							<div>
								<Label className='text-sm font-medium text-muted-foreground'>
									Start Time
								</Label>
								<p className='font-medium'>
									{formatDateTime(
										bookingDetails.startDate,
										bookingDetails.startTime
									)}
								</p>
							</div>
							<div>
								<Label className='text-sm font-medium text-muted-foreground'>
									End Time
								</Label>
								<p className='font-medium'>
									{calculateEndTime(
										bookingDetails.startDate,
										bookingDetails.startTime,
										bookingDetails.duration
									)}
								</p>
							</div>
							<div>
								<Label className='text-sm font-medium text-muted-foreground'>
									Duration
								</Label>
								<p className='font-medium'>
									{bookingDetails.duration} hour
									{Number.parseFloat(
										bookingDetails.duration
									) !== 1
										? 's'
										: ''}
								</p>
							</div>
							<div>
								<Label className='text-sm font-medium text-muted-foreground'>
									Rate
								</Label>
								<p className='font-medium'>
									${currentZone.hourlyRate}/hour
								</p>
							</div>
						</div>

						<Separator />

						<div className='flex items-center justify-between'>
							<div className='flex items-center gap-2'>
								<DollarSign className='h-5 w-5 text-primary' />
								<span className='text-lg font-semibold'>
									Total Amount
								</span>
							</div>
							<div className='text-2xl font-bold text-primary'>
								${bookingDetails.cost.toFixed(2)}
							</div>
						</div>
					</CardContent>
				</Card>

				{/* Payment Method */}
				<Card>
					<CardHeader>
						<CardTitle className='flex items-center gap-2'>
							<CreditCard className='h-5 w-5' />
							Payment Method
						</CardTitle>
						<CardDescription>
							Choose how you&apos;d like to pay for your parking
						</CardDescription>
					</CardHeader>
					<CardContent>
						<RadioGroup
							value={paymentMethod}
							onValueChange={setPaymentMethod}
							className='space-y-4'
						>
							<div className='flex items-center space-x-2 p-4 border rounded-lg'>
								<RadioGroupItem
									value='pssp'
									id='pssp'
								/>
								<Label
									htmlFor='pssp'
									className='flex-1 cursor-pointer'
								>
									<div className='flex items-center justify-between'>
										<div>
											<div className='font-medium'>
												PSSP Payment Gateway
											</div>
											<div className='text-sm text-muted-foreground'>
												Secure payment via Philippine
												Standard Payment System
											</div>
										</div>
										<div className='flex items-center gap-2'>
											<Shield className='h-4 w-4 text-green-600' />
											<Badge variant='secondary'>
												Recommended
											</Badge>
										</div>
									</div>
								</Label>
							</div>

							<div className='flex items-center space-x-2 p-4 border rounded-lg'>
								<RadioGroupItem
									value='cash'
									id='cash'
								/>
								<Label
									htmlFor='cash'
									className='flex-1 cursor-pointer'
								>
									<div className='flex items-center justify-between'>
										<div>
											<div className='font-medium'>
												Cash Voucher
											</div>
											<div className='text-sm text-muted-foreground'>
												Pay with pre-purchased cash
												voucher
											</div>
										</div>
										<Wallet className='h-4 w-4 text-muted-foreground' />
									</div>
								</Label>
							</div>
						</RadioGroup>
					</CardContent>
				</Card>

				{/* Security Notice */}
				<Card className='bg-muted/50'>
					<CardContent className='p-4'>
						<div className='flex items-start gap-3'>
							<Shield className='h-5 w-5 text-primary mt-0.5' />
							<div>
								<h4 className='font-medium mb-1'>
									Secure Payment
								</h4>
								<p className='text-sm text-muted-foreground'>
									Your payment information is encrypted and
									processed securely. We never store your
									payment details.
								</p>
							</div>
						</div>
					</CardContent>
				</Card>

				{/* Action Buttons */}
				<div className='flex gap-4'>
					<Button
						variant='outline'
						onClick={() => router.back()}
						className='flex-1'
						disabled={isProcessing}
					>
						Back
					</Button>
					<Button
						onClick={handlePayment}
						className='flex-1'
						disabled={isProcessing}
					>
						{isProcessing ? (
							<span>Processing...</span>
						) : (
							<>
								<span>
									Pay ${bookingDetails.cost.toFixed(2)}
								</span>
								<ArrowRight className='h-4 w-4 ml-2' />
							</>
						)}
					</Button>
				</div>
			</main>
		</div>
	);
}
