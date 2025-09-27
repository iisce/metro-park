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
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
	Bell,
	Clock,
	AlertTriangle,
	CheckCircle,
	Info,
	Trash2,
	Award as MarkAsRead,
} from 'lucide-react';
import type { User } from '@/lib/types';
import { useRouter } from 'next/navigation';

interface Notification {
	id: string;
	type: 'reminder' | 'alert' | 'info' | 'success';
	title: string;
	message: string;
	timestamp: Date;
	isRead: boolean;
	actionUrl?: string;
}

export default function NotificationsPage() {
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

	const [notifications, setNotifications] = useState<Notification[]>([
		{
			id: '1',
			type: 'reminder',
			title: 'Parking Expires Soon',
			message:
				'Your parking in Zone A expires in 30 minutes. Consider extending your session.',
			timestamp: new Date(Date.now() - 10 * 60 * 1000),
			isRead: false,
			actionUrl: '/motorist/receipt/RCP-2024-001234',
		},
		{
			id: '2',
			type: 'success',
			title: 'Payment Successful',
			message:
				'Your parking payment of $15.00 has been processed successfully.',
			timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
			isRead: false,
			actionUrl: '/motorist/receipt/RCP-2024-001234',
		},
		{
			id: '3',
			type: 'alert',
			title: 'Parking Expired',
			message:
				'Your parking session in Zone B has expired. Please move your vehicle to avoid penalties.',
			timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000),
			isRead: true,
		},
		{
			id: '4',
			type: 'info',
			title: 'New Parking Zone Available',
			message:
				'Zone E is now available with special introductory rates. Check it out!',
			timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000),
			isRead: true,
			actionUrl: '/motorist/find-parking',
		},
		{
			id: '5',
			type: 'reminder',
			title: 'Vehicle Registration Reminder',
			message:
				"Don't forget to register your new vehicle for easier parking payments.",
			timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
			isRead: true,
			actionUrl: '/motorist/vehicles/add',
		},
	]);

	const handleLogout = () => {
		router.push('/login');
	};

	const markAsRead = (notificationId: string) => {
		setNotifications((prev) =>
			prev.map((notif) =>
				notif.id === notificationId ? { ...notif, isRead: true } : notif
			)
		);
	};

	const markAllAsRead = () => {
		setNotifications((prev) =>
			prev.map((notif) => ({ ...notif, isRead: true }))
		);
	};

	const deleteNotification = (notificationId: string) => {
		setNotifications((prev) =>
			prev.filter((notif) => notif.id !== notificationId)
		);
	};

	const clearAllNotifications = () => {
		setNotifications([]);
	};

	const getNotificationIcon = (type: string) => {
		switch (type) {
			case 'reminder':
				return <Clock className='h-5 w-5 text-blue-500' />;
			case 'alert':
				return <AlertTriangle className='h-5 w-5 text-red-500' />;
			case 'success':
				return <CheckCircle className='h-5 w-5 text-green-500' />;
			case 'info':
				return <Info className='h-5 w-5 text-blue-500' />;
			default:
				return <Bell className='h-5 w-5 text-muted-foreground' />;
		}
	};

	const getNotificationBadge = (type: string) => {
		switch (type) {
			case 'reminder':
				return <Badge variant='secondary'>Reminder</Badge>;
			case 'alert':
				return <Badge variant='destructive'>Alert</Badge>;
			case 'success':
				return (
					<Badge className='bg-green-100 text-green-800 border-green-200'>
						Success
					</Badge>
				);
			case 'info':
				return <Badge variant='outline'>Info</Badge>;
			default:
				return <Badge variant='secondary'>Notification</Badge>;
		}
	};

	const formatTimestamp = (timestamp: Date) => {
		const now = new Date();
		const diff = now.getTime() - timestamp.getTime();
		const minutes = Math.floor(diff / (1000 * 60));
		const hours = Math.floor(diff / (1000 * 60 * 60));
		const days = Math.floor(diff / (1000 * 60 * 60 * 24));

		if (minutes < 60) {
			return `${minutes}m ago`;
		} else if (hours < 24) {
			return `${hours}h ago`;
		} else {
			return `${days}d ago`;
		}
	};

	const unreadNotifications = notifications.filter((n) => !n.isRead);
	const readNotifications = notifications.filter((n) => n.isRead);

	return (
		<div className='min-h-screen bg-background'>
			<AppHeader
				user={user}
				title='Notifications'
				onLogout={handleLogout}
			/>

			<main className='container mx-auto p-4 md:p-6 space-y-6'>
				{/* Header Actions */}
				<Card>
					<CardHeader>
						<div className='flex items-center justify-between'>
							<div>
								<CardTitle className='flex items-center gap-2'>
									<Bell className='h-5 w-5' />
									Notifications
									{unreadNotifications.length > 0 && (
										<Badge
											variant='destructive'
											className='ml-2'
										>
											{unreadNotifications.length}
										</Badge>
									)}
								</CardTitle>
								<CardDescription>
									Stay updated with your parking activities
								</CardDescription>
							</div>
							<div className='flex gap-2'>
								{unreadNotifications.length > 0 && (
									<Button
										variant='outline'
										size='sm'
										onClick={markAllAsRead}
									>
										<MarkAsRead className='h-4 w-4 mr-2' />
										Mark All Read
									</Button>
								)}
								{notifications.length > 0 && (
									<Button
										variant='outline'
										size='sm'
										onClick={clearAllNotifications}
									>
										<Trash2 className='h-4 w-4 mr-2' />
										Clear All
									</Button>
								)}
							</div>
						</div>
					</CardHeader>
				</Card>

				{/* Notifications Tabs */}
				<Tabs
					defaultValue='all'
					className='space-y-4'
				>
					<TabsList className='grid w-full grid-cols-3'>
						<TabsTrigger value='all'>
							All ({notifications.length})
						</TabsTrigger>
						<TabsTrigger value='unread'>
							Unread ({unreadNotifications.length})
						</TabsTrigger>
						<TabsTrigger value='read'>
							Read ({readNotifications.length})
						</TabsTrigger>
					</TabsList>

					<TabsContent
						value='all'
						className='space-y-4'
					>
						{notifications.length === 0 ? (
							<Card>
								<CardContent className='text-center py-8'>
									<Bell className='h-16 w-16 text-muted-foreground mx-auto mb-4' />
									<h3 className='text-lg font-semibold mb-2'>
										No notifications
									</h3>
									<p className='text-muted-foreground'>
										You&apos;re all caught up!
									</p>
								</CardContent>
							</Card>
						) : (
							notifications.map((notification) => (
								<Card
									key={notification.id}
									className={`${
										!notification.isRead
											? 'border-primary/50 bg-primary/5'
											: ''
									}`}
								>
									<CardContent className='p-4'>
										<div className='flex items-start gap-4'>
											<div className='mt-1'>
												{getNotificationIcon(
													notification.type
												)}
											</div>
											<div className='flex-1 min-w-0'>
												<div className='flex items-start justify-between gap-2 mb-2'>
													<div className='flex items-center gap-2'>
														<h4 className='font-semibold text-sm'>
															{notification.title}
														</h4>
														{!notification.isRead && (
															<div className='w-2 h-2 bg-primary rounded-full' />
														)}
													</div>
													<div className='flex items-center gap-2'>
														{getNotificationBadge(
															notification.type
														)}
														<span className='text-xs text-muted-foreground whitespace-nowrap'>
															{formatTimestamp(
																notification.timestamp
															)}
														</span>
													</div>
												</div>
												<p className='text-sm text-muted-foreground mb-3'>
													{notification.message}
												</p>
												<div className='flex items-center gap-2'>
													{notification.actionUrl && (
														<Button
															variant='outline'
															size='sm'
															onClick={() =>
																router.push(
																	notification.actionUrl!
																)
															}
														>
															View Details
														</Button>
													)}
													{!notification.isRead && (
														<Button
															variant='ghost'
															size='sm'
															onClick={() =>
																markAsRead(
																	notification.id
																)
															}
														>
															Mark as Read
														</Button>
													)}
													<Button
														variant='ghost'
														size='sm'
														onClick={() =>
															deleteNotification(
																notification.id
															)
														}
													>
														<Trash2 className='h-4 w-4' />
													</Button>
												</div>
											</div>
										</div>
									</CardContent>
								</Card>
							))
						)}
					</TabsContent>

					<TabsContent
						value='unread'
						className='space-y-4'
					>
						{unreadNotifications.length === 0 ? (
							<Card>
								<CardContent className='text-center py-8'>
									<CheckCircle className='h-16 w-16 text-green-500 mx-auto mb-4' />
									<h3 className='text-lg font-semibold mb-2'>
										All caught up!
									</h3>
									<p className='text-muted-foreground'>
										No unread notifications
									</p>
								</CardContent>
							</Card>
						) : (
							unreadNotifications.map((notification) => (
								<Card
									key={notification.id}
									className='border-primary/50 bg-primary/5'
								>
									<CardContent className='p-4'>
										<div className='flex items-start gap-4'>
											<div className='mt-1'>
												{getNotificationIcon(
													notification.type
												)}
											</div>
											<div className='flex-1 min-w-0'>
												<div className='flex items-start justify-between gap-2 mb-2'>
													<div className='flex items-center gap-2'>
														<h4 className='font-semibold text-sm'>
															{notification.title}
														</h4>
														<div className='w-2 h-2 bg-primary rounded-full' />
													</div>
													<div className='flex items-center gap-2'>
														{getNotificationBadge(
															notification.type
														)}
														<span className='text-xs text-muted-foreground whitespace-nowrap'>
															{formatTimestamp(
																notification.timestamp
															)}
														</span>
													</div>
												</div>
												<p className='text-sm text-muted-foreground mb-3'>
													{notification.message}
												</p>
												<div className='flex items-center gap-2'>
													{notification.actionUrl && (
														<Button
															variant='outline'
															size='sm'
															onClick={() =>
																router.push(
																	notification.actionUrl!
																)
															}
														>
															View Details
														</Button>
													)}
													<Button
														variant='ghost'
														size='sm'
														onClick={() =>
															markAsRead(
																notification.id
															)
														}
													>
														Mark as Read
													</Button>
													<Button
														variant='ghost'
														size='sm'
														onClick={() =>
															deleteNotification(
																notification.id
															)
														}
													>
														<Trash2 className='h-4 w-4' />
													</Button>
												</div>
											</div>
										</div>
									</CardContent>
								</Card>
							))
						)}
					</TabsContent>

					<TabsContent
						value='read'
						className='space-y-4'
					>
						{readNotifications.length === 0 ? (
							<Card>
								<CardContent className='text-center py-8'>
									<Bell className='h-16 w-16 text-muted-foreground mx-auto mb-4' />
									<h3 className='text-lg font-semibold mb-2'>
										No read notifications
									</h3>
									<p className='text-muted-foreground'>
										Read notifications will appear here
									</p>
								</CardContent>
							</Card>
						) : (
							readNotifications.map((notification) => (
								<Card key={notification.id}>
									<CardContent className='p-4'>
										<div className='flex items-start gap-4'>
											<div className='mt-1'>
												{getNotificationIcon(
													notification.type
												)}
											</div>
											<div className='flex-1 min-w-0'>
												<div className='flex items-start justify-between gap-2 mb-2'>
													<h4 className='font-semibold text-sm'>
														{notification.title}
													</h4>
													<div className='flex items-center gap-2'>
														{getNotificationBadge(
															notification.type
														)}
														<span className='text-xs text-muted-foreground whitespace-nowrap'>
															{formatTimestamp(
																notification.timestamp
															)}
														</span>
													</div>
												</div>
												<p className='text-sm text-muted-foreground mb-3'>
													{notification.message}
												</p>
												<div className='flex items-center gap-2'>
													{notification.actionUrl && (
														<Button
															variant='outline'
															size='sm'
															onClick={() =>
																router.push(
																	notification.actionUrl!
																)
															}
														>
															View Details
														</Button>
													)}
													<Button
														variant='ghost'
														size='sm'
														onClick={() =>
															deleteNotification(
																notification.id
															)
														}
													>
														<Trash2 className='h-4 w-4' />
													</Button>
												</div>
											</div>
										</div>
									</CardContent>
								</Card>
							))
						)}
					</TabsContent>
				</Tabs>
			</main>
		</div>
	);
}
