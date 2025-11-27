
'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { TrendingUp, CheckCircle2, XCircle, HelpCircle, Loader2, Sparkles } from 'lucide-react';
import { Badge } from '../ui/badge';
import { cn } from '@/lib/utils';
import { Tooltip, TooltipProvider, TooltipTrigger, TooltipContent } from '../ui/tooltip';
import { VSDLogo } from '../vsd-logo';
import { useEffect, useState } from 'react';
import type { AudexAsset } from '@/lib/types';
import { NDRadioLogo } from '../nd-radio-logo';

interface NowPlayingData {
    song: AudexAsset;
    live: {
        listeners: number;
    }
}

export function NowPlayingCard() {
    const [nowPlayingData, setNowPlayingData] = useState<NowPlayingData | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchNowPlaying = async () => {
            try {
                const response = await fetch('/api/now-playing');
                if (!response.ok) {
                    throw new Error('Failed to fetch now playing data');
                }
                const data: NowPlayingData = await response.json();
                setNowPlayingData(data);
            } catch (err: any) {
                setError(err.message);
                console.error(err);
            } finally {
                setIsLoading(false);
            }
        };

        fetchNowPlaying(); // Initial fetch
        const interval = setInterval(fetchNowPlaying, 15000); // Fetch every 15 seconds

        return () => clearInterval(interval); // Cleanup on unmount
    }, []);

    if (isLoading) {
        return (
            <Card className="animated-gradient-border flex items-center justify-center min-h-[400px]">
                <div className="text-center text-muted-foreground">
                    <Loader2 className="h-12 w-12 animate-spin mx-auto" />
                    <p className="mt-4 font-semibold">Connecting to ND Radio Stream...</p>
                </div>
            </Card>
        );
    }

    if (error || !nowPlayingData) {
         return (
            <Card className="animated-gradient-border flex items-center justify-center min-h-[400px]">
                <div className="text-center text-red-400">
                    <XCircle className="h-12 w-12 mx-auto" />
                    <p className="mt-4 font-semibold">Could not connect to stream.</p>
                    <p className="text-sm">{error || "The radio stream data is currently unavailable."}</p>
                </div>
            </Card>
        );
    }

    const { song: nowPlaying } = nowPlayingData;
    const isRegistered = nowPlaying.marketData.isRegistered;
    const auxScore = nowPlaying.marketData.auxScore;

    return (
        <Card className="animated-gradient-border">
            <TooltipProvider>
                <CardHeader className="p-0">
                    <div className="relative aspect-video">
                        <Image
                            src={nowPlaying.imageUrl}
                            alt={nowPlaying.title}
                            fill
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                            className="object-cover w-full h-full"
                            data-ai-hint="abstract soundwave"
                        />
                        <div className="absolute inset-0 bg-black/60"></div>
                    </div>
                </CardHeader>
                <CardContent className="p-6">
                    <div className="flex flex-col sm:flex-row gap-6">
                        <Image
                            src={nowPlaying.imageUrl}
                            alt={nowPlaying.title}
                            width={120}
                            height={120}
                            className="rounded-lg shadow-lg"
                            data-ai-hint={nowPlaying.imageHint}
                        />
                        <div className="flex-1">
                            <p className="text-sm text-muted-foreground">Now Playing on <span className="font-bold text-primary">ND Radio</span></p>
                            <h2 className="text-3xl font-bold tracking-tighter">{nowPlaying.title}</h2>
                            <p className="text-lg text-muted-foreground">{nowPlaying.artist}</p>
                            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 mt-3">
                                <Tooltip>
                                    <TooltipTrigger>
                                        {isRegistered ? (
                                            <Badge variant="default" className="bg-green-500/20 text-green-300 border-green-500/30 gap-2 cursor-help">
                                                <CheckCircle2 className="h-4 w-4" /> Registered on AUDEX
                                            </Badge>
                                        ) : (
                                            <Badge variant="destructive" className="bg-red-500/20 text-red-300 border-red-500/30 gap-2 cursor-help">
                                                <XCircle className="h-4 w-4" /> Not on AUDEX
                                            </Badge>
                                        )}
                                    </TooltipTrigger>
                                    <TooltipContent>
                                        {isRegistered ? <p>This track is a tradable asset on the AUDEX marketplace.</p> : <p>This track is not yet listed on AUDEX.</p>}
                                    </TooltipContent>
                                </Tooltip>

                                {isRegistered && (
                                    <Tooltip>
                                        <TooltipTrigger asChild>
                                            <div className="flex items-center gap-2 font-bold cursor-pointer">
                                                <span className="text-foreground/80">Est. VSD Lite Value:</span>
                                                <VSDLogo className="h-5 w-5" />
                                                <span className="font-code text-xl animated-gradient-text icon-glow">5,249 VSD</span>
                                                <HelpCircle className="h-4 w-4 text-muted-foreground" />
                                            </div>
                                        </TooltipTrigger>
                                        <TooltipContent>
                                            <p className="max-w-xs">The estimated VSD lite token rewards for this track based on current and projected chart performance.</p>
                                        </TooltipContent>
                                    </Tooltip>
                                )}

                                {isRegistered && auxScore && (
                                    <Tooltip>
                                        <TooltipTrigger asChild>
                                            <div className="flex items-center gap-2 text-2xl font-bold cursor-pointer">
                                                <span className="text-foreground/80">AUX:</span>
                                                <span className="font-code text-4xl animated-gradient-text icon-glow">{auxScore}</span>
                                                <HelpCircle className="h-5 w-5 text-muted-foreground" />
                                            </div>
                                        </TooltipTrigger>
                                        <TooltipContent>
                                            <p className="max-w-xs">The AUX Score is our objective measure of a song's intrinsic and market value.</p>
                                        </TooltipContent>
                                    </Tooltip>
                                )}
                            </div>
                        </div>
                    </div>
                </CardContent>
                <CardFooter className="p-6 pt-0 flex flex-wrap gap-4">
                    {isRegistered && (
                        <Button asChild className="flex-1 animated-gradient-bg text-primary-foreground">
                            <Link href={`/asset/${nowPlaying.slug}`}>
                                <TrendingUp className="mr-2 h-4 w-4" /> View & Trade Asset
                            </Link>
                        </Button>
                    )}
                    <Button asChild variant="outline" className="flex-1">
                        <Link href="/vortex/live">
                           <Sparkles className="mr-2 h-4 w-4" /> Launch Live Visualizer
                        </Link>
                    </Button>
                </CardFooter>
            </TooltipProvider>
        </Card>
    );
}
