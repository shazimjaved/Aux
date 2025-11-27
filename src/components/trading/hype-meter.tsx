
"use client";

import { useEffect, useState, useTransition } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { fetchMarketSentiment } from '@/app/actions';
import { GetMarketSentimentOutput } from '@/ai/schemas/sentiment';
import { BrainCircuit, Loader2, HelpCircle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Tooltip, TooltipContent, TooltipTrigger } from '../ui/tooltip';

export function HypeMeter({ artist, title }: { artist: string; title: string }) {
  const [isFetching, startFetching] = useTransition();
  const [sentiment, setSentiment] = useState<GetMarketSentimentOutput | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    startFetching(async () => {
      const result = await fetchMarketSentiment({ artist, title });
      if (result.data) {
        setSentiment(result.data);
      } else {
        setError(result.error || "Could not fetch sentiment.");
      }
    });
  }, [artist, title]);

  const getSentimentColor = (s: string) => {
    switch (s.toLowerCase()) {
      case 'bullish':
      case 'breakout potential':
        return 'bg-green-500/20 text-green-300 border-green-500/30';
      case 'bearish':
        return 'bg-red-500/20 text-red-300 border-red-500/30';
      case 'stable':
        return 'bg-blue-500/20 text-blue-300 border-blue-500/30';
      case 'volatile':
        return 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30';
      default:
        return 'bg-secondary text-secondary-foreground';
    }
  };

  return (
    <Card>
      <CardHeader>
        <Tooltip>
            <TooltipTrigger className="text-left">
                <CardTitle className="flex items-center gap-2 cursor-help">
                <BrainCircuit className="h-5 w-5 icon-glow" />
                AI Sentiment Analysis
                </CardTitle>
            </TooltipTrigger>
            <TooltipContent>
                <p className="max-w-xs">An AI-powered analysis of market sentiment, considering social media buzz, genre trends, and artist momentum.</p>
            </TooltipContent>
        </Tooltip>
      </CardHeader>
      <CardContent>
        {isFetching ? (
          <div className="flex flex-col items-center justify-center h-48">
            <Loader2 className="h-12 w-12 animate-spin text-primary" />
            <p className="mt-4 text-muted-foreground">Analyzing Market Signals...</p>
          </div>
        ) : error ? (
            <div className="flex flex-col items-center justify-center h-48 text-center text-destructive">
                <p>{error}</p>
            </div>
        ) : sentiment ? (
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-4">
                <Tooltip>
                    <TooltipTrigger className="cursor-help">
                        <div className="font-bold text-lg flex items-center gap-2">Hype Score <HelpCircle className="h-4 w-4 text-muted-foreground" /></div>
                    </TooltipTrigger>
                    <TooltipContent>
                        <p>A 0-100 score of market excitement and potential.</p>
                    </TooltipContent>
                </Tooltip>
              <div className="text-4xl font-bold font-code text-primary">{sentiment.hypeScore}</div>
            </div>
            
            <div className="w-full bg-muted/50 rounded-full h-4 overflow-hidden border border-border/50">
              <div 
                className="bg-primary h-full rounded-full transition-all duration-1000 ease-out" 
                style={{ width: `${sentiment.hypeScore}%`}}
              />
            </div>
            
            <div className="flex items-baseline justify-between gap-4">
                <Tooltip>
                    <TooltipTrigger className="cursor-help">
                        <div className="font-bold text-lg flex items-center gap-2">Outlook <HelpCircle className="h-4 w-4 text-muted-foreground" /></div>
                    </TooltipTrigger>
                    <TooltipContent>
                        <p>The AI's one-word summary of market potential.</p>
                    </TooltipContent>
                </Tooltip>
                <Badge className={cn("font-bold text-base", getSentimentColor(sentiment.sentiment))}>
                    {sentiment.sentiment}
                </Badge>
            </div>

            <div>
              <p className="text-sm text-muted-foreground leading-relaxed">{sentiment.analysis}</p>
            </div>
          </div>
        ) : null}
      </CardContent>
    </Card>
  );
}
