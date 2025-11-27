'use client';

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { VSDLogo } from '../vsd-logo';
import { NDRadioLogo } from '../nd-radio-logo';
import { ArrowRight, ArrowRightCircle } from 'lucide-react';
import { Confetti } from '../ui/confetti';
import { motion } from 'framer-motion';
import Link from 'next/link';

interface ChartRewardsPopupProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
}

export function ChartRewardsPopup({ isOpen, onOpenChange }: ChartRewardsPopupProps) {

  const handleDismissForever = () => {
    try {
      localStorage.setItem('hideRewardsPopup', 'true');
      onOpenChange(false);
    } catch (error) {
      console.error("Could not save preference to localStorage:", error);
      onOpenChange(false);
    }
  };


  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg p-0 overflow-hidden animated-gradient-border">
        <div className="relative">
          <Confetti />
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2, ease: "backOut" }}
            className="p-8 flex flex-col justify-center items-center text-center bg-card/80 backdrop-blur-xl"
          >
             <div className="flex items-center justify-center gap-4 mb-6">
                <NDRadioLogo className="h-16 w-auto" />
                <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.5, duration: 0.5, repeat: Infinity, repeatType: 'reverse' }}
                >
                    <ArrowRightCircle className="h-8 w-8 text-primary/70" />
                </motion.div>
                <VSDLogo className="h-16 w-16" />
             </div>

            <DialogHeader>
              <DialogTitle className="text-3xl font-bold tracking-tighter mb-2 animated-gradient-text">
                Chart & Earn VSD Lite!
              </DialogTitle>
              <DialogDescription className="text-base text-muted-foreground max-w-sm mx-auto">
                Did you know? When artists chart on ND Radio, they're rewarded with **VSD Lite tokens**. Your listens directly fuel the AUDEX economy.
              </DialogDescription>
            </DialogHeader>
            <DialogFooter className="w-full flex-col items-center mt-8">
              <Button asChild size="lg" className="w-full max-w-xs animated-gradient-bg text-primary-foreground">
                <Link href="/how-it-works#vsd-tokens">
                  Learn More <ArrowRight className="ml-2" />
                </Link>
              </Button>
               <Button variant="link" size="sm" onClick={handleDismissForever} className="text-muted-foreground mt-4">
                  Don't show this again
              </Button>
            </DialogFooter>
          </motion.div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
