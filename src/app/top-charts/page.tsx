'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import type { AudexAsset } from '@/lib/types';
import { ArrowUp, ArrowDown, TrendingUp, BarChart3, LineChart, Star, Crown, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, query, orderBy, limit } from 'firebase/firestore';

export default function TopChartsPage() {
  const firestore = useFirestore();

  const baseAssetsQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return collection(firestore, 'audexAssets');
  }, [firestore]);

  const { data: assets, isLoading } = useCollection<AudexAsset>(baseAssetsQuery);

  const topTraded = assets ? [...assets].sort((a, b) => b.marketData.volume24h - a.marketData.volume24h).slice(0, 10) : [];
  const topGainers = assets ? [...assets].sort((a, b) => b.marketData.change24h - a.marketData.change24h).slice(0, 10) : [];
  const topMarketCap = assets ? [...assets].sort((a, b) => b.marketData.marketCap - a.marketData.marketCap).slice(0, 10) : [];
  const topAux = assets ? [...assets].sort((a, b) => (b.marketData.auxScore || 0) - (a.marketData.auxScore || 0)).slice(0, 10) : [];

  return (
    <div className="container mx-auto px-4 py-12">
      <header className="text-center mb-16">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tighter mb-4">
          <span className="animated-gradient-text">AUDEX Global Charts</span>
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-4xl mx-auto">
          The official leaderboards of the music economy. Track the top-performing assets, biggest movers, and most valuable tracks on the exchange.
        </p>
      </header>

      {isLoading ? (
         <div className="flex items-center justify-center h-64">
          <Loader2 className="h-16 w-16 animate-spin" />
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <ChartCard
            title="Top Traded by Volume (24h)"
            description="Assets with the highest trading activity in the last 24 hours."
            icon={BarChart3}
            assets={topTraded}
            dataKey="volume24h"
            format={(val) => `$${(val / 1000).toFixed(1)}k`}
          />
          <ChartCard
            title="Top Price Gainers (24h)"
            description="Assets with the largest percentage increase in price."
            icon={TrendingUp}
            assets={topGainers}
            dataKey="change24h"
            format={(val) => `+${val.toFixed(2)}%`}
            highlightColor="text-green-400"
          />
          <ChartCard
            title="Highest Market Cap"
            description="The most valuable assets on the AUDEX platform."
            icon={Crown}
            assets={topMarketCap}
            dataKey="marketCap"
            format={(val) => `$${(val / 1000000).toFixed(2)}M`}
          />
          <ChartCard
            title="Top by AUX Score"
            description="Assets with the highest objective valuation score."
            icon={LineChart}
            assets={topAux}
            dataKey="auxScore"
            format={(val) => `${val}`}
            highlightColor="animated-gradient-text"
          />
        </div>
      )}
    </div>
  );
}

interface ChartCardProps {
    title: string;
    description: string;
    icon: React.ElementType;
    assets: AudexAsset[];
    dataKey: keyof AudexAsset['marketData'];
    format: (value: number) => string;
    highlightColor?: string;
}

function ChartCard({ title, description, icon: Icon, assets, dataKey, format, highlightColor }: ChartCardProps) {
  return (
    <Card className="animated-gradient-border">
      <CardHeader>
        <CardTitle className="flex items-center gap-3">
          <Icon className="h-6 w-6 icon-glow" />
          {title}
        </CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="w-full overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[50px]">#</TableHead>
                <TableHead>Asset</TableHead>
                <TableHead className="text-right">Price</TableHead>
                <TableHead className="text-right">{dataKey === 'change24h' ? '% Change' : 'Value'}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {assets.map((asset, index) => (
                <TableRow key={asset.id} className="group">
                  <TableCell className="font-bold text-lg text-muted-foreground">{index + 1}</TableCell>
                  <TableCell>
                      <Link
                        href={`/asset/${asset.slug}`}
                        className="flex items-center gap-3 group-hover:bg-primary/10 -m-2 p-2 rounded-md transition-colors"
                      >
                          <Image
                              src={asset.imageUrl}
                              alt={asset.title}
                              width={40}
                              height={40}
                              className="rounded-md"
                              data-ai-hint={asset.imageHint}
                          />
                          <div>
                              <p className="font-bold truncate">{asset.title}</p>
                              <p className="text-sm text-muted-foreground truncate">{asset.artist}</p>
                          </div>
                      </Link>
                  </TableCell>
                  <TableCell className="text-right font-code">
                      ${asset.marketData.price.toFixed(2)}
                  </TableCell>
                  <TableCell className={cn("text-right font-semibold font-code text-lg", highlightColor)}>
                    {format(asset.marketData[dataKey] as number)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}
