
'use client';

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { NDRadioLogo } from './nd-radio-logo';
import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Pause, Play, Loader2, Volume2, VolumeX, Radio, Music, History } from 'lucide-react';
import Image from 'next/image';
import { Slider } from '@/components/ui/slider';
import Link from 'next/link';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ScrollArea } from '@/components/ui/scroll-area';

interface Song {
    title: string;
    artist: string;
    art: string;
}
interface NowPlayingData {
    now_playing: {
        song: Song;
    };
    song_history: { song: Song }[];
}

interface NDRadioModalProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
}

const STREAM_URL = "https://s123.radiolize.com:8070/radio.mp3";
const API_URL = "https://s123.radiolize.com/api/nowplaying/13";
const API_KEY = process.env.NEXT_PUBLIC_RADIOLIZE_API_KEY;


export function NDRadioModal({ isOpen, onOpenChange }: NDRadioModalProps) {
    const audioRef = useRef<HTMLAudioElement>(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [volume, setVolume] = useState(0.75);
    const [isMuted, setIsMuted] = useState(false);
    const [nowPlaying, setNowPlaying] = useState<NowPlayingData | null>(null);

    useEffect(() => {
        const fetchNowPlaying = async () => {
             if (!API_KEY) {
                console.error("Radiolize API key not found.");
                return;
             }
             try {
                const response = await fetch(API_URL, { headers: { 'X-API-Key': API_KEY } });
                const data: NowPlayingData = await response.json();
                setNowPlaying(data);
            } catch (e) {
                console.error("Failed to fetch now playing data:", e);
            }
        };

        if (isOpen) {
            fetchNowPlaying();
            const interval = setInterval(fetchNowPlaying, 10000); // Fetch every 10 seconds
            return () => clearInterval(interval);
        }
    }, [isOpen]);

    useEffect(() => {
        if(audioRef.current) {
            audioRef.current.volume = isMuted ? 0 : volume;
        }
    }, [volume, isMuted]);

    const togglePlayPause = () => {
        if (audioRef.current) {
            if (isPlaying) {
                audioRef.current.pause();
            } else {
                // Play returns a promise which can reject if interrupted
                audioRef.current.play().catch(e => console.error("Audio play failed:", e));
            }
        }
    };
    
    useEffect(() => {
        if(audioRef.current && isOpen) {
             // We want to auto-play when the modal opens
            audioRef.current.play().catch(e => console.error("Audio autoplay failed:", e));
        } else if (audioRef.current && !isOpen) {
            audioRef.current.pause();
        }
    },[isOpen]);


    const handleVolumeChange = (value: number[]) => {
        setVolume(value[0]);
        if(isMuted) setIsMuted(false);
    }
    
    const toggleMute = () => {
        setIsMuted(!isMuted);
    }


  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md p-0 bg-card/80 backdrop-blur-xl">
            <Tabs defaultValue="player" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="player"><Play className="mr-2 h-4 w-4" />Player</TabsTrigger>
                <TabsTrigger value="history"><History className="mr-2 h-4 w-4" />History</TabsTrigger>
            </TabsList>
            <TabsContent value="player">
                <div className="p-8 pt-6 flex flex-col justify-center items-center text-center">
                        <Radio className="h-12 w-12 text-primary icon-glow mb-4" />
                        <div className="w-48 mx-auto">
                            <NDRadioLogo />
                        </div>
                        <DialogDescription className="text-base text-muted-foreground mt-2">
                            The official 24/7 indie music stream of AUDEX.
                        </DialogDescription>
                    </div>
                    <div className='p-8 pt-0 space-y-6'>
                        <div className="flex items-center gap-4">
                            {nowPlaying?.now_playing.song.art ? (
                                <Image src={nowPlaying.now_playing.song.art} alt={nowPlaying.now_playing.song.title} width={80} height={80} className="rounded-lg" />
                            ) : (
                                <div className="w-20 h-20 bg-muted rounded-lg flex items-center justify-center">
                                    <Music className="h-8 w-8 text-muted-foreground" />
                                </div>
                            )}
                            <div className="min-w-0">
                                <p className="text-sm text-muted-foreground">Now Playing</p>
                                <h3 className="font-bold text-lg truncate">{nowPlaying?.now_playing?.song.title || 'Loading...'}</h3>
                                <p className="text-muted-foreground truncate">{nowPlaying?.now_playing?.song.artist || '...'}</p>
                            </div>
                        </div>

                        <div className="flex items-center justify-center gap-4 bg-muted/50 p-4 rounded-lg">
                            <Button onClick={togglePlayPause} variant="ghost" size="icon" className="h-16 w-16 text-foreground hover:bg-accent">
                                {isLoading ? <Loader2 className="h-8 w-8 animate-spin" /> : isPlaying ? <Pause className="h-8 w-8" /> : <Play className="h-8 w-8" />}
                            </Button>
                            <div className="flex-1 flex items-center gap-2">
                            <Button onClick={toggleMute} variant="ghost" size="icon" className="text-foreground hover:bg-accent">
                                    {isMuted || volume === 0 ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
                            </Button>
                            <Slider 
                                    value={[isMuted ? 0 : volume]} 
                                    max={1} 
                                    step={0.01} 
                                    onValueChange={handleVolumeChange} 
                                />
                            </div>
                        </div>
                    </div>
                    <DialogFooter className="w-full sm:justify-center p-8 pt-0">
                        <Button asChild size="lg" className="w-full animated-gradient-bg text-primary-foreground">
                        <Link href="https://indieradio.live" target="_blank" rel="noopener noreferrer">
                            Visit ND Radio
                        </Link>
                        </Button>
                    </DialogFooter>
            </TabsContent>
             <TabsContent value="history">
                <ScrollArea className="h-96 p-6">
                    <div className="space-y-4">
                    {nowPlaying?.song_history.map((item, index) => (
                        <div key={index} className="flex items-center gap-4">
                            <Image src={item.song.art} alt={item.song.title} width={48} height={48} className="rounded-md" />
                            <div className="min-w-0">
                                <p className="font-semibold truncate">{item.song.title}</p>
                                <p className="text-sm text-muted-foreground truncate">{item.song.artist}</p>
                            </div>
                        </div>
                    ))}
                    </div>
                </ScrollArea>
             </TabsContent>
            </Tabs>

            <audio 
                ref={audioRef}
                src={STREAM_URL}
                onCanPlay={() => setIsLoading(false)}
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
                preload="auto"
                hidden
            />
      </DialogContent>
    </Dialog>
  );
}
