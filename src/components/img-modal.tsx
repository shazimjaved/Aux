'use client';

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from './ui/button';
import Image from 'next/image';
import Link from 'next/link';

interface IMGModalProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
}

export function IMGModal({ isOpen, onOpenChange }: IMGModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent 
        className="max-w-lg p-0 overflow-hidden bg-card/80 backdrop-blur-xl"
      >
        <div className="p-8 flex flex-col justify-center items-center text-center">
          <DialogHeader>
             <div className="w-48 mx-auto mb-4">
                 <Image src="https://i.ibb.co/3wpP3F4/logo-full-256x.png" alt="IMG Logo" width={256} height={64} className="w-full" style={{height: 'auto'}} />
            </div>
            <DialogTitle className="text-3xl font-bold tracking-tighter mb-2 text-foreground">
                IMG – Independent Media Group
            </DialogTitle>
            <DialogDescription className="text-base text-muted-foreground">
                IMG is the parent holding company for all subsidiaries, including AUDEX, ND Radio, and Soundklix.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="mt-8 w-full sm:justify-center">
            <Button asChild size="lg" className="animated-gradient-bg text-primary-foreground">
              <Link href="https://indiemedia.llc" target="_blank" rel="noopener noreferrer">
                Visit IMG
              </Link>
            </Button>
          </DialogFooter>
        </div>
      </DialogContent>
    </Dialog>
  );
}
