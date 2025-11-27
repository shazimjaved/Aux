
'use client';
import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Play, Pause, ThumbsUp, ThumbsDown, Loader2, ChevronDown, Waves } from 'lucide-react';
import { useSettings } from '@/context/settings-provider';
import { NDRadioLogo } from '../nd-radio-logo';
import { motion, AnimatePresence } from 'framer-motion';
import { audioPlayerEmitter } from '@/lib/audio-player-emitter';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { useUser } from '@/firebase';
import { ToastAction } from '../ui/toast';
import type { AudexAsset } from '@/lib/types';
import { Music } from 'lucide-react';

const STREAM_URL = 'https://s123.radiolize.com:8070/radio.mp3';

interface Song {
    title: string;
    artist: string;
    art: string;
}

interface NowPlayingData {
    song: AudexAsset;
    now_playing: {
        elapsed: number;
        duration: number;
        song: Song;
    }
}

export function RadioPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [asset, setAsset] = useState<AudexAsset | null>(null);
  const [currentSong, setCurrentSong] = useState<Song | null>(null);
  const [elapsed, setElapsed] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isExpanded, setIsExpanded] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [currentVote, setCurrentVote] = useState<'up' | 'down' | null>(null);
  const [voteCount, setVoteCount] = useState(0);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const collapseTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const { toast } = useToast();
  const { settings, isReady } = useSettings();
  const { user } = useUser();

  useEffect(() => {
    const handleOtherPlayerStarts = (sourceId: string, newAsset: AudexAsset) => {
      if (sourceId !== 'radio-player' && audioRef.current && !audioRef.current.paused) {
        audioRef.current.pause();
      } else if (sourceId === 'radio-player') {
        if (newAsset.title !== asset?.title) {
          setAsset(newAsset);
          setCurrentVote(null); // Reset vote for new song
          setVoteCount(Math.floor(Math.random() * 500) + 50); // Simulate initial votes
        }
      }
    };

    audioPlayerEmitter.on('play', handleOtherPlayerStarts);

    return () => {
      audioPlayerEmitter.off('play', handleOtherPlayerStarts);
    };
  }, [asset]);

useEffect(() => {
  let interval: NodeJS.Timeout;

  const fetchMetadata = async () => {
    try {
      const response = await fetch('/api/now-playing');

      if (!response.ok) {
        console.warn('Failed to fetch now-playing:', response.status);
        return;
      }

      const data: NowPlayingData = await response.json();

      // Safely extract song or fallback to null
      const song = data?.now_playing?.song ?? null;

      if (!song || typeof song !== 'object' || !song.title) {
        console.warn('Now-playing data is missing or invalid:', data);
        return;
      }

      // Only update if song is different
      if (song.title !== currentSong?.title) {
        setAsset(data.song);
        setCurrentSong(song);
        setCurrentVote(null);
        setVoteCount(Math.floor(Math.random() * 500) + 50);
         if (isPlaying) {
          audioPlayerEmitter.emit('play', 'radio-player', data.song as AudexAsset);
        }
      }
       setElapsed(data.now_playing?.elapsed || 0);
       setDuration(data.now_playing?.duration || 0);
    } catch (err) {
      console.error('Error fetching now-playing:', err);
    }
  };

  // Initial fetch
  fetchMetadata();

  // Poll every 10 seconds
  interval = setInterval(fetchMetadata, 10000);

  // Cleanup interval on unmount
  return () => clearInterval(interval);
}, [currentSong, isPlaying]);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isPlaying && duration > 0) {
      timer = setInterval(() => {
        setElapsed(prev => (prev + 1 > duration ? 0 : prev + 1));
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isPlaying, duration]);

  useEffect(() => {
    if (isExpanded) {
      if (collapseTimeoutRef.current) clearTimeout(collapseTimeoutRef.current);
      collapseTimeoutRef.current = setTimeout(() => setIsExpanded(false), 8000);
    } else {
      if (collapseTimeoutRef.current) clearTimeout(collapseTimeoutRef.current);
    }
    return () => {
      if (collapseTimeoutRef.current) clearTimeout(collapseTimeoutRef.current);
    };
  }, [isExpanded]);

  const togglePlay = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        if (asset) audioPlayerEmitter.emit('play', 'radio-player', asset);
        audioRef.current.play().catch(console.error);
      }
    }
  };
  
  const handleVote = (e: React.MouseEvent, vote: 'up' | 'down') => {
    e.stopPropagation();

    if (!user) {
        toast({
            title: "Login to Vote",
            description: "You must be logged in to vote for tracks on the Top 40 chart.",
            action: (
              <ToastAction altText="Login" asChild>
                <Link href="/login">Login</Link>
              </ToastAction>
            ),
        });
        return;
    }

    if (currentVote === vote) {
      // User is retracting their vote
      setCurrentVote(null);
      setVoteCount(vote === 'up' ? voteCount - 1 : voteCount + 1);
      toast({ title: 'Vote Retracted' });
    } else {
      // New vote or changing vote
      let countChange = 0;
      if (currentVote === 'up') countChange = -1; // Was up, now down
      if (currentVote === 'down') countChange = 1; // Was down, now up
      
      setCurrentVote(vote);
      setVoteCount(vote === 'up' ? voteCount + countChange + 1 : voteCount + countChange - 1);
      toast({
        title: `Voted ${vote}!`,
        description: `Your vote for "${asset?.title}" has been recorded.`,
      });
    }
  };

  if (!isReady || !settings.showRadioPlayer) {
    return null;
  }

  const progress = duration > 0 ? (elapsed / duration) * 100 : 0;
  const imageUrl = currentSong?.art || asset?.imageUrl;

  return (
    <>
      <audio
        id="radio-player-audio-element"
        ref={audioRef}
        src={STREAM_URL}
        preload="auto"
        crossOrigin="anonymous"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        className="hidden"
      />
      <AnimatePresence>
      {isCollapsed ? (
        <div className="fixed bottom-0 left-0 right-0 flex justify-center z-[100]">
          <motion.div 
              key="collapsed"
              initial={{ y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 100, opacity: 0 }}
          >
              <Button 
                  onClick={() => setIsCollapsed(false)}
                  className="rounded-b-none rounded-t-lg h-10 px-4 flex items-center gap-2 animated-gradient-bg text-primary-foreground"
              >
                  <NDRadioLogo className="h-5 w-auto" />
                  <span className="font-bold">ND Radio</span>
                  {isPlaying ? <Waves className="h-4 w-4 animate-pulse" /> : <Play className="h-4 w-4" />}
              </Button>
          </motion.div>
        </div>
      ) : (
        <div className="fixed bottom-0 left-0 right-0 flex justify-center z-[100] p-4 pointer-events-none">
          <motion.div
              key="expanded"
              initial={{ y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 100, opacity: 0 }}
              className="w-full max-w-sm md:max-w-md lg:max-w-lg pointer-events-auto"
          >
            <TooltipProvider>
              <AnimatePresence>
                {isExpanded && (
                  <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 20 }}
                      transition={{ duration: 0.3, ease: 'easeOut' }}
                      className="absolute bottom-[calc(100%+.5rem)] left-1/2 -translate-x-1/2"
                    >
                      <div className="flex items-center gap-2 text-sm text-muted-foreground bg-card/70 backdrop-blur-md px-3 py-1 rounded-full border border-border/50">
                          <span>Powered by</span><NDRadioLogo className="h-5 w-auto" />
                      </div>
                  </motion.div>
                )}
              </AnimatePresence>
            
              <div
                  className={cn(
                  "bg-card/70 text-card-foreground rounded-lg border border-border/50 backdrop-blur-xl shadow-2xl",
                  "flex flex-col z-[100] transition-all duration-500 ease-in-out overflow-hidden",
                  isExpanded ? "h-80" : "h-20",
                  !isExpanded && "cursor-pointer"
                  )}
                  onClick={() => !isExpanded && setIsExpanded(true)}
              >
                  <div className={cn("flex-grow flex items-center gap-4 p-3 transition-all duration-300", isExpanded && "flex-col pt-6")}>
                    <div className="absolute top-1 right-1 z-10">
                        <Button variant="ghost" size="icon" className="h-6 w-6 text-muted-foreground hover:bg-accent/50" onClick={(e) => { e.stopPropagation(); setIsCollapsed(true); }}>
                            <ChevronDown />
                        </Button>
                    </div>

                  <div className={cn("relative flex-shrink-0 rounded-md overflow-hidden transition-all duration-500 ease-in-out", isExpanded ? "w-32 h-32" : "w-14 h-14")}>
                      {imageUrl ? (
                      <Image src={imageUrl} alt="Album Art" layout="fill" objectFit="cover" />
                      ) : (
                      <div className="w-full h-full flex items-center justify-center bg-muted">
                          <Music className="w-6 h-6 text-muted-foreground" />
                      </div>
                      )}
                  </div>
                  
                  <div className={cn("flex-1 min-w-0", isExpanded && "text-center flex-grow-0")}>
                      <div className={cn("font-semibold truncate", isExpanded ? "text-xl" : "text-base")}>{currentSong?.title || asset?.title || 'Loading...'}</div>
                      <div className={cn("text-muted-foreground truncate", isExpanded ? "text-base" : "text-sm")}>{currentSong?.artist || asset?.artist || '...'}</div>
                  </div>
                  
                  <div className={cn("flex items-center justify-center gap-2 w-full", isExpanded ? "flex" : "hidden")}>
                        <Tooltip>
                            <TooltipTrigger asChild>
                                <Button variant="ghost" size="icon" className={cn("h-12 w-12", currentVote === 'down' && "bg-red-500/20 text-red-300")} onClick={(e) => handleVote(e, 'down')}><ThumbsDown /></Button>
                            </TooltipTrigger>
                            <TooltipContent><p>{currentVote === 'down' ? 'Downvoted' : 'Vote Down'}</p></TooltipContent>
                        </Tooltip>

                        <div className="flex flex-col items-center w-24">
                           <Button variant="ghost" size="icon" className="h-16 w-16" onClick={togglePlay}>
                                {isPlaying ? <Pause className="w-8 h-8" /> : <Play className="w-8 h-8" />}
                           </Button>
                           <AnimatePresence mode="wait">
                                <motion.div key={voteCount} initial={{ y: -10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 10, opacity: 0 }} className="font-bold font-mono text-lg">{voteCount.toLocaleString()}</motion.div>
                           </AnimatePresence>
                        </div>
                        
                        <Tooltip>
                            <TooltipTrigger asChild>
                                <Button variant="ghost" size="icon" className={cn("h-12 w-12", currentVote === 'up' && "bg-green-500/20 text-green-300")} onClick={(e) => handleVote(e, 'up')}><ThumbsUp /></Button>
                            </TooltipTrigger>
                             <TooltipContent><p>{currentVote === 'up' ? 'Upvoted' : 'Vote Up'}</p></TooltipContent>
                        </Tooltip>
                  </div>
                  
                  {!isExpanded && (
                       <div className="flex items-center justify-center gap-1">
                        <Button variant="ghost" size="icon" onClick={(e) => handleVote(e, 'down')} className={cn("h-10 w-10 text-muted-foreground", currentVote === 'down' && "text-red-400")}><ThumbsDown className="w-5 h-5" /></Button>
                         <Button variant="ghost" size="icon" onClick={togglePlay} className="h-12 w-12 rounded-full bg-primary/10">
                             {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
                        </Button>
                        <Button variant="ghost" size="icon" onClick={(e) => handleVote(e, 'up')} className={cn("h-10 w-10 text-muted-foreground", currentVote === 'up' && "text-green-400")}><ThumbsUp className="w-5 h-5" /></Button>
                    </div>
                  )}
                  </div>

                  <div className="px-4 pb-3">
                      <div className={cn("w-full bg-muted/50 rounded-full h-1 overflow-hidden", isExpanded && "h-1.5")}>
                          <div className="bg-primary h-full transition-all duration-1000 linear" style={{ width: `${progress}%` }}></div>
                      </div>
                      {isExpanded && (
                          <div className="flex justify-between text-xs text-muted-foreground mt-1.5">
                              <span>{new Date(elapsed * 1000).toISOString().substr(14, 5)}</span>
                              <span>{new Date(duration * 1000).toISOString().substr(14, 5)}</span>
                          </div>
                      )}
                  </div>
              </div>
            </TooltipProvider>
          </motion.div>
        </div>
      )}
      </AnimatePresence>
    </>
  );
}
