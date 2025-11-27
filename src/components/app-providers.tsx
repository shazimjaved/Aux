'use client';

import React from 'react';
import { FirebaseClientProvider } from '@/firebase/client-provider';
import { SettingsProvider } from '@/context/settings-provider';
import { Toaster } from '@/components/ui/toaster';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { RewardsPopupManager } from '@/components/rewards/rewards-popup-manager';
import { GlobalVortex } from '@/components/vortex/global-vortex';
import { RadioPlayer } from './radio-player/radio-player';

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <FirebaseClientProvider>
      <SettingsProvider>
        <div className="relative flex min-h-screen flex-col">
          <GlobalVortex />
          <Header />
          <main className="flex-1 bg-background/80 backdrop-blur-sm pb-[var(--footer-height,0px)]">{children}</main>
          <Footer />
          <RadioPlayer />
          <RewardsPopupManager />
        </div>
        <Toaster />
      </SettingsProvider>
    </FirebaseClientProvider>
  );
}
