
'use client';

import { VortexVisualizer } from '@/components/vortex/visualizer';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import type { AudexAsset } from '@/lib/types';
import { NDRadioLogo } from '@/components/nd-radio-logo';

const liveStreamAsset: AudexAsset = {
  id: 'live-radio-stream',
  slug: 'live-radio-stream',
  title: 'ND Radio Live',
  artist: 'Now Broadcasting',
  genre: 'Live Stream',
  description: 'The official 24/7 indie music stream of AUDEX.',
  tags: ['live', 'radio', 'stream'],
  imageUrl: 'https://picsum.photos/seed/radiowave/600/600',
  imageHint: 'abstract soundwave',
  marketData: { price: 0, change24h: 0, volume24h: 0, marketCap: 0 },
};

export default function VortexLivePage() {
  return (
    <div className="relative h-[calc(100vh-4rem)] w-full overflow-hidden flex flex-col">
      <div className="absolute top-4 left-4 z-20">
         <Button asChild variant="outline">
           <Link href="/nd-radio">
             <ArrowLeft className="mr-2" />
             Back to ND Radio
           </Link>
         </Button>
       </div>
      <VortexVisualizer asset={liveStreamAsset} audioSrc="https://s123.radiolize.com:8070/radio.mp3" />
       <div className="absolute bottom-0 left-0 right-0 z-10 p-8 bg-gradient-to-t from-black/80 to-transparent pointer-events-none">
        <div className="container mx-auto">
            <div className="mb-2 w-48">
              <NDRadioLogo />
            </div>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tighter text-white drop-shadow-2xl">Live Broadcast</h1>
            <p className="text-xl md:text-2xl text-white/80 drop-shadow-lg">Visualizing the real-time audio stream.</p>
        </div>
      </div>
    </div>
  );
}
