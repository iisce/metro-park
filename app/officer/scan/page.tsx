'use client';

import { useState, useRef, useEffect } from 'react';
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
import { Alert, AlertDescription } from '@/components/ui/alert';
import {
	ArrowLeft,
	Camera,
	Scan,
	CheckCircle,
	AlertTriangle,
	Flashlight,
} from 'lucide-react';
import type { User } from '@/lib/types';

export default function ScanPage() {
	const router = useRouter();
	const videoRef = useRef<HTMLVideoElement>(null);
	const canvasRef = useRef<HTMLCanvasElement>(null);
	const [user] = useState<User>({
		id: '1',
		email: 'officer@metropark.com',
		role: 'officer',
		firstName: 'Mike',
		lastName: 'Rodriguez',
		createdAt: new Date(),
		updatedAt: new Date(),
	});

	const [isScanning, setIsScanning] = useState(false);
	const [scanResult, setScanResult] = useState<{
		type: 'valid' | 'expired' | 'invalid';
		message: string;
		details?: any;
	} | null>(null);
	const [error, setError] = useState('');
	const [flashlightOn, setFlashlightOn] = useState(false);

	const handleLogout = () => {
		router.push('/login');
	};

	const startCamera = async () => {
		try {
			setError('');
			const stream = await navigator.mediaDevices.getUserMedia({
				video: { facingMode: 'environment' }, // Use back camera on mobile
				audio: false,
			});

			if (videoRef.current) {
				videoRef.current.srcObject = stream;
				videoRef.current.play();
				setIsScanning(true);
			}
		} catch (err) {
			setError('Unable to access camera. Please check permissions.');
		}
	};

	const stopCamera = () => {
		if (videoRef.current?.srcObject) {
			const stream = videoRef.current.srcObject as MediaStream;
			stream.getTracks().forEach((track) => track.stop());
			videoRef.current.srcObject = null;
		}
		setIsScanning(false);
	};

	const captureAndScan = () => {
		if (!videoRef.current || !canvasRef.current) return;

		const canvas = canvasRef.current;
		const video = videoRef.current;
		const context = canvas.getContext('2d');

		if (context) {
			canvas.width = video.videoWidth;
			canvas.height = video.videoHeight;
			context.drawImage(video, 0, 0);

			// Mock QR code scanning - in real app, use a QR code library
			const mockScanResult = Math.random();
			if (mockScanResult > 0.7) {
				// Valid parking
				setScanResult({
					type: 'valid',
					message: 'Valid Parking Session',
					details: {
						plateNumber: 'ABC-123',
						zone: 'Zone A',
						expiresAt: new Date(
							Date.now() + 2 * 60 * 60 * 1000
						).toLocaleTimeString(),
						amount: '$15.00',
					},
				});
			} else if (mockScanResult > 0.4) {
				// Expired parking
				setScanResult({
					type: 'expired',
					message: 'Expired Parking Session',
					details: {
						plateNumber: 'XYZ-789',
						zone: 'Zone B',
						expiredAt: new Date(
							Date.now() - 30 * 60 * 1000
						).toLocaleTimeString(),
						amount: '$10.00',
					},
				});
			} else {
				// Invalid QR code
				setScanResult({
					type: 'invalid',
					message: 'Invalid QR Code',
					details: null,
				});
			}

			stopCamera();
		}
	};

	const toggleFlashlight = async () => {
		try {
			if (videoRef.current?.srcObject) {
				const stream = videoRef.current.srcObject as MediaStream;
				const track = stream.getVideoTracks()[0];
				const capabilities = track.getCapabilities();

				if ((capabilities as any).torch) {
					await track.applyConstraints({
						advanced: [{ torch: !flashlightOn } as any],
					});
					setFlashlightOn(!flashlightOn);
				}
			}
		} catch (err) {
			console.log('Flashlight not supported');
		}
	};

	useEffect(() => {
		return () => {
			stopCamera();
		};
	}, []);

	return (
		<div className='min-h-screen bg-background'>
			<AppHeader
				user={user}
				title='QR Code Scanner'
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

				<Card>
					<CardHeader>
						<CardTitle className='flex items-center gap-2'>
							<Scan className='h-5 w-5' />
							Scan Parking QR Code
						</CardTitle>
						<CardDescription>
							Point your camera at the QR code to verify parking
							status
						</CardDescription>
					</CardHeader>
					<CardContent className='space-y-6'>
						{/* Camera View */}
						<div className='relative'>
							<div className='aspect-square bg-muted rounded-lg overflow-hidden relative'>
								{isScanning ? (
									<>
										<video
											ref={videoRef}
											className='w-full h-full object-cover'
											playsInline
											muted
											autoPlay
										/>
										{/* Scanning overlay */}
										<div className='absolute inset-0 flex items-center justify-center'>
											<div className='w-48 h-48 border-2 border-white rounded-lg relative'>
												<div className='absolute top-0 left-0 w-6 h-6 border-t-4 border-l-4 border-primary rounded-tl-lg'></div>
												<div className='absolute top-0 right-0 w-6 h-6 border-t-4 border-r-4 border-primary rounded-tr-lg'></div>
												<div className='absolute bottom-0 left-0 w-6 h-6 border-b-4 border-l-4 border-primary rounded-bl-lg'></div>
												<div className='absolute bottom-0 right-0 w-6 h-6 border-b-4 border-r-4 border-primary rounded-br-lg'></div>
											</div>
										</div>
									</>
								) : (
									<div className='w-full h-full flex items-center justify-center'>
										<div className='text-center'>
											<Camera className='h-16 w-16 text-muted-foreground mx-auto mb-4' />
											<p className='text-muted-foreground'>
												Camera not active
											</p>
										</div>
									</div>
								)}
							</div>

							{/* Hidden canvas for capture */}
							<canvas
								ref={canvasRef}
								className='hidden'
							/>
						</div>

						{/* Controls */}
						<div className='space-y-4'>
							{!isScanning ? (
								<Button
									onClick={startCamera}
									className='w-full'
									size='lg'
								>
									<Camera className='h-5 w-5 mr-2' />
									Start Camera
								</Button>
							) : (
								<div className='grid grid-cols-2 gap-4'>
									<Button
										onClick={captureAndScan}
										className='flex-1'
										size='lg'
									>
										<Scan className='h-5 w-5 mr-2' />
										Scan QR Code
									</Button>
									<Button
										onClick={stopCamera}
										variant='outline'
										className='flex-1 bg-transparent'
										size='lg'
									>
										Stop Camera
									</Button>
								</div>
							)}

							{isScanning && (
								<Button
									onClick={toggleFlashlight}
									variant='outline'
									className='w-full bg-transparent'
								>
									<Flashlight
										className={`h-4 w-4 mr-2 ${
											flashlightOn
												? 'text-yellow-500'
												: ''
										}`}
									/>
									{flashlightOn ? 'Turn Off' : 'Turn On'}{' '}
									Flashlight
								</Button>
							)}
						</div>

						{error && (
							<Alert variant='destructive'>
								<AlertTriangle className='h-4 w-4' />
								<AlertDescription>{error}</AlertDescription>
							</Alert>
						)}

						{/* Scan Result */}
						{scanResult && (
							<Card
								className={`border-2 ${
									scanResult.type === 'valid'
										? 'border-green-500 bg-green-50'
										: scanResult.type === 'expired'
										? 'border-red-500 bg-red-50'
										: 'border-yellow-500 bg-yellow-50'
								}`}
							>
								<CardContent className='pt-6'>
									<div className='flex items-center gap-3 mb-4'>
										{scanResult.type === 'valid' ? (
											<CheckCircle className='h-8 w-8 text-green-600' />
										) : (
											<AlertTriangle className='h-8 w-8 text-red-600' />
										)}
										<div>
											<h3 className='font-semibold text-lg'>
												{scanResult.message}
											</h3>
										</div>
									</div>

									{scanResult.details && (
										<div className='space-y-2 text-sm'>
											<div className='flex justify-between'>
												<span>Plate Number:</span>
												<span className='font-medium'>
													{
														scanResult.details
															.plateNumber
													}
												</span>
											</div>
											<div className='flex justify-between'>
												<span>Zone:</span>
												<span className='font-medium'>
													{scanResult.details.zone}
												</span>
											</div>
											<div className='flex justify-between'>
												<span>Amount:</span>
												<span className='font-medium'>
													{scanResult.details.amount}
												</span>
											</div>
											<div className='flex justify-between'>
												<span>
													{scanResult.type === 'valid'
														? 'Expires At:'
														: 'Expired At:'}
												</span>
												<span className='font-medium'>
													{scanResult.type === 'valid'
														? scanResult.details
																.expiresAt
														: scanResult.details
																.expiredAt}
												</span>
											</div>
										</div>
									)}

									<div className='mt-4 space-y-2'>
										{scanResult.type === 'expired' && (
											<Button
												onClick={() =>
													router.push(
														'/officer/violation'
													)
												}
												variant='destructive'
												className='w-full'
											>
												Issue Violation
											</Button>
										)}
										<Button
											onClick={() => setScanResult(null)}
											variant='outline'
											className='w-full'
										>
											Scan Another Code
										</Button>
									</div>
								</CardContent>
							</Card>
						)}
					</CardContent>
				</Card>
			</main>
		</div>
	);
}
