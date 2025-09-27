'use client';

import type React from 'react';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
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
import { getRedirectPath } from '@/lib/auth';
import { Car, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import type { User } from '@/lib/types';

export default function SignInPage() {
	const [email, setEmail] = useState('');
	const [password, setPassword] = useState('');
	const [isLoading, setIsLoading] = useState(false);
	const [error, setError] = useState('');
	const router = useRouter();

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		setIsLoading(true);
		setError('');

		try {
			// TODO: Replace with actual authentication logic
			// Mock authentication for demo
			const mockUser: User = {
				id: '1',
				email,
				role: 'motorist', // This would come from the API
				firstName: 'John',
				lastName: 'Doe',
				createdAt: new Date(),
				updatedAt: new Date(),
			};

			// Simulate API call
			await new Promise((resolve) => setTimeout(resolve, 1000));

			// Redirect based on role
			const redirectPath = getRedirectPath(mockUser.role);
			router.push(redirectPath);
		} catch (err) {
			setError('Invalid email or password');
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
						href='/'
						className='inline-flex items-center space-x-2 text-primary hover:text-primary/80 mb-4'
					>
						<ArrowLeft className='h-4 w-4' />
						<span>Back to Home</span>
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
							Sign In
						</CardTitle>
						<CardDescription>
							Access your MetroPark account
						</CardDescription>
					</CardHeader>
					<CardContent>
						<form
							onSubmit={handleSubmit}
							className='space-y-4'
						>
							<div className='space-y-2'>
								<Label htmlFor='email'>Email</Label>
								<Input
									id='email'
									type='email'
									placeholder='Enter your email'
									value={email}
									onChange={(e) => setEmail(e.target.value)}
									required
									disabled={isLoading}
								/>
							</div>

							<div className='space-y-2'>
								<Label htmlFor='password'>Password</Label>
								<Input
									id='password'
									type='password'
									placeholder='Enter your password'
									value={password}
									onChange={(e) =>
										setPassword(e.target.value)
									}
									required
									disabled={isLoading}
								/>
							</div>

							<div className='text-right'>
								<Link
									href='/auth/forgot-password'
									className='text-sm text-primary hover:underline'
								>
									Forgot password?
								</Link>
							</div>

							{error && (
								<Alert variant='destructive'>
									<AlertDescription>{error}</AlertDescription>
								</Alert>
							)}

							<Button
								type='submit'
								className='w-full'
								disabled={isLoading}
							>
								{isLoading ? (
									<LoadingSpinner
										size='sm'
										text='Signing in...'
									/>
								) : (
									'Sign In'
								)}
							</Button>
						</form>

						<div className='mt-6 text-center'>
							<p className='text-sm text-muted-foreground'>
								Don&apos;t have an account?{' '}
								<Link
									href='/register'
									className='text-primary hover:underline'
								>
									Create account
								</Link>
							</p>
						</div>
					</CardContent>
				</Card>
			</div>
		</div>
	);
}
