'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Car, Home, RefreshCw } from 'lucide-react';
import Link from 'next/link';

export default function ServerError() {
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
							500
						</div>
						<h1 className='text-2xl font-bold mb-2'>
							Server Error
						</h1>
						<p className='text-muted-foreground mb-8'>
							Something went wrong on our end. We&apos;re working
							to fix this issue.
						</p>

						<div className='space-y-3'>
							<Button
								onClick={() => window.location.reload()}
								className='w-full'
							>
								<RefreshCw className='h-4 w-4 mr-2' />
								Try Again
							</Button>

							<Link href='/'>
								<Button
									variant='outline'
									className='w-full bg-transparent'
								>
									<Home className='h-4 w-4 mr-2' />
									Go to Homepage
								</Button>
							</Link>
						</div>
					</CardContent>
				</Card>

				<div className='mt-8 text-sm text-muted-foreground'>
					<p>
						Still having issues?{' '}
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
