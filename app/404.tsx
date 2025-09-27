'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Car, Home, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function NotFound() {
	return (
		<div className='min-h-screen bg-background flex items-center justify-center p-4'>
			<div className='w-full max-w-md text-center'>
				{/* Logo */}
				<div className='flex items-center justify-center space-x-2 mb-8'>
					<Car className='h-8 w-8 text-primary' />
					<span className='text-2xl font-bold text-primary'>
						MetroPark
					</span>
				</div>

				<Card>
					<CardContent className='py-12'>
						<div className='text-8xl font-bold text-muted-foreground mb-4'>
							404
						</div>
						<h1 className='text-2xl font-bold mb-2'>
							Page Not Found
						</h1>
						<p className='text-muted-foreground mb-8'>
							The page you&apos;re looking for doesn&apos;t exist
							or has been moved.
						</p>

						<div className='space-y-3'>
							<Link href='/'>
								<Button className='w-full'>
									<Home className='h-4 w-4 mr-2' />
									Go to Homepage
								</Button>
							</Link>

							<Button
								variant='outline'
								onClick={() => window.history.back()}
								className='w-full'
							>
								<ArrowLeft className='h-4 w-4 mr-2' />
								Go Back
							</Button>
						</div>
					</CardContent>
				</Card>

				<div className='mt-8 text-sm text-muted-foreground'>
					<p>
						Need help?{' '}
						<Link
							href='/support'
							className='text-primary hover:underline'
						>
							Contact Support
						</Link>
					</p>
				</div>
			</div>
		</div>
	);
}
