'use client';

import { useUser } from '@/firebase';
import { useRouter, usePathname } from 'next/navigation';
import { useEffect } from 'react';
import { Loader2, Home, Users, Music, DollarSign, Shield, BarChart2, CheckSquare, Settings, LifeBuoy, Megaphone, ShieldCheck } from 'lucide-react';
import { Header } from '@/components/header';
import Link from 'next/link';
import { cn } from '@/lib/utils';

// Centralized navigation items for easier management
const adminNavLinks = [
  { href: '/admin', label: 'Dashboard', icon: Home },
  { href: '/admin/users', label: 'Users', icon: Users },
  { href: '/admin/assets', label: 'Assets', icon: Music },
  { href: '/admin/moderation', label: 'Moderation', icon: Shield },
  { href: '/admin/analytics', label: 'Analytics', icon: BarChart2 },
  { href: '/admin/advertising', label: 'Advertising', icon: Megaphone },
  { href: '/admin/governance', label: 'Governance', icon: CheckSquare },
  { href: '/admin/economy', label: 'Economy', icon: DollarSign },
  { href: '/admin/muso', label: 'Muso.AI Log', icon: ShieldCheck },
];

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, loading } = useUser();
  const router = useRouter();
  const pathname = usePathname();

  // This layout is protected by the middleware, so we can assume
  // if we get here, the user is an admin. We just need to handle the loading state.
  
  if (loading) {
      return (
          <div className="flex h-screen w-full items-center justify-center bg-background">
              <Loader2 className="h-16 w-16 animate-spin text-primary" />
          </div>
      )
  }

  if (!user) {
    // This should theoretically not be hit if middleware is working,
    // but serves as a fallback.
    router.push('/login');
    return (
        <div className="flex h-screen w-full items-center justify-center bg-background">
            <Loader2 className="h-16 w-16 animate-spin text-primary" />
            <p>Redirecting...</p>
        </div>
    );
  }

  // User is authenticated as admin, render the layout.
  return (
      <div className="flex min-h-screen flex-col">
          <Header />
          <div className="container mx-auto flex flex-1 gap-8 py-8">
              <aside className="hidden w-56 flex-col md:flex">
                  <nav className="flex flex-col gap-2">
                      {adminNavLinks.map(link => (
                          <Link
                              key={link.href}
                              href={link.href}
                              className={cn(
                                "rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground",
                                pathname === link.href ? "bg-accent text-accent-foreground" : ""
                              )}
                          >
                            <link.icon className="mr-2 inline-block h-4 w-4" />
                            {link.label}
                          </Link>
                      ))}
                  </nav>
              </aside>
              <main className="flex-1">
                  {children}
              </main>
          </div>
      </div>
  );
}