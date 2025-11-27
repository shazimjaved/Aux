'use client';

import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { audioPlayerEmitter } from '@/lib/audio-player-emitter';
import type { AudexAsset } from '@/lib/types';
import { VortexVisualizer } from './visualizer';
import { useSettings } from '@/context/settings-provider';

export function GlobalVortex() {
  const [activeAsset, setActiveAsset] = useState<AudexAsset | null>(null);
  const { settings, isReady } = useSettings();

  useEffect(() => {
    const handlePlay = (sourceId: string, asset: AudexAsset) => {
      // Don't activate for the main vortex page itself to avoid duplication
      if (sourceId !== 'vortex-page') {
        setActiveAsset(asset);
      }
    };

    const handleStop = () => {
      setActiveAsset(null);
    };

    audioPlayerEmitter.on('play', handlePlay);
    audioPlayerEmitter.on('pause', handleStop);
    audioPlayerEmitter.on('stop', handleStop);

    return () => {
      audioPlayerEmitter.off('play', handlePlay);
      audioPlayerEmitter.off('pause', handleStop);
      audioPlayerEmitter.off('stop', handleStop);
    };
  }, []);

  const shouldRender = isReady && settings.enableGlobalVisualizer && activeAsset;

  return (
    <AnimatePresence>
      {shouldRender && (
        <motion.div
          className="fixed top-0 left-0 right-0 bottom-[var(--footer-height,0px)] z-[-1]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, transition: { duration: 1.5 } }}
          exit={{ opacity: 0, transition: { duration: 1.5 } }}
        >
          <VortexVisualizer
            asset={activeAsset!}
            showControls={false}
            isGlobal={true} // A new prop to tell the visualizer it's a background
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
