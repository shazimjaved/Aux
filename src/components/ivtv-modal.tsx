'use client';

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter
} from '@/components/ui/dialog';
import { Button } from './ui/button';
import Link from 'next/link';

interface IVTVModalProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
}

export function IVTVModal({ isOpen, onOpenChange }: IVTVModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl p-0">
        <div className="grid grid-cols-1 md:grid-cols-2">
            <div className="p-8 flex flex-col justify-center">
                 <DialogHeader>
                    <DialogTitle className="text-3xl font-bold tracking-tighter mb-4 animated-gradient-text">
                        IVtv Network
                    </DialogTitle>
                    <DialogDescription className="text-base text-muted-foreground">
                        IVtv is the official indie music video TV network of our parent company, IMG. We provide a platform for independent artists to showcase their visual work to a global audience.
                        <br /><br />
                        Artists can upload their music videos, gain exposure, and connect with a community of music lovers and collectors.
                    </DialogDescription>
                </DialogHeader>
                <DialogFooter className="mt-6">
                    <Button asChild>
                        <Link href="https://indievideos.tv" target="_blank" rel="noopener noreferrer">Visit IVtv Network</Link>
                    </Button>
                </DialogFooter>
            </div>
            <div className="aspect-video">
                <div style={{position: 'relative', paddingTop: '56.25%', height: '0'}}>
                    <iframe 
                        src='https://player.viloud.tv/embed/channel/2968a991e17f1c819af7785fa4ee6654?autoplay=1&volume=1&controls=1&title=1&share=1&open_playlist=0&random=0' 
                        style={{position: 'absolute', top: '0', left: '0', width: '100%', height: '100%'}} 
                        frameBorder='0' 
                        allow='autoplay' 
                        allowFullScreen>
                    </iframe>
                </div>
            </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
