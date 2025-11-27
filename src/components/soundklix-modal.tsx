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
import { SoundklixLogo } from './soundklix-logo';
import Link from 'next/link';

interface SoundklixModalProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
}

export function SoundklixModal({ isOpen, onOpenChange }: SoundklixModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent 
        className="max-w-xl p-0 overflow-hidden bg-card/80 backdrop-blur-xl"
      >
        <div className="p-8">
          <DialogHeader className="text-center items-center">
            <div className="w-32 mx-auto mb-4">
                <SoundklixLogo className="w-full h-auto" />
            </div>
            <DialogTitle className="text-3xl font-bold tracking-tighter mb-2 text-foreground">
                The Home for Indie Music
            </DialogTitle>
            <DialogDescription className="text-base text-muted-foreground">
                Soundklix is a music streaming service dedicated to discovering and promoting independent artists from around the world.
            </DialogDescription>
          </DialogHeader>
          <div className="my-8">
            <iframe width="100%" height="384" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" src="https://soundklix.com/album/83082/various-artists/all-cap/embed" className="rounded-lg border"></iframe>
          </div>
          <DialogFooter className="w-full sm:justify-center">
            <Button asChild size="lg" className="animated-gradient-bg text-primary-foreground">
              <Link href="https://soundklix.com" target="_blank" rel="noopener noreferrer">
                Visit Soundklix
              </Link>
            </Button>
          </DialogFooter>
        </div>
      </DialogContent>
    </Dialog>
  );
}
