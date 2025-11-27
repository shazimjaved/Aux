
'use client';

import { Check, Copyright, Fingerprint, ShieldCheck, TrendingUp } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Image from 'next/image';
import { MusoLogo } from '@/components/muso-logo';

export default function CertifiedPage() {
  return (
    <div className="container mx-auto px-4 py-16">
      <header className="text-center mb-24">
         <div className="flex justify-center items-center gap-4 mb-6">
            <Image src="https://i.ibb.co/fVjNMVpk/logo2.png" alt="AUDEX Logo" width={100} height={100} />
            <span className="text-4xl font-thin text-muted-foreground">+</span>
            <MusoLogo className="w-32 h-auto" />
        </div>
        <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6">
          <span className="animated-gradient-text">AUDEX Certified Assets</span>
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-4xl mx-auto">
          In partnership with Muso.AI, we're bringing a new level of trust and transparency to music collectibles. An AUDEX Certified asset is a mark of quality and authenticity.
        </p>
      </header>

      <section className="mb-24">
        <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 tracking-tighter">What is an AUDEX Certified Asset?</h2>
            <p className="text-muted-foreground max-w-3xl mx-auto">
                An asset bearing the "AUDEX Certified" badge has undergone a comprehensive verification process powered by Muso.AI's industry-leading music identification technology. It's our commitment to ensuring the integrity of every collectible on our platform.
            </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="flex flex-col items-center text-center">
                <div className="p-4 bg-primary/10 rounded-full mb-4">
                  <Copyright className="h-8 w-8 text-primary icon-glow" />
                </div>
                <h3 className="text-xl font-bold mb-2">Copyright Verified</h3>
                <p className="text-muted-foreground text-sm">The audio is scanned against Muso.AI's vast database to ensure its originality and protect against infringement.</p>
            </div>
             <div className="flex flex-col items-center text-center">
                <div className="p-4 bg-primary/10 rounded-full mb-4">
                  <Fingerprint className="h-8 w-8 text-primary icon-glow" />
                </div>
                <h3 className="text-xl font-bold mb-2">Sample Identification</h3>
                <p className="text-muted-foreground text-sm">Any samples used in the track are identified, paving the way for transparent and automated royalty and clearance processes.</p>
            </div>
             <div className="flex flex-col items-center text-center">
                <div className="p-4 bg-primary/10 rounded-full mb-4">
                  <ShieldCheck className="h-8 w-8 text-primary icon-glow" />
                </div>
                <h3 className="text-xl font-bold mb-2">Ownership Authenticated</h3>
                <p className="text-muted-foreground text-sm">The artist's identity and their right to tokenize the master recording are verified, ensuring you're buying from the source.</p>
            </div>
             <div className="flex flex-col items-center text-center">
                <div className="p-4 bg-primary/10 rounded-full mb-4">
                  <TrendingUp className="h-8 w-8 text-primary icon-glow" />
                </div>
                <h3 className="text-xl font-bold mb-2">Increased Asset Value</h3>
                <p className="text-muted-foreground text-sm">The certification acts as a mark of quality, increasing collector confidence and potentially enhancing the asset's market value.</p>
            </div>
        </div>
      </section>

      <section className="mb-24">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="order-last md:order-first">
                 <h2 className="text-3xl font-bold tracking-tighter mb-4">How It Works</h2>
                 <div className="space-y-6 text-muted-foreground">
                    <p>When an artist prepares to list a new track on AUDEX, they have the option to submit it for certification:</p>
                    <ol className="list-decimal list-inside space-y-4">
                        <li>
                            <strong className="text-foreground">Audio Upload:</strong> The artist uploads their final master audio file to our secure portal.
                        </li>
                         <li>
                            <strong className="text-foreground">Muso.AI Analysis:</strong> Our system sends the audio's unique fingerprint to Muso.AI. Their engine performs a deep analysis, checking for copyrighted material and identifying any samples used.
                        </li>
                         <li>
                            <strong className="text-foreground">Verification Report:</strong> A report is generated. If the track is original and clear of unauthorized material, it automatically receives the "AUDEX Certified" status.
                        </li>
                         <li>
                            <strong className="text-foreground">Badge of Honor:</strong> The asset is minted on the marketplace with the official certification badge, visible to all collectors.
                        </li>
                    </ol>
                 </div>
            </div>
             <div className="order-first md:order-last">
                 <Card className="animated-gradient-border">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2"><Check /> The Certification Badge</CardTitle>
                    </CardHeader>
                    <CardContent className="text-center">
                        <div className="bg-card/50 rounded-lg p-8">
                             <div className="inline-flex items-center gap-2 border-2 border-green-400/50 bg-green-900/50 text-green-300 rounded-full px-4 py-2">
                                <ShieldCheck className="h-5 w-5" />
                                <span className="font-bold">AUDEX Certified</span>
                            </div>
                            <p className="text-muted-foreground mt-4 text-sm">Look for this badge on asset pages to know you're collecting a verified, authentic piece of music history.</p>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
      </section>

      <div className="text-center">
        <h2 className="text-3xl font-bold">A Partnership for a Fairer Music Industry</h2>
        <p className="mt-4 max-w-3xl mx-auto text-muted-foreground">
            Our collaboration with Muso.AI is a cornerstone of our commitment to building an equitable and trustworthy platform. By combining their world-class audio identification with our innovative marketplace, we're setting a new standard for what a digital music collectible can be.
        </p>
      </div>

    </div>
  );
}
