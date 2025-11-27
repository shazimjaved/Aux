'use client';

import { useEffect, useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { Wifi, WifiOff, Loader2 } from 'lucide-react';

interface ConnectionStatusProps {
    isLoading: boolean;
    error: Error | null;
    lastPacketTimestamp?: string;
}

export function ConnectionStatus({ isLoading, error, lastPacketTimestamp }: ConnectionStatusProps) {
  const [lastPacketTime, setLastPacketTime] = useState('N/A');

  useEffect(() => {
    if (lastPacketTimestamp) {
      setLastPacketTime(new Date(lastPacketTimestamp).toLocaleTimeString());
    }
  }, [lastPacketTimestamp]);

  let statusContent;

  if (isLoading) {
    statusContent = (
      <>
        <div className="flex items-center gap-4">
            <Loader2 className="h-10 w-10 animate-spin text-yellow-400 icon-glow" />
            <div>
              <h3 className="text-xl font-bold">Connection Status</h3>
              <p className="text-muted-foreground">Attempting to sync with the VSD Network...</p>
            </div>
        </div>
        <div className="text-center md:text-right">
            <Badge className="bg-yellow-500/20 text-yellow-300 border-yellow-500/30 text-lg py-2 px-4">
                Connecting...
            </Badge>
        </div>
      </>
    );
  } else if (error) {
    statusContent = (
      <>
        <div className="flex items-center gap-4">
            <WifiOff className="h-10 w-10 text-red-400 icon-glow" />
            <div>
              <h3 className="text-xl font-bold">Connection Status</h3>
              <p className="text-muted-foreground">Failed to establish a link to the VSD Network.</p>
            </div>
        </div>
        <div className="text-center md:text-right">
            <Badge variant="destructive" className="bg-red-500/20 text-red-300 border-red-500/30 text-lg py-2 px-4">
                Disconnected
            </Badge>
            <p className="text-xs text-red-400 mt-2">Error: {error.message}</p>
        </div>
      </>
    );
  } else {
    statusContent = (
      <>
        <div className="flex items-center gap-4">
            <Wifi className="h-10 w-10 text-green-400 icon-glow" />
            <div>
              <h3 className="text-xl font-bold">Connection Status</h3>
              <p className="text-muted-foreground">Live data stream between AUDEX and VSD Network is active.</p>
            </div>
        </div>
        <div className="text-center md:text-right">
            <Badge className="bg-green-500/20 text-green-300 border-green-500/30 text-lg py-2 px-4 gap-2">
                <span className="relative flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                </span>
                Connected
            </Badge>
            <p className="text-xs text-muted-foreground mt-2">
                Last Packet Received: {lastPacketTime}
            </p>
        </div>
      </>
    );
  }

  return (
    <div className="p-6 bg-card/50 rounded-lg border flex flex-col md:flex-row items-center justify-between gap-6 overflow-x-auto">
      {statusContent}
    </div>
  );
}
