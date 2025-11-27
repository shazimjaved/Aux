
'use client';

import { AssetFilters } from '@/components/marketplace/filters';
import { AssetCard } from '@/components/marketplace/asset-card';
import { useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, query } from 'firebase/firestore';
import { Loader2 } from 'lucide-react';
import type { AudexAsset } from '@/lib/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Sparkles, TrendingUp, Handshake } from 'lucide-react';
import Link from 'next/link';

export default function MarketplacePage() {
  const firestore = useFirestore();

  const assetsQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return query(collection(firestore, 'audexAssets'));
  }, [firestore]);

  const { data: assets, isLoading } = useCollection<AudexAsset>(assetsQuery);

  return (
    <div className="container mx-auto px-4 py-8">
      <header className="text-center mb-12">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tighter mb-4">
          <span className="animated-gradient-text">The New Stock Market for Music</span>
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-4xl mx-auto">
          Welcome to the AUDEX Marketplace, a revolutionary platform where music is more than just sound—it's a tradable asset. Here, every song is a unique digital collectible you can invest in, trade, and own. Discover emerging artists and get a piece of their success from the very beginning.
        </p>
      </header>

       <Card className="mb-12 animated-gradient-border">
          <CardHeader>
              <CardTitle className="flex items-center gap-3 text-2xl">
                  Getting Started
              </CardTitle>
              <CardDescription>
                  Your journey into the new music economy starts here.
              </CardDescription>
          </CardHeader>
          <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Link
              href="/how-it-works"
              className="block p-4 rounded-lg bg-primary/10 hover:bg-primary/20 transition-colors"
            >
                <h4 className="font-bold flex items-center gap-2"><Sparkles className="h-4 w-4" /> Discover Assets</h4>
                <p className="text-sm text-muted-foreground">Browse the marketplace to find tracks from artists you believe in. Each asset has a unique valuation based on our AUX Score.</p>
            </Link>
             <Link
               href="/asset/cybernetic-bloom"
               className="block p-4 rounded-lg bg-primary/10 hover:bg-primary/20 transition-colors"
             >
                <h4 className="font-bold flex items-center gap-2"><TrendingUp className="h-4 w-4" /> Analyze & Trade</h4>
                <p className="text-sm text-muted-foreground">Dive into an asset's detail page to view its price history, order book, and AI-powered sentiment analysis before you trade.</p>
            </Link>
             <Link
               href="/p2p"
               className="block p-4 rounded-lg bg-primary/10 hover:bg-primary/20 transition-colors"
             >
                <h4 className="font-bold flex items-center gap-2"><Handshake className="h-4 w-4" /> Own a Piece of Music</h4>
                <p className="text-sm text-muted-foreground">Buy and sell fractional shares of songs. When you own an asset, you're directly supporting the artist and sharing in their potential success.</p>
            </Link>
          </CardContent>
      </Card>


      <div className="mb-8">
        <AssetFilters />
      </div>
      
      {isLoading ? (
        <div className="flex items-center justify-center h-64">
          <Loader2 className="h-16 w-16 animate-spin" />
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {assets?.map((asset) => (
            <AssetCard key={asset.id} asset={asset} />
          ))}
        </div>
      )}
    </div>
  );
}
