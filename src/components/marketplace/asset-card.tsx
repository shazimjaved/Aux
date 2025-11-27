import Link from 'next/link';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import type { AudexAsset } from '@/lib/types';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowUp, ArrowDown } from 'lucide-react';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

interface AssetCardProps {
  asset: AudexAsset;
}

export function AssetCard({ asset }: AssetCardProps) {
  const isPositiveChange = asset.marketData.change24h >= 0;

  return (
    <TooltipProvider>
      <Link href={`/asset/${asset.slug}`} className="group block h-full">
        <Card className="overflow-hidden h-full flex flex-col transition-all duration-300 ease-in-out hover:shadow-primary/20 hover:shadow-lg hover:-translate-y-1 border-transparent hover:border-primary/30">
          <CardHeader className="p-0">
            <div className="aspect-square relative overflow-hidden">
              <Image
                src={asset.imageUrl}
                alt={asset.title}
                width={600}
                height={600}
                data-ai-hint={asset.imageHint}
                className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
            </div>
          </CardHeader>
          <CardContent className="p-4 flex-grow flex flex-col justify-between">
            <div>
              <h3 className="font-headline text-lg font-bold tracking-tight truncate">{asset.title}</h3>
              <p className="text-sm text-muted-foreground truncate">{asset.artist}</p>
            </div>
          </CardContent>
          <CardFooter className="p-4 pt-0 flex justify-between items-end">
            <div>
                <Tooltip>
                    <TooltipTrigger asChild>
                        <div className="text-2xl font-bold font-code cursor-help">${asset.marketData.price.toFixed(2)}</div>
                    </TooltipTrigger>
                    <TooltipContent>
                        <p>Current market price</p>
                    </TooltipContent>
                </Tooltip>
                <Tooltip>
                    <TooltipTrigger asChild>
                        <div
                            className={cn(
                            'flex items-center text-sm font-medium cursor-help',
                            isPositiveChange ? 'text-green-400' : 'text-red-400'
                            )}
                        >
                            {isPositiveChange ? <ArrowUp className="h-4 w-4" /> : <ArrowDown className="h-4 w-4" />}
                            <span>{asset.marketData.change24h.toFixed(2)}%</span>
                        </div>
                    </TooltipTrigger>
                    <TooltipContent>
                        <p>Price change in the last 24 hours.</p>
                    </TooltipContent>
                </Tooltip>
            </div>
            <Badge variant="secondary" className="font-mono">{asset.genre}</Badge>
          </CardFooter>
        </Card>
      </Link>
    </TooltipProvider>
  );
}
