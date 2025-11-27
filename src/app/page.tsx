
"use client";

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight, Music, TrendingUp, Zap, Replace, Album, Library } from 'lucide-react';
import Image from 'next/image';
import { useUser } from '@/firebase';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { Loader2 } from 'lucide-react';

export default function LandingPage() {
  const { user, loading } = useUser();
  const router = useRouter();

  useEffect(() => {
    if (!loading && user) {
      // If user is loaded and exists, redirect
      router.push('/dashboard');
    }
  }, [user, loading, router]);

  // Show loader while checking auth state or if user exists (and redirect is imminent)
  if (loading || user) {
    return (
      <div className="flex h-[calc(100vh-10rem)] items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="h-16 w-16 animate-spin text-primary" />
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  // Only render the landing page if loading is complete AND there is no user
  return (
    <div className="flex flex-col min-h-[calc(100vh-4rem)]">
      <main className="flex-1">
        <section className="py-24 md:py-32 lg:py-40 text-center">
          <div className="container px-4 md:px-6">
            <div className="max-w-4xl mx-auto">
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tighter mb-6 animated-gradient-text">
                Tokenize Your Music. Own Your Publishing.
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground mb-8">
                AUDEX is the revolutionary platform for music tokenization. Turn your songs into tradable assets, create NFT albums, and take control of your music's value.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild size="lg" className="animated-gradient-bg text-primary-foreground">
                  <Link href="/marketplace">Explore Marketplace <ArrowRight className="ml-2" /></Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <Link href="/list-music">List Your Music</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        <section id="features" className="py-20 bg-card/50">
          <div className="container px-4 md:px-6">
            <div className="grid gap-12 md:grid-cols-3">
              <div className="flex flex-col items-center text-center">
                <div className="p-4 bg-primary/10 rounded-full mb-4">
                  <Replace className="h-8 w-8 text-primary icon-glow" />
                </div>
                <h3 className="text-2xl font-bold mb-2">Tokenize Your Songs</h3>
                <p className="text-muted-foreground">
                  Convert any song into 100 tradable digital tokens. Create a new revenue stream and let fans invest in your success.
                </p>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="p-4 bg-primary/10 rounded-full mb-4">
                  <Album className="h-8 w-8 text-primary icon-glow" />
                </div>
                <h3 className="text-2xl font-bold mb-2">Create NFT Albums</h3>
                <p className="text-muted-foreground">
                  Bundle your tokenized songs, artwork, and exclusive content into unique, collectible NFT albums.
                </p>
              </div>
              <div className="flex flex-col items-center text-center">
                 <div className="p-4 bg-primary/10 rounded-full mb-4">
                  <Library className="h-8 w-8 text-primary icon-glow" />
                </div>
                <h3 className="text-2xl font-bold mb-2">Manage Publishing</h3>
                <p className="text-muted-foreground">
                  AUDEX provides the tools to manage your digital assets, track royalties, and control your music's publishing rights in a decentralized world.
                </p>
              </div>
            </div>
          </div>
        </section>
        
        <section className="py-24 md:py-32">
            <div className="container px-4 md:px-6">
                <div className="max-w-2xl mx-auto">
                    <h2 className="text-3xl md:text-4xl font-bold tracking-tighter mb-8 text-center">How It Works</h2>
                    <ol className="space-y-6">
                        <li className="flex items-start">
                            <div className="flex-shrink-0 flex items-center justify-center h-8 w-8 rounded-full bg-primary text-primary-foreground font-bold mr-4">1</div>
                            <div className="flex-1">
                                <h4 className="font-semibold text-lg">List & Tokenize</h4>
                                <p className="text-muted-foreground">Upload your track to AUDEX. We convert it into 100 unique digital tokens, ready for the market.</p>
                            </div>
                        </li>
                         <li className="flex items-start">
                            <div className="flex-shrink-0 flex items-center justify-center h-8 w-8 rounded-full bg-primary text-primary-foreground font-bold mr-4">2</div>
                            <div className="flex-1">
                                <h4 className="font-semibold text-lg">Sell & Trade</h4>
                                <p className="text-muted-foreground">Fans and collectors can buy and trade your tokens. You earn from the initial sale and from a royalty on every future trade.</p>
                            </div>
                        </li>
                         <li className="flex items-start">
                            <div className="flex-shrink-0 flex items-center justify-center h-8 w-8 rounded-full bg-primary text-primary-foreground font-bold mr-4">3</div>
                            <div className="flex-1">
                                <h4 className="font-semibold text-lg">Build Your Legacy</h4>
                                <p className="text-muted-foreground">Package your tokenized songs into NFT Albums and manage your entire digital catalog from your artist dashboard.</p>
                            </div>
                        </li>
                    </ol>
                </div>
            </div>
        </section>

      </main>
    </div>
  );
}
