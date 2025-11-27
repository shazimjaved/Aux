'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React, { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { useUser } from '@/firebase';
import { useSettings } from '@/context/settings-provider';

import { Logo } from '@/components/logo';
import { ThemeToggle } from '@/components/theme-toggle';
import { UserNav } from './user-nav';
import { NotificationCenter } from './notifications/notification-center';

import { Input } from '@/components/ui/input';
import { Button } from './ui/button';
import { Sheet, SheetContent, SheetTrigger, SheetClose } from "@/components/ui/sheet"
import {
  Home, Users, Music, DollarSign, Shield, BarChart2, CheckSquare, Settings,
  LifeBuoy, Megaphone, Menu, X, Radio, Search, TrendingUp, Sparkles, Handshake, Info, Library, Palette, Mic, BookOpen, GitBranch
} from 'lucide-react';
import { IVTVLogo } from './ivtv-logo';
import { SoundklixLogo } from './soundklix-logo';
import Image from 'next/image';
import { NDRadioLogo } from './nd-radio-logo';


const adminNavLinks = [
  { href: '/admin', label: 'Dashboard', icon: Home },
  { href: '/admin/users', label: 'Users', icon: Users },
  { href: '/admin/assets', label: 'Assets', icon: Music },
  { href: '/admin/economy', label: 'Token Economy', icon: DollarSign },
  { href: '/admin/moderation', label: 'Moderation', icon: Shield },
  { href: '/admin/analytics', label: 'Analytics', icon: BarChart2 },
  { href: '/admin/advertising', label: 'Advertising', icon: Megaphone },
  { href: '/admin/governance', label: 'Governance', icon: CheckSquare },
];

const adminSecondaryLinks = [
    { href: '/settings', label: 'App Settings', icon: Settings },
    { href: '/', label: 'Exit Admin', icon: LifeBuoy },
]


export function Header() {
  const { user, profile } = useUser();
  const [isSheetOpen, setIsSheetOpen] = React.useState(false);
  const { settings } = useSettings();
  const [isClient, setIsClient] = useState(false);
  const pathname = usePathname();
  const isAdminPath = pathname.startsWith('/admin');

  useEffect(() => {
    setIsClient(true);
  }, []);

  return (
    <>
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="mr-4">
              <Menu className="h-6 w-6" />
              <span className="sr-only">Open Menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-screen h-screen p-0 bg-transparent border-r-0">
             <div className="absolute inset-0 z-0 w-full h-full overflow-hidden">
                {isClient && settings.enableVideoBackgrounds && (
                    <div className='absolute top-0 left-0 w-full h-full'>
                        <iframe 
                            src='https://player.viloud.tv/embed/channel/2968a991e17f1c819af7785fa4ee6654?autoplay=1&volume=0&controls=0&title=0&share=0&open_playlist=0&random=0' 
                            className='absolute top-0 left-0 w-full h-full' 
                            frameBorder='0' 
                            allow='autoplay' 
                            allowFullScreen>
                        </iframe>
                    </div>
                )}
                <div className="absolute inset-0 bg-black/60 backdrop-blur-sm"></div>
            </div>

            <SheetClose className="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-secondary text-white z-20">
                <X className="h-6 w-6" />
                <span className="sr-only">Close</span>
            </SheetClose>

            <div className="relative z-10 flex flex-col h-full bg-transparent overflow-y-auto p-6">
                <div className="flex-grow flex items-center justify-center">
                   <div className="grid grid-cols-2 md:grid-cols-4 gap-8 w-full max-w-6xl">
                        <div className="space-y-4">
                            <h3 className="font-bold text-lg text-primary tracking-widest uppercase">Marketplace</h3>
                            <ul className="space-y-3">
                                <li><SheetClose asChild><Link href="/marketplace" className="flex items-center gap-3 text-white hover:text-primary text-xl transition-colors"><Sparkles className="h-5 w-5" />Explore</Link></SheetClose></li>
                                <li><SheetClose asChild><Link href="/top-charts" className="flex items-center gap-3 text-white hover:text-primary text-xl transition-colors"><TrendingUp className="h-5 w-5" />Top Charts</Link></SheetClose></li>
                                <li><SheetClose asChild><Link href="/trending" className="flex items-center gap-3 text-white hover:text-primary text-xl transition-colors"><Radio className="h-5 w-5" />Trending</Link></SheetClose></li>
                                <li><SheetClose asChild><Link href="/p2p" className="flex items-center gap-3 text-white hover:text-primary text-xl transition-colors"><Handshake className="h-5 w-5" />P2P Exchange</Link></SheetClose></li>
                            </ul>
                        </div>
                        <div className="space-y-4">
                            <h3 className="font-bold text-lg text-primary tracking-widest uppercase">For Artists</h3>
                            <ul className="space-y-3">
                                <li><SheetClose asChild><Link href="/list-music" className="flex items-center gap-3 text-white hover:text-primary text-xl transition-colors"><Mic className="h-5 w-5" />List Your Music</Link></SheetClose></li>
                                <li><SheetClose asChild><Link href="/album-artwork-maker" className="flex items-center gap-3 text-white hover:text-primary text-xl transition-colors"><Palette className="h-5 w-5" />AI Artwork Maker</Link></SheetClose></li>
                                <li><SheetClose asChild><Link href="/dashboard/artist" className="flex items-center gap-3 text-white hover:text-primary text-xl transition-colors"><BarChart2 className="h-5 w-5" />Artist Dashboard</Link></SheetClose></li>
                            </ul>
                        </div>
                        <div className="space-y-4">
                            <h3 className="font-bold text-lg text-primary tracking-widest uppercase">Platform</h3>
                            <ul className="space-y-3">
                                <li><SheetClose asChild><Link href="/how-it-works" className="flex items-center gap-3 text-white hover:text-primary text-xl transition-colors"><Info className="h-5 w-5" />How It Works</Link></SheetClose></li>
                                <li><SheetClose asChild><Link href="/roadmap" className="flex items-center gap-3 text-white hover:text-primary text-xl transition-colors"><GitBranch className="h-5 w-5" />Roadmap</Link></SheetClose></li>
                                <li><SheetClose asChild><Link href="/ledger" className="flex items-center gap-3 text-white hover:text-primary text-xl transition-colors"><BookOpen className="h-5 w-5" />Ledger</Link></SheetClose></li>
                                <li><SheetClose asChild><Link href="/about" className="flex items-center gap-3 text-white hover:text-primary text-xl transition-colors"><Users className="h-5 w-5" />About Us</Link></SheetClose></li>
                                <li><SheetClose asChild><Link href="/careers" className="flex items-center gap-3 text-white hover:text-primary text-xl transition-colors"><Library className="h-5 w-5" />Careers</Link></SheetClose></li>
                                 <li><SheetClose asChild><Link href="/certified" className="flex items-center gap-3 text-white hover:text-primary text-xl transition-colors"><CheckSquare className="h-5 w-5" />Certified</Link></SheetClose></li>
                            </ul>
                        </div>
                       
                        {profile?.role === 'super-admin' ? (
                             <div className="space-y-4">
                                <h3 className="font-bold text-lg text-red-500 tracking-widest uppercase">Admin</h3>
                                <ul className="space-y-3">
                                    {adminNavLinks.map((link) => (
                                        <li key={link.href}>
                                            <SheetClose asChild>
                                                <Link href={link.href} className="flex items-center gap-3 text-white hover:text-primary text-xl transition-colors">
                                                    <link.icon className="h-5 w-5" />{link.label}
                                                </Link>
                                            </SheetClose>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ) : (
                             <div className="space-y-4">
                                <h3 className="font-bold text-lg text-primary tracking-widest uppercase">Partners</h3>
                                <ul className="space-y-3">
                                    <li><Link href="https://indiemedia.llc" target="_blank" className="flex items-center gap-3 text-white hover:text-primary text-xl transition-colors"><Image src="https://i.ibb.co/3wpP3F4/logo-full-256x.png" alt="IMG Logo" width={24} height={24} />IMG</Link></li>
                                    <li><Link href="https://soundklix.com" target="_blank" className="flex items-center gap-3 text-white hover:text-primary text-xl transition-colors"><SoundklixLogo className="h-6 w-6" />Soundklix</Link></li>
                                    <li><Link href="https://indieradio.live" target="_blank" className="flex items-center gap-3 text-white hover:text-primary text-xl transition-colors"><NDRadioLogo className="h-6 w-auto" />ND Radio</Link></li>
                                    <li><Link href="https://indievideos.tv" target="_blank" className="flex items-center gap-3 text-white hover:text-primary text-xl transition-colors"><IVTVLogo className="h-6 w-auto" />IVtv</Link></li>
                                </ul>
                            </div>
                        )}
                    </div>
                </div>
                {!isAdminPath && (
                    <div className="flex-shrink-0 text-center pb-4">
                        <div className="flex items-center justify-center gap-2 text-sm text-white/50">
                            <IVTVLogo className="h-5 w-auto" />
                            <span>Background video by Indie Videos TV</span>
                        </div>
                    </div>
                )}
            </div>
          </SheetContent>
        </Sheet>
        
        <div className="mr-4 hidden md:flex">
          <Link href={isAdminPath ? "/admin" : "/"} className="mr-6 flex items-center space-x-2">
            <div className="h-16 w-32">
              <Logo />
            </div>
            {isAdminPath && <div className="font-bold text-lg text-muted-foreground">Admin</div>}
          </Link>
        </div>


        <div className="flex flex-1 items-center justify-end space-x-2">
          <div className="flex-1 grow-0 sm:w-64">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search assets..."
                className="w-full rounded-lg bg-background pl-9"
              />
            </div>
          </div>
          <ThemeToggle />
          {user && <NotificationCenter />}
          <UserNav />
        </div>
      </div>
    </header>
    </>
  );
}
