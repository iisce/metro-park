'use client';

import type React from 'react';
import { useState } from 'react';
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
import { Car, ArrowLeft, Mail } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function ForgotPasswordPage() {
	const [email, setEmail] = useState('');
	const [isLoading, setIsLoading] = useState(false);
	const [isEmailSent, setIsEmailSent] = useState(false);
	const [error, setError] = useState('');
	const router = useRouter();

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		setIsLoading(true);
		setError('');

		try {
			// TODO: Replace with actual password reset logic
			// Simulate API call
			await new Promise((resolve) => setTimeout(resolve, 2000));

			setIsEmailSent(true);
		} catch (err) {
			setError('Failed to send reset email. Please try again.');
		} finally {
			setIsLoading(false);
		}
	};

	if (isEmailSent) {
		return (
			<div className='min-h-screen bg-background flex items-center justify-center p-4'>
				<div className='w-full max-w-md'>
					<Card>
						<CardContent className='text-center py-8'>
							<Mail className='h-16 w-16 text-green-500 mx-auto mb-4' />
							<h2 className='text-2xl font-bold text-green-600 mb-2'>
								Check Your Email
							</h2>
							<p className='text-muted-foreground mb-6'>
								We&apos;ve sent a password reset link to{' '}
								<strong>{email}</strong>
							</p>
							<p className='text-sm text-muted-foreground mb-6'>
								Didn&apos;t receive the email? Check your spam
								folder or try again.
							</p>
							<div className='space-y-2'>
								<Button
									onClick={() => setIsEmailSent(false)}
									variant='outline'
									className='w-full'
								>
									Try Different Email
								</Button>
								<Button
									onClick={() => router.push('/auth/sign-in')}
									className='w-full'
								>
									Back to Sign In
								</Button>
							</div>
						</CardContent>
					</Card>
				</div>
			</div>
		);
	}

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
						<CardTitle className='text-2xl font-bold'>
							Reset Password
						</CardTitle>
						<CardDescription>
							Enter your email to receive a reset link
						</CardDescription>
					</CardHeader>
					<CardContent>
						<form
							onSubmit={handleSubmit}
							className='space-y-4'
						>
							<div className='space-y-2'>
								<Label htmlFor='email'>Email Address</Label>
								<Input
									id='email'
									type='email'
									placeholder='Enter your email address'
									value={email}
									onChange={(e) => setEmail(e.target.value)}
									required
									disabled={isLoading}
								/>
								<p className='text-sm text-muted-foreground'>
									We&apos;ll send you a link to reset your
									password
								</p>
							</div>

							{error && (
								<Alert variant='destructive'>
									<AlertDescription>{error}</AlertDescription>
								</Alert>
							)}

							<Button
								type='submit'
								className='w-full'
								disabled={isLoading || !email}
							>
								{isLoading ? (
									<LoadingSpinner
										size='sm'
										text='Sending...'
									/>
								) : (
									'Send Reset Link'
								)}
							</Button>
						</form>

						<div className='mt-6 text-center'>
							<p className='text-sm text-muted-foreground'>
								Remember your password?{' '}
								<Link
									href='/auth/sign-in'
									className='text-primary hover:underline'
								>
									Sign in
								</Link>
							</p>
						</div>
					</CardContent>
				</Card>
			</div>
		</div>
	);
}
