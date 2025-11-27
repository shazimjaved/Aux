'use client';

import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { ChartRewardsPopup } from './chart-rewards-popup';
import { useSettings } from '@/context/settings-provider';

const MIN_DELAY = 15000; // 15 seconds
const MAX_DELAY = 45000; // 45 seconds

export function RewardsPopupManager() {
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const pathname = usePathname();
  const { settings, isReady } = useSettings();

  useEffect(() => {
    if (typeof window === 'undefined' || !isReady) return;

    // Check if the user has opted out globally or via localStorage
    if (!settings.enablePromotionalPopups) return;
    
    try {
      if (localStorage.getItem('hideRewardsPopup') === 'true') {
        return;
      }
    } catch (error) {
        console.error("Could not read from localStorage:", error);
        // Continue even if localStorage fails, rely on context settings
    }

    // Don't show popups on auth pages
    if (pathname === '/login' || pathname === '/signup' || pathname.startsWith('/settings')) {
        return;
    }
    
    // Function to generate a random delay
    const getRandomDelay = () => Math.random() * (MAX_DELAY - MIN_DELAY) + MIN_DELAY;

    let timeoutId: NodeJS.Timeout;

    const schedulePopup = () => {
      timeoutId = setTimeout(() => {
        setIsPopupOpen(true);
      }, getRandomDelay());
    };

    schedulePopup();

    // Cleanup timeout on component unmount or path change
    return () => clearTimeout(timeoutId);

  }, [pathname, isReady, settings.enablePromotionalPopups]);

  if (!isPopupOpen) {
    return null;
  }

  return <ChartRewardsPopup isOpen={isPopupOpen} onOpenChange={setIsPopupOpen} />;
}
