
'use client';

import { useEffect, useRef, useState, useTransition } from 'react';
import type { AudexAsset } from '@/lib/types';
import { fetchSoundscapeData } from '@/app/actions';
import type { GenerateSoundscapeOutput } from '@/ai/schemas/soundscape';
import { Loader2, Play, Pause, AlertTriangle } from 'lucide-react';
import { Button } from '../ui/button';
import { Slider } from '../ui/slider';
import { audioPlayerEmitter } from '@/lib/audio-player-emitter';

export function VortexVisualizer({ 
  asset, 
  showControls = true, 
  audioSrc,
  isGlobal = false 
}: { 
  asset: AudexAsset, 
  showControls?: boolean, 
  audioSrc?: string,
  isGlobal?: boolean
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const sourceRef = useRef<MediaElementAudioSourceNode | null>(null);
  const animationFrameRef = useRef<number>();
  
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const [isFetching, startFetching] = useTransition();
  const [visuals, setVisuals] = useState<GenerateSoundscapeOutput | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Only run this effect on the client
    if (typeof window === 'undefined') return;

    startFetching(async () => {
      const result = await fetchSoundscapeData({
        title: asset.title,
        artist: asset.artist,
        genre: asset.genre,
        description: asset.description,
      });
      if (result.data) {
        setVisuals(result.data);
      } else {
        if (!isGlobal) setError(result.error || 'Could not generate soundscape.');
      }
    });
  }, [asset.title, asset.artist, asset.genre, asset.description, isGlobal]);

  useEffect(() => {
    if (isGlobal) {
      const globalAudioElement = document.getElementById('radio-player-audio-element') as HTMLAudioElement;
      if (globalAudioElement) {
        audioRef.current = globalAudioElement;
        setupAudio(globalAudioElement);
        setIsPlaying(!globalAudioElement.paused);
      }
    } else {
      const localAudioElement = document.createElement('audio');
      localAudioElement.crossOrigin = 'anonymous';
      localAudioElement.src = audioSrc || "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3";
      localAudioElement.loop = !showControls;
      audioRef.current = localAudioElement;
      setupAudio(localAudioElement);
    }
  }, [isGlobal, audioSrc, showControls]);
  

  const setupAudio = (element: HTMLAudioElement) => {
    if (!element) return;
    if (!audioContextRef.current) {
        try {
            const context = new (window.AudioContext || (window as any).webkitAudioContext)();
            audioContextRef.current = context;
            const analyser = context.createAnalyser();
            analyser.fftSize = 512;
            analyserRef.current = analyser;
        } catch (e) {
            console.error("AudioContext setup failed:", e);
             if (!isGlobal) {
                setError("Could not initialize audio visualizer. Your browser may not support the Audio API.");
             }
        }
    }
    // Connect source if it doesn't exist or if the element has changed
    if (analyserRef.current && (!sourceRef.current || sourceRef.current.mediaElement !== element)) {
      if(sourceRef.current) {
        sourceRef.current.disconnect();
      }
      const source = audioContextRef.current!.createMediaElementSource(element);
      sourceRef.current = source;
      source.connect(analyserRef.current);
      analyserRef.current.connect(audioContextRef.current!.destination);
    }
};

  const togglePlayPause = () => {
    const audioEl = audioRef.current;
    if (!audioEl) return;
    
    if (audioContextRef.current?.state === 'suspended') {
        audioContextRef.current.resume();
    }
    setupAudio(audioEl);

    if (isPlaying) {
      audioEl.pause();
      audioPlayerEmitter.emit('pause', 'vortex-page');
    } else {
      audioPlayerEmitter.emit('play', 'vortex-page', asset);
      audioEl.play().catch(e => console.error("Play failed:", e));
    }
  };
  
  useEffect(() => {
      const audioEl = audioRef.current;
      if (!audioEl) return;

      const onPlay = () => setIsPlaying(true);
      const onPause = () => setIsPlaying(false);
      const onTimeUpdate = () => setCurrentTime(audioEl.currentTime);
      const onLoadedMetadata = () => setDuration(audioEl.duration);

      audioEl.addEventListener('play', onPlay);
      audioEl.addEventListener('pause', onPause);
      audioEl.addEventListener('timeupdate', onTimeUpdate);
      audioEl.addEventListener('loadedmetadata', onLoadedMetadata);
      audioEl.addEventListener('ended', () => audioPlayerEmitter.emit('stop', 'vortex-page'));

      return () => {
          audioEl.removeEventListener('play', onPlay);
          audioEl.removeEventListener('pause', onPause);
          audioEl.removeEventListener('timeupdate', onTimeUpdate);
          audioEl.removeEventListener('loadedmetadata', onLoadedMetadata);
          audioEl.removeEventListener('ended', () => audioPlayerEmitter.emit('stop', 'vortex-page'));
      }
  }, [audioRef.current]);

  useEffect(() => {
    const draw = () => {
        if (!canvasRef.current || !analyserRef.current || !visuals) {
          animationFrameRef.current = requestAnimationFrame(draw);
          return;
        }
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d')!;
        const bufferLength = analyserRef.current.frequencyBinCount;
        const dataArray = new Uint8Array(bufferLength);
    
        analyserRef.current.getByteFrequencyData(dataArray);
    
        ctx.fillStyle = `rgba(${visuals.backgroundColor[0]}, ${visuals.backgroundColor[1]}, ${visuals.backgroundColor[2]}, 0.1)`;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
    
        const barWidth = (canvas.width / bufferLength) * 2.5;
        let x = 0;
    
        for (let i = 0; i < bufferLength; i++) {
          const barHeight = dataArray[i] * visuals.sensitivity;
          
          const r = visuals.particleColor[0] + (dataArray[i] / 2);
          const g = visuals.particleColor[1] - (dataArray[i] / 2);
          const b = visuals.particleColor[2];
          
          ctx.fillStyle = `rgb(${r}, ${g}, ${b})`;
          ctx.fillRect(x, canvas.height - barHeight / 2, barWidth, barHeight / 2);
    
          x += barWidth + 1;
        }
    
        animationFrameRef.current = requestAnimationFrame(draw);
      };

    const canvas = canvasRef.current;
    let resizeObserver: ResizeObserver;

    if (canvas) {
        resizeObserver = new ResizeObserver(entries => {
            for (let entry of entries) {
                const { width, height } = entry.contentRect;
                canvas.width = width;
                canvas.height = height;
            }
        });
        resizeObserver.observe(canvas);
    }
    
    if (isPlaying) {
       animationFrameRef.current = requestAnimationFrame(draw);
    } else {
        if(animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
    }

    return () => {
      if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
      if (resizeObserver && canvas) resizeObserver.unobserve(canvas);
    };
  }, [isPlaying, visuals]);

  const handleScrub = (value: number[]) => {
    if(audioRef.current) audioRef.current.currentTime = value[0];
  };

  if (!isGlobal && isFetching) {
    return (
      <div className="absolute inset-0 flex flex-col items-center justify-center bg-black text-white z-20">
        <Loader2 className="h-16 w-16 animate-spin text-primary" />
        <p className="mt-4 text-lg">Generating AI Soundscape...</p>
        <p className="text-muted-foreground">Analyzing sonic DNA for {asset.title}</p>
      </div>
    );
  }

  if (!isGlobal && error) {
     return (
      <div className="absolute inset-0 flex flex-col items-center justify-center bg-black text-white z-20 p-8">
        <AlertTriangle className="h-16 w-16 text-destructive" />
        <p className="mt-4 text-lg font-semibold">An Error Occurred</p>
        <p className="text-muted-foreground text-center">{error}</p>
         <Button onClick={() => window.location.reload()} variant="outline" className="mt-6">
            Reload
        </Button>
      </div>
    );
  }

  return (
    <div className="absolute inset-0 bg-black">
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
      
        {showControls && (
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 w-full max-w-2xl px-4">
                <div className="bg-black/50 backdrop-blur-md p-4 rounded-lg border border-white/10 flex items-center gap-4">
                    <Button onClick={togglePlayPause} variant="ghost" size="icon" className="h-12 w-12 text-white hover:bg-white/20">
                        {isPlaying ? <Pause className="h-8 w-8" /> : <Play className="h-8 w-8" />}
                    </Button>
                    <div className="w-full flex items-center gap-3">
                        <span className="text-xs text-white font-mono">{new Date(currentTime * 1000).toISOString().substr(14, 5)}</span>
                        <Slider
                            value={[currentTime]}
                            max={duration || 1}
                            step={1}
                            onValueChange={handleScrub}
                            className="w-full"
                        />
                        <span className="text-xs text-white font-mono">{new Date(duration * 1000).toISOString().substr(14, 5)}</span>
                    </div>
                </div>
            </div>
        )}
    </div>
  );
}
    