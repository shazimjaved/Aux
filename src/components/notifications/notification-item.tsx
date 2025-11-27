'use client';

import Link from 'next/link';
import { DropdownMenuItem } from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';
import { useNotifications, Notification } from '@/hooks/use-notifications';
import { formatDistanceToNow } from 'date-fns';
import { BarChart2, Check, DollarSign, Heart, Tag, UserPlus } from 'lucide-react';

const iconMap: Record<Notification['type'], React.ElementType> = {
    sale: DollarSign,
    bid: Tag,
    price: BarChart2,
    release: Heart,
    follower: UserPlus,
};

export function NotificationItem({ notification }: { notification: Notification }) {
    const { markAsRead } = useNotifications();
    const Icon = iconMap[notification.type] || Check;

    const handleClick = () => {
        if (!notification.read) {
            markAsRead(notification.id);
        }
    };

    return (
        <DropdownMenuItem asChild onSelect={(e) => e.preventDefault()}>
            <Link
                href={notification.link || '#'}
                onClick={handleClick}
                className={cn(
                    "flex items-start gap-3 p-3 transition-colors hover:bg-accent/50 cursor-pointer",
                    !notification.read && 'bg-primary/10'
                )}
                legacyBehavior>
                <div className={cn("relative mt-1", !notification.read && "font-bold")}>
                    <Icon className="h-5 w-5 text-muted-foreground" />
                    {!notification.read && (
                        <span className="absolute top-[-2px] right-[-2px] block h-2 w-2 rounded-full bg-primary" />
                    )}
                </div>
                <div className="flex-1 space-y-1">
                    <p className="text-sm leading-snug">{notification.message}</p>
                    <p className="text-xs text-muted-foreground">
                        {formatDistanceToNow(new Date(notification.timestamp), { addSuffix: true })}
                    </p>
                </div>
            </Link>
        </DropdownMenuItem>
    );
}
