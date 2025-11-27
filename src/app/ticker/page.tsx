
'use client';

import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';
import { ArrowUp, ArrowDown } from 'lucide-react';
import { VSDLogo } from '@/components/vsd-logo';

interface TickerItem {
  title: string;
  artist: string;
  price: number;
  change24h: number;
}

export default function TickerPage() {
  const [data, setData] = useState<TickerItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // In a real app, you might fetch from a different origin if embedding
        const response = await fetch('/api/ticker');
        const tickerData: TickerItem[] = await response.json();
        // Duplicate the data to create a seamless loop
        setData([...tickerData, ...tickerData]);
      } catch (error) {
        console.error("Failed to fetch ticker data:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, []);

  if (isLoading) {
    return <div className="bg-black text-white h-screen flex items-center justify-center">Loading Ticker...</div>;
  }
  
  return (
    <div className="bg-black text-white h-screen overflow-hidden flex items-center">
        <div className="w-full flex ticker-container">
            <div className="ticker-track">
                {data.map((item, index) => (
                    <div key={index} className="flex items-center gap-6 px-8 py-3">
                        <div className="flex items-center gap-2">
                           <VSDLogo className="h-5 w-5" />
                           <span className="font-bold text-lg">{item.title}</span>
                           <span className="text-muted-foreground text-sm">({item.artist})</span>
                        </div>
                        <div className="flex items-center gap-3 font-mono">
                            <span className="text-lg">${item.price.toFixed(2)}</span>
                            <div className={cn("flex items-center text-sm", item.change24h >= 0 ? 'text-green-400' : 'text-red-400')}>
                                {item.change24h >= 0 ? <ArrowUp className="h-4 w-4" /> : <ArrowDown className="h-4 w-4" />}
                                {item.change24h.toFixed(2)}%
                            </div>
                        </div>
                         <div className="h-6 w-px bg-border/50"></div>
                    </div>
                ))}
            </div>
        </div>
        <style jsx>{`
            .ticker-container {
                mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent);
            }
            .ticker-track {
                display: flex;
                white-space: nowrap;
                will-change: transform;
                animation: scroll 120s linear infinite;
            }
            @keyframes scroll {
                from { transform: translateX(0); }
                to { transform: translateX(-50%); }
            }
        `}</style>
    </div>
  );
}

