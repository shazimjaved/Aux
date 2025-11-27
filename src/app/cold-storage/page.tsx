
'use client';

import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ShieldCheck, Nfc, Gem } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { Progress } from '@/components/ui/progress';
import { useEffect, useState } from 'react';

export default function ColdStoragePage() {
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        // Animate the progress bar on load
        const timer = setTimeout(() => setProgress(68.4), 500);
        return () => clearTimeout(timer);
    }, []);

  return (
    <div className="container mx-auto px-4 py-12">
      <header className="text-center mb-16">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tighter mb-4">
          <span className="animated-gradient-text">The AUDEX Vault</span>
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-4xl mx-auto">
          The ultimate physical collectible. Bridge the gap between digital and physical by securing your most prized music assets in a format you can hold, display, and trust.
        </p>
         <p className="font-bold text-primary text-2xl mt-4 font-headline tracking-widest">COMING 2026</p>
      </header>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-24">
        {/* Left: Card Image */}
        <div className="relative aspect-video lg:aspect-square flex items-center justify-center p-8">
            <div className="absolute inset-0 bg-primary/10 blur-3xl rounded-full animate-[aurora_20s_ease_infinite]"></div>
            <Image
                src="https://picsum.photos/seed/metalcard/800/600"
                alt="AUDEX Vault Card"
                width={800}
                height={600}
                className="rounded-xl shadow-2xl z-10 rotate-[-5deg] hover:rotate-0 hover:scale-105 transition-transform duration-500"
                data-ai-hint="black metal card"
            />
        </div>
        {/* Right: Explanation */}
        <div className="space-y-6">
            <h2 className="text-3xl font-bold tracking-tighter">Tangible Value. Digital Soul.</h2>
            <p className="text-muted-foreground">
                The AUDEX Vault Card is a premium, physical artifact that represents true ownership of your digital music assets. It's more than a collectible; it's a key to your personal vault, offering unparalleled security and a tangible connection to the music you love.
            </p>
            <div className="space-y-4">
                <div className="flex items-start gap-4">
                    <ShieldCheck className="h-6 w-6 text-primary flex-shrink-0 mt-1 icon-glow" />
                    <div>
                        <h3 className="font-semibold">True Cold Storage</h3>
                        <p className="text-sm text-muted-foreground">With a tap, transfer your asset to a secure, offline vault, protecting it from active market threats and preserving it as a long-term holding.</p>
                    </div>
                </div>
                <div className="flex items-start gap-4">
                    <Nfc className="h-6 w-6 text-primary flex-shrink-0 mt-1 icon-glow" />
                    <div>
                        <h3 className="font-semibold">NFC & QR Integration</h3>
                        <p className="text-sm text-muted-foreground">Each card is embedded with a secure NFC chip and a unique, laser-engraved QR code for instant authentication.</p>
                    </div>
                </div>
                <div className="flex items-start gap-4">
                    <Gem className="h-6 w-6 text-primary flex-shrink-0 mt-1 icon-glow" />
                    <div>
                        <h3 className="font-semibold">The Ultimate Collectible</h3>
                        <p className="text-sm text-muted-foreground">Crafted from high-grade anodized aluminum, the Vault Card is a stunning physical piece to display and a testament to your belief in an artist.</p>
                    </div>
                </div>
            </div>
        </div>
      </div>

        <Separator className="my-16" />

      {/* Pre-order Section */}
      <div className="text-center">
        <h2 className="text-3xl md:text-4xl font-bold tracking-tighter mb-4">Become One of the First</h2>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
         The Founder's Edition is strictly limited to 500 cards. Join the waitlist now to secure your place in the next evolution of music collecting. Don't miss out.
        </p>

        <Card className="max-w-2xl mx-auto animated-gradient-border">
          <CardHeader>
            <CardTitle>Reserve Your Founder's Edition Vault Card</CardTitle>
            <div className='py-4'>
                <Progress value={progress} className="w-full" />
                <div className="flex justify-between items-center mt-2 text-sm font-semibold">
                    <span className="text-primary">{342} Reserved</span>
                    <span className="text-muted-foreground">500 Total</span>
                </div>
            </div>
            <CardDescription>Enter your email and the asset you wish to vault.</CardDescription>
          </CardHeader>
          <CardContent>
            <form className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input id="email" type="email" placeholder="you@collector.com" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="song1">Primary Song Asset</Label>
                <Input id="song1" type="text" placeholder="e.g., Cybernetic Bloom" />
              </div>
               <div className="space-y-2">
                <Label htmlFor="song2">Secondary Song Asset (Optional)</Label>
                <Input id="song2" type="text" placeholder="e.g., Solar Flare" />
              </div>
              <Button type="submit" size="lg" className="w-full animated-gradient-bg text-primary-foreground text-lg py-6 mt-4">
                Join the Waitlist
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
