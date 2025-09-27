'use client';

import type React from 'react';
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { LoadingSpinner } from '@/components/shared/loading-spinner';
import { Car, ArrowLeft, Shield } from 'lucide-react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';

export default function VerifyOTPPage() {
	const [otp, setOtp] = useState('');
	const [isLoading, setIsLoading] = useState(false);
	const [error, setError] = useState('');
	const [timeLeft, setTimeLeft] = useState(300); // 5 minutes
	const router = useRouter();
	const searchParams = useSearchParams();

	const email = searchParams.get('email') || '';

	useEffect(() => {
		if (timeLeft > 0) {
			const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
			return () => clearTimeout(timer);
		}
	}, [timeLeft]);

	const formatTime = (seconds: number) => {
		const mins = Math.floor(seconds / 60);
		const secs = seconds % 60;
		return `${mins}:${secs.toString().padStart(2, '0')}`;
	};

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		setIsLoading(true);
		setError('');

		try {
			if (otp.length !== 6) {
				throw new Error('Please enter a valid 6-digit code');
			}

			// TODO: Replace with actual OTP verification logic
			// Simulate API call
			await new Promise((resolve) => setTimeout(resolve, 2000));

			// Redirect to dashboard or intended page
			router.push('/motorist');
		} catch (err) {
			setError(
				err instanceof Error ? err.message : 'Invalid verification code'
			);
		} finally {
			setIsLoading(false);
		}
	};

	const handleResendOTP = async () => {
		setIsLoading(true);
		setError('');

		try {
			// TODO: Replace with actual resend OTP logic
			await new Promise((resolve) => setTimeout(resolve, 1000));
			setTimeLeft(300); // Reset timer
		} catch (err) {
			setError('Failed to resend code. Please try again.');
		} finally {
			setIsLoading(false);
		}
	};

	return (
		<div className='min-h-screen bg-background flex items-center justify-center p-4'>
			<div className='w-full max-w-md'>
				{/* Header */}
				<div className='text-center mb-8'>
					<Link
						href='/auth/sign-in'
						className='inline-flex items-center space-x-2 text-primary hover:text-primary/80 mb-4'
					>
						<ArrowLeft className='h-4 w-4' />
						<span>Back to Sign In</span>
					</Link>
					<div className='flex items-center justify-center space-x-2 mb-4'>
						<Car className='h-8 w-8 text-primary' />
						<span className='text-2xl font-bold text-primary'>
							MetroPark
						</span>
					</div>
				</div>

				<Card>
					<CardHeader className='text-center'>
						<div className='mx-auto w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4'>
							<Shield className='h-6 w-6 text-primary' />
						</div>
						<CardTitle className='text-2xl font-bold'>
							Verify Your Account
						</CardTitle>
						<CardDescription>
							Enter the 6-digit code sent to{' '}
							<strong>{email}</strong>
						</CardDescription>
					</CardHeader>
					<CardContent>
						<form
							onSubmit={handleSubmit}
							className='space-y-4'
						>
							<div className='space-y-2'>
								<Label htmlFor='otp'>Verification Code</Label>
								<Input
									id='otp'
									type='text'
									placeholder='000000'
									value={otp}
									onChange={(e) =>
										setOtp(
											e.target.value
												.replace(/\D/g, '')
												.slice(0, 6)
										)
									}
									maxLength={6}
									className='text-center text-2xl tracking-widest'
									required
									disabled={isLoading}
								/>
								<div className='flex justify-between items-center text-sm'>
									<span className='text-muted-foreground'>
										Code expires in {formatTime(timeLeft)}
									</span>
									{timeLeft === 0 && (
										<Button
											type='button'
											variant='link'
											onClick={handleResendOTP}
											disabled={isLoading}
											className='p-0 h-auto'
										>
											Resend Code
										</Button>
									)}
								</div>
							</div>

							{error && (
								<Alert variant='destructive'>
									<AlertDescription>{error}</AlertDescription>
								</Alert>
							)}

							<Button
								type='submit'
								className='w-full'
								disabled={isLoading || otp.length !== 6}
							>
								{isLoading ? (
									<LoadingSpinner
										size='sm'
										text='Verifying...'
									/>
								) : (
									'Verify Account'
								)}
							</Button>
						</form>

						<div className='mt-6 text-center'>
							<p className='text-sm text-muted-foreground'>
								Didn&apos;t receive the code?{' '}
								<Button
									variant='link'
									onClick={handleResendOTP}
									disabled={isLoading || timeLeft > 0}
									className='p-0 h-auto text-primary'
								>
									Resend
								</Button>
							</p>
						</div>
					</CardContent>
				</Card>
			</div>
		</div>
	);
}
