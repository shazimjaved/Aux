
'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import type { AudexAsset } from '@/lib/types';
import { Flame, TrendingUp, Zap, HelpCircle, ArrowUpRight, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, query, orderBy, limit } from 'firebase/firestore';


// Simulate different data for different trending categories
const trendingGenres = [
    { name: 'Cyberpunk', momentum: 92, change: 15.3, color: 'hsl(330 80% 60%)' },
    { name: 'Synthwave', momentum: 85, change: 8.1, color: 'hsl(276, 100%, 50%)' },
    { name: 'Lofi Hip-Hop', momentum: 78, change: 5.5, color: 'hsl(260 80% 70%)' },
];

export default function TrendingPage() {
    const firestore = useFirestore();

    const topVelocityQuery = useMemoFirebase(() => {
        if (!firestore) return null;
        return query(collection(firestore, 'audexAssets'), orderBy('marketData.volume24h', 'desc'), limit(5));
    }, [firestore]);
    const { data: topVelocity, isLoading: isLoadingVelocity } = useCollection<AudexAsset>(topVelocityQuery);

    const breakoutArtistsQuery = useMemoFirebase(() => {
        if (!firestore) return null;
        return query(collection(firestore, 'audexAssets'), orderBy('marketData.marketCap', 'desc'), limit(10));
    }, [firestore]);
    const { data: breakoutArtists, isLoading: isLoadingBreakout } = useCollection<AudexAsset>(breakoutArtistsQuery);
    const breakoutSlice = (breakoutArtists && breakoutArtists.length > 2) ? breakoutArtists.slice(2, 6) : [];

  return (
    <div className="container mx-auto px-4 py-12">
        <TooltipProvider>
            <header className="text-center mb-16">
                <h1 className="text-4xl md:text-6xl font-bold tracking-tighter mb-4">
                <span className="animated-gradient-text">Market Velocity</span>
                </h1>
                <p className="text-lg md:text-xl text-muted-foreground max-w-4xl mx-auto">
                Spot the signals in the noise. This is your real-time feed for breakout assets, artists, and genre trends across the AUDEX exchange.
                </p>
            </header>

            {/* Onboarding Section */}
            <Card className="mb-12 animated-gradient-border">
                <CardHeader>
                    <CardTitle className="flex items-center gap-3">
                        <Flame className="h-6 w-6 icon-glow" />
                        Understanding Market Velocity
                    </CardTitle>
                    <CardDescription>
                        "Trending" on AUDEX is more than just volume. We analyze multiple factors to identify true market momentum. Use this page to discover opportunities before they become mainstream.
                    </CardDescription>
                </CardHeader>
                <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="flex items-start gap-4">
                        <TrendingUp className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
                        <div>
                             <Tooltip>
                                <TooltipTrigger asChild>
                                    <h4 className="font-semibold cursor-help">Trade Velocity</h4>
                                </TooltipTrigger>
                                <TooltipContent>
                                    <p>Measures the speed and frequency of trades for an asset.</p>
                                </TooltipContent>
                            </Tooltip>
                            <p className="text-sm text-muted-foreground">High velocity indicates strong, active interest.</p>
                        </div>
                    </div>
                     <div className="flex items-start gap-4">
                        <Zap className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
                        <div>
                            <Tooltip>
                                <TooltipTrigger asChild>
                                    <h4 className="font-semibold cursor-help">AUX Score Momentum</h4>
                                </TooltipTrigger>
                                <TooltipContent>
                                    <p>Tracks the rate of change in an asset's AUX Score.</p>
                                </TooltipContent>
                            </Tooltip>
                            <p className="text-sm text-muted-foreground">A rising score suggests improving fundamentals.</p>
                        </div>
                    </div>
                     <div className="flex items-start gap-4">
                        <ArrowUpRight className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
                        <div>
                             <Tooltip>
                                <TooltipTrigger asChild>
                                    <h4 className="font-semibold cursor-help">Bid/Ask Ratio</h4>
                                </TooltipTrigger>
                                <TooltipContent>
                                    <p>A high ratio of buy orders (bids) to sell orders (asks) signals bullish sentiment.</p>
                                </TooltipContent>
                            </Tooltip>
                            <p className="text-sm text-muted-foreground">Indicates strong buying pressure.</p>
                        </div>
                    </div>
                </CardContent>
            </Card>


            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                {/* Main Column */}
                <div className="lg:col-span-2 space-y-12">
                    <TrendingAssetsTable
                        title="Highest Trade Velocity"
                        description="Assets with the most frequent trading activity right now."
                        assets={topVelocity || []}
                        isLoading={isLoadingVelocity}
                    />
                </div>

                {/* Right Sidebar */}
                <div className="space-y-8">
                   <BreakoutArtistsCard artists={breakoutSlice || []} isLoading={isLoadingBreakout} />
                   <TrendingGenresCard genres={trendingGenres} />
                </div>
            </div>
        </TooltipProvider>
    </div>
  );
}

interface TrendingAssetsTableProps {
    title: string;
    description: string;
    assets: AudexAsset[];
    isLoading: boolean;
}

function TrendingAssetsTable({ title, description, assets, isLoading }: TrendingAssetsTableProps) {
  return (
      <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-3">
              <TrendingUp className="h-6 w-6 icon-glow" />
              {title}
            </CardTitle>
            <CardDescription>{description}</CardDescription>
          </CardHeader>
          <CardContent>
            {isLoading ? <Loader2 className="h-8 w-8 animate-spin mx-auto" /> :
            <div className="w-full overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Asset</TableHead>
                    <TableHead className="text-right">Price</TableHead>
                    <TableHead className="text-right">24h Change</TableHead>
                    <TableHead className="text-right">
                      <Tooltip>
                          <TooltipTrigger className="cursor-help flex items-center justify-end gap-1">Velocity Score <HelpCircle className="h-4 w-4" /></TooltipTrigger>
                          <TooltipContent>A score based on trade frequency and volume.</TooltipContent>
                      </Tooltip>
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {assets.map((asset) => (
                    <TableRow key={asset.id} className="group">
                      <TableCell>
                          <Link
                              href={`/asset/${asset.slug}`}
                              className="flex items-center gap-4 group-hover:bg-primary/10 -m-3 p-3 rounded-md transition-colors"
                          >
                              <Image
                                  src={asset.imageUrl}
                                  alt={asset.title}
                                  width={48}
                                  height={48}
                                  className="rounded-md"
                                  data-ai-hint={asset.imageHint}
                              />
                              <div>
                                  <p className="font-bold truncate">{asset.title}</p>
                                  <p className="text-sm text-muted-foreground truncate">{asset.artist}</p>
                              </div>
                          </Link>
                      </TableCell>
                      <TableCell className="text-right font-code text-base">${asset.marketData.price.toFixed(2)}</TableCell>
                      <TableCell className={cn("text-right font-semibold", asset.marketData.change24h >= 0 ? "text-green-400" : "text-red-400")}>
                        {asset.marketData.change24h.toFixed(2)}%
                      </TableCell>
                      <TableCell className="text-right font-code font-bold text-lg text-primary">{Math.floor(asset.marketData.volume24h / 1000)}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
            }
          </CardContent>
      </Card>
  );
}

function BreakoutArtistsCard({ artists, isLoading }: { artists: AudexAsset[], isLoading: boolean }) {
    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Zap className="h-5 w-5 icon-glow" />
                    Breakout Artists
                </CardTitle>
                <CardDescription>Artists rapidly climbing the ranks.</CardDescription>
            </CardHeader>
            <CardContent>
                {isLoading ? <Loader2 className="h-8 w-8 animate-spin mx-auto" /> :
                 (artists && artists.length > 0) ? (
                    <ul className="space-y-4">
                        {artists.map(artistAsset => (
                            <li key={artistAsset.artist} className="flex items-center gap-4 group">
                                <Link
                                    href={`/asset/${artistAsset.slug}`}
                                    className="flex-shrink-0"
                                >
                                    <Image
                                        src={artistAsset.imageUrl}
                                        alt={artistAsset.title}
                                        width={40}
                                        height={40}
                                        className="rounded-full"
                                        data-ai-hint={artistAsset.imageHint}
                                    />
                                </Link>
                                <div className="flex-1 min-w-0">
                                    <p className="font-semibold truncate">{artistAsset.artist}</p>
                                    <p className="text-xs text-muted-foreground truncate">Trending with: {artistAsset.title}</p>
                                </div>
                            </li>
                        ))}
                    </ul>
                ) : (
                    <p className="text-muted-foreground text-center text-sm">No breakout artists at the moment.</p>
                )
                }
            </CardContent>
        </Card>
    );
}

function TrendingGenresCard({ genres }: { genres: { name: string, momentum: number, change: number, color: string }[] }) {
    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Flame className="h-5 w-5 icon-glow" />
                    Trending Genres
                </CardTitle>
                <CardDescription>The sound that's capturing the market.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                {genres.map(genre => (
                    <div key={genre.name}>
                        <div className="flex justify-between items-baseline mb-1">
                            <p className="font-semibold" style={{ color: genre.color }}>{genre.name}</p>
                            <p className="text-sm font-semibold" style={{ color: genre.color }}>+{genre.change}%</p>
                        </div>
                        <div className="w-full bg-muted/50 rounded-full h-2.5 overflow-hidden">
                            <div className="h-full rounded-full transition-all duration-1000 ease-out" style={{ width: `${genre.momentum}%`, backgroundColor: genre.color }} />
                        </div>
                    </div>
                ))}
            </CardContent>
        </Card>
    );
}
