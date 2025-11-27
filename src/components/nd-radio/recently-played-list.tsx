
'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { History, CheckCircle2, XCircle, Loader2 } from 'lucide-react';
import { ScrollArea } from '../ui/scroll-area';
import { cn } from '@/lib/utils';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '../ui/tooltip';
import { mockAssets } from '@/lib/data';
import type { AudexAsset } from '@/lib/types';

interface Song {
    title: string;
    artist: string;
    art: string;
}
interface SongHistoryItem {
    song: Song;
}
interface NowPlayingData {
    song: AudexAsset;
    live: { listeners: number };
    song_history?: SongHistoryItem[];
}


export function RecentlyPlayedList() {
    const [history, setHistory] = useState<SongHistoryItem[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchHistory = async () => {
            setIsLoading(true);
            try {
                const response = await fetch('/api/now-playing');
                if (!response.ok) throw new Error('Failed to fetch station history.');
                const data: NowPlayingData = await response.json();
                setHistory(data.song_history || []);
                setError(null);
            } catch (err: any) {
                console.error(err);
                setError(err.message);
            } finally {
                setIsLoading(false);
            }
        };

        fetchHistory();
        const intervalId = setInterval(fetchHistory, 30000); // Refresh every 30 seconds

        return () => clearInterval(intervalId);
    }, []);

    const findAssetBySong = (song: Song): AudexAsset | undefined => {
      return mockAssets.find(asset => 
        asset.title.toLowerCase() === song.title.toLowerCase() &&
        asset.artist.toLowerCase() === song.artist.toLowerCase()
      );
    }

  return (
      <Card className="animated-gradient-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <History className="h-5 w-5 icon-glow" />
              Station History
            </CardTitle>
            <CardDescription>Tracks you just missed on ND Radio.</CardDescription>
          </CardHeader>
          <CardContent>
            {isLoading ? <div className="flex justify-center items-center h-[480px]"><Loader2 className="h-8 w-8 animate-spin mx-auto" /></div> : 
             error ? <div className="flex justify-center items-center h-[480px] text-destructive">{error}</div> : (
                <ScrollArea className="h-[480px]">
                    <TooltipProvider>
                    {history && history.length > 0 ? (
                        <ul className="space-y-4">
                            {history.slice(1).map((item, index) => {
                                const song = item.song;
                                const audexAsset = findAssetBySong(song);
                                return (
                                    <li key={`${song.title}-${index}`} className="flex items-center gap-4 group">
                                        <Link
                                            href={audexAsset ? `/asset/${audexAsset.slug}` : '#'}
                                            className="flex-shrink-0"
                                        >
                                        <Image
                                            src={song.art || 'https://picsum.photos/seed/placeholder/600/600'}
                                            alt={song.title}
                                            width={56}
                                            height={56}
                                            className="rounded-md group-hover:scale-105 transition-transform"
                                            data-ai-hint="album art"
                                        />
                                        </Link>
                                        <div className="flex-1 min-w-0">
                                        <Link
                                            href={audexAsset ? `/asset/${audexAsset.slug}` : '#'}
                                            className={cn("font-semibold truncate block transition-colors", audexAsset && "hover:text-primary")}
                                        >
                                            {song.title}
                                        </Link>
                                        <p className="text-sm text-muted-foreground truncate">{song.artist}</p>
                                        </div>

                                        <div className="flex flex-col items-end text-right">
                                            {audexAsset && audexAsset.marketData.auxScore && (
                                                <Tooltip>
                                                    <TooltipTrigger>
                                                        <div className="font-bold text-sm cursor-help flex items-center gap-1.5">
                                                            <span className="text-foreground/70">AUX:</span>
                                                            <span className="font-code text-xl animated-gradient-text icon-glow">{audexAsset.marketData.auxScore}</span>
                                                        </div>
                                                    </TooltipTrigger>
                                                    <TooltipContent side="left">
                                                        <p>The objective AUX Score for this asset.</p>
                                                    </TooltipContent>
                                                </Tooltip>
                                            )}
                                            <Tooltip>
                                                <TooltipTrigger className="mt-1">
                                                    {audexAsset ? (
                                                        <CheckCircle2 className="h-5 w-5 text-green-400 flex-shrink-0" />
                                                    ) : (
                                                        <XCircle className="h-5 w-5 text-red-400 flex-shrink-0" />
                                                    )}
                                                </TooltipTrigger>
                                                <TooltipContent side="left">
                                                    <p>{audexAsset ? "Registered on AUDEX" : "Not listed on AUDEX"}</p>
                                                </TooltipContent>
                                            </Tooltip>
                                        </div>
                                    </li>
                                )
                            })}
                        </ul>
                    ) : (
                        <div className="flex items-center justify-center h-full">
                            <p className="text-muted-foreground text-center">No station history available yet.</p>
                        </div>
                    )}
                    </TooltipProvider>
                </ScrollArea>
            )}
          </CardContent>
      </Card>
  );
}
