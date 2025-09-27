'use client';

import type React from 'react';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from '@/components/ui/select';
import { Car, Mail, Phone, MapPin, Clock, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function ContactPage() {
	const [formData, setFormData] = useState({
		name: '',
		email: '',
		subject: '',
		category: '',
		message: '',
	});

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault();
		console.log('[v0] Contact form submitted:', formData);
		// Simulate form submission
		alert(
			"Thank you for your message! We'll get back to you within 24 hours."
		);
		setFormData({
			name: '',
			email: '',
			subject: '',
			category: '',
			message: '',
		});
	};

	return (
		<div className='min-h-screen bg-background'>
			{/* Header */}
			<header className='border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60'>
				<div className='container mx-auto px-4 py-4 flex items-center justify-between'>
					<Link
						href='/'
						className='flex items-center space-x-2'
					>
						<Car className='h-8 w-8 text-primary' />
						<span className='text-2xl font-bold text-primary'>
							MetroPark
						</span>
					</Link>
					<Link href='/'>
						<Button
							variant='outline'
							size='sm'
						>
							<ArrowLeft className='h-4 w-4 mr-2' />
							Back to Home
						</Button>
					</Link>
				</div>
			</header>

			<div className='container mx-auto px-4 py-8'>
				{/* Page Header */}
				<div className='text-center mb-12'>
					<h1 className='text-4xl font-bold mb-4'>Contact Us</h1>
					<p className='text-xl text-muted-foreground max-w-2xl mx-auto'>
						Get in touch with our team for support, sales inquiries,
						or general questions
					</p>
				</div>

				<div className='grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto'>
					{/* Contact Information */}
					<div className='space-y-6'>
						<Card>
							<CardHeader>
								<CardTitle className='flex items-center'>
									<Mail className='h-5 w-5 mr-2' />
									Email
								</CardTitle>
							</CardHeader>
							<CardContent>
								<div className='space-y-2'>
									<div>
										<p className='font-medium'>
											General Support
										</p>
										<p className='text-sm text-muted-foreground'>
											support@metropark.com
										</p>
									</div>
									<div>
										<p className='font-medium'>
											Sales Inquiries
										</p>
										<p className='text-sm text-muted-foreground'>
											sales@metropark.com
										</p>
									</div>
									<div>
										<p className='font-medium'>
											Technical Issues
										</p>
										<p className='text-sm text-muted-foreground'>
											tech@metropark.com
										</p>
									</div>
								</div>
							</CardContent>
						</Card>

						<Card>
							<CardHeader>
								<CardTitle className='flex items-center'>
									<Phone className='h-5 w-5 mr-2' />
									Phone
								</CardTitle>
							</CardHeader>
							<CardContent>
								<div className='space-y-2'>
									<div>
										<p className='font-medium'>Main Line</p>
										<p className='text-sm text-muted-foreground'>
											(555) 123-4567
										</p>
									</div>
									<div>
										<p className='font-medium'>
											Emergency Support
										</p>
										<p className='text-sm text-muted-foreground'>
											(555) 123-4568
										</p>
									</div>
								</div>
							</CardContent>
						</Card>

						<Card>
							<CardHeader>
								<CardTitle className='flex items-center'>
									<MapPin className='h-5 w-5 mr-2' />
									Office
								</CardTitle>
							</CardHeader>
							<CardContent>
								<div>
									<p className='font-medium'>
										MetroPark Headquarters
									</p>
									<p className='text-sm text-muted-foreground'>
										123 Smart City Boulevard
										<br />
										Suite 400
										<br />
										Tech District, TD 12345
									</p>
								</div>
							</CardContent>
						</Card>

						<Card>
							<CardHeader>
								<CardTitle className='flex items-center'>
									<Clock className='h-5 w-5 mr-2' />
									Hours
								</CardTitle>
							</CardHeader>
							<CardContent>
								<div className='space-y-2'>
									<div>
										<p className='font-medium'>
											Support Hours
										</p>
										<p className='text-sm text-muted-foreground'>
											Monday - Friday: 8:00 AM - 8:00 PM
											<br />
											Saturday: 9:00 AM - 5:00 PM
											<br />
											Sunday: Closed
										</p>
									</div>
									<div>
										<p className='font-medium'>
											Emergency Support
										</p>
										<p className='text-sm text-muted-foreground'>
											24/7 for critical issues
										</p>
									</div>
								</div>
							</CardContent>
						</Card>
					</div>

					{/* Contact Form */}
					<div className='lg:col-span-2'>
						<Card>
							<CardHeader>
								<CardTitle>Send us a Message</CardTitle>
								<CardDescription>
									Fill out the form below and we&apos;ll get
									back to you as soon as possible
								</CardDescription>
							</CardHeader>
							<CardContent>
								<form
									onSubmit={handleSubmit}
									className='space-y-6'
								>
									<div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
										<div className='space-y-2'>
											<Label htmlFor='name'>
												Full Name
											</Label>
											<Input
												id='name'
												value={formData.name}
												onChange={(e) =>
													setFormData({
														...formData,
														name: e.target.value,
													})
												}
												required
											/>
										</div>
										<div className='space-y-2'>
											<Label htmlFor='email'>
												Email Address
											</Label>
											<Input
												id='email'
												type='email'
												value={formData.email}
												onChange={(e) =>
													setFormData({
														...formData,
														email: e.target.value,
													})
												}
												required
											/>
										</div>
									</div>

									<div className='space-y-2'>
										<Label htmlFor='category'>
											Category
										</Label>
										<Select
											value={formData.category}
											onValueChange={(value) =>
												setFormData({
													...formData,
													category: value,
												})
											}
										>
											<SelectTrigger>
												<SelectValue placeholder='Select a category' />
											</SelectTrigger>
											<SelectContent>
												<SelectItem value='general'>
													General Inquiry
												</SelectItem>
												<SelectItem value='support'>
													Technical Support
												</SelectItem>
												<SelectItem value='sales'>
													Sales & Pricing
												</SelectItem>
												<SelectItem value='billing'>
													Billing & Payments
												</SelectItem>
												<SelectItem value='feature'>
													Feature Request
												</SelectItem>
												<SelectItem value='bug'>
													Bug Report
												</SelectItem>
												<SelectItem value='partnership'>
													Partnership
												</SelectItem>
											</SelectContent>
										</Select>
									</div>

									<div className='space-y-2'>
										<Label htmlFor='subject'>Subject</Label>
										<Input
											id='subject'
											value={formData.subject}
											onChange={(e) =>
												setFormData({
													...formData,
													subject: e.target.value,
												})
											}
											placeholder='Brief description of your inquiry'
											required
										/>
									</div>

									<div className='space-y-2'>
										<Label htmlFor='message'>Message</Label>
										<Textarea
											id='message'
											value={formData.message}
											onChange={(e) =>
												setFormData({
													...formData,
													message: e.target.value,
												})
											}
											placeholder='Please provide details about your inquiry...'
											className='min-h-[120px]'
											required
										/>
									</div>

									<Button
										type='submit'
										className='w-full'
									>
										Send Message
									</Button>
								</form>
							</CardContent>
						</Card>

						{/* FAQ Section */}
						<Card className='mt-8'>
							<CardHeader>
								<CardTitle>
									Frequently Asked Questions
								</CardTitle>
							</CardHeader>
							<CardContent>
								<div className='space-y-4'>
									<div>
										<h4 className='font-medium mb-1'>
											How quickly do you respond to
											support requests?
										</h4>
										<p className='text-sm text-muted-foreground'>
											We typically respond to all
											inquiries within 24 hours during
											business days. Critical issues are
											addressed immediately.
										</p>
									</div>
									<div>
										<h4 className='font-medium mb-1'>
											Do you offer phone support?
										</h4>
										<p className='text-sm text-muted-foreground'>
											Yes, phone support is available
											during business hours for all
											customers. Emergency support is
											available 24/7.
										</p>
									</div>
									<div>
										<h4 className='font-medium mb-1'>
											Can I schedule a demo of the system?
										</h4>
										<p className='text-sm text-muted-foreground'>
											Contact our sales team to schedule a
											personalized demo of MetroPark for
											your organization.
										</p>
									</div>
								</div>
							</CardContent>
						</Card>
					</div>
				</div>
			</div>
		</div>
	);
}
