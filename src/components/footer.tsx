
'use client';

import Link from 'next/link';
import { Logo } from '@/components/logo';
import { IVTVModal } from './ivtv-modal';
import { useState, useRef, useEffect } from 'react';
import { IVTVLogo } from './ivtv-logo';
import { SoundklixModal } from './soundklix-modal';
import { SoundklixLogo } from './soundklix-logo';
import { IMGModal } from './img-modal';
import Image from 'next/image';
import { NDRadioLogo } from './nd-radio-logo';
import { NDRadioModal } from './nd-radio-modal';

export function Footer() {
  const currentYear = new Date().getFullYear();
  const [isIvtvModalOpen, setIsIvtvModalOpen] = useState(false);
  const [isSoundklixModalOpen, setIsSoundklixModalOpen] = useState(false);
  const [isImgModalOpen, setIsImgModalOpen] = useState(false);
  const [isNdRadioModalOpen, setIsNdRadioModalOpen] = useState(false);
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (footerRef.current) {
        const footerHeight = footerRef.current.offsetHeight;
        document.documentElement.style.setProperty('--footer-height', `${footerHeight}px`);
    }
  }, []);

  return (
    <>
      <IVTVModal isOpen={isIvtvModalOpen} onOpenChange={setIsIvtvModalOpen} />
      <SoundklixModal isOpen={isSoundklixModalOpen} onOpenChange={setIsSoundklixModalOpen} />
      <IMGModal isOpen={isImgModalOpen} onOpenChange={setIsImgModalOpen} />
      <NDRadioModal isOpen={isNdRadioModalOpen} onOpenChange={setIsNdRadioModalOpen} />

      <footer ref={footerRef} className="border-t border-white/10 bg-black/20 pt-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
              {/* Partner Logos */}
              <div className="flex items-center gap-4">
                 <button onClick={() => setIsImgModalOpen(true)} className="opacity-70 hover:opacity-100 transition-opacity" title="Independent Media Group">
                    <Image src="https://i.ibb.co/3wpP3F4/logo-full-256x.png" alt="IMG Logo" width={48} height={48} />
                 </button>
                 <button onClick={() => setIsSoundklixModalOpen(true)} className="opacity-70 hover:opacity-100 transition-opacity" title="Soundklix">
                    <SoundklixLogo className="h-10 w-auto" />
                 </button>
                 <button onClick={() => setIsNdRadioModalOpen(true)} className="opacity-70 hover:opacity-100 transition-opacity" title="ND Radio">
                    <NDRadioLogo className="h-10 w-auto" />
                 </button>
                 <button onClick={() => setIsIvtvModalOpen(true)} className="opacity-70 hover:opacity-100 transition-opacity" title="IVtv">
                    <IVTVLogo className="h-10 w-auto" />
                 </button>
              </div>
              
              {/* Footer Links */}
               <div className="flex flex-wrap items-center justify-center md:justify-end gap-x-6 gap-y-2 text-sm text-muted-foreground">
                  <Link href="/about" className="hover:text-primary transition-colors">About</Link>
                  <Link href="/whitepaper" className="hover:text-primary transition-colors">Whitepaper</Link>
                  <Link href="/careers" className="hover:text-primary transition-colors">Careers</Link>
                  <Link href="/use-cases" className="hover:text-primary transition-colors">Use Cases</Link>
                  <Link href="/list-music" className="hover:text-primary transition-colors">For Artists</Link>
                   <Link href="/how-it-works" className="hover:text-primary transition-colors">How It Works</Link>
                   <Link href="/certified" className="hover:text-primary transition-colors">Certified</Link>
              </div>
          </div>

          <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center">
            <div className="text-sm text-muted-foreground mb-4 sm:mb-0 text-center sm:text-left">
              <p>&copy; {currentYear} AUDEX, an IMG Company. All rights reserved.</p>
              <p>3110 1ST AVENUE NORTH SUITE 2M PMB 1122 ST SAINT PETERSBURG, FL 33713</p>
            </div>
            <div className="flex space-x-4">
              <Link href="/terms-of-service" className="text-sm text-muted-foreground hover:text-primary transition-colors">Terms</Link>
              <Link href="/privacy-policy" className="text-sm text-muted-foreground hover:text-primary transition-colors">Privacy</Link>
              <Link href="/learn" className="text-sm text-muted-foreground hover:text-primary transition-colors">Learn</Link>
              <a href="mailto:symbi@vndrmusic.com?subject=Bug Report for AUDEX" className="text-sm text-muted-foreground hover:text-primary transition-colors">Report a Bug</a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
