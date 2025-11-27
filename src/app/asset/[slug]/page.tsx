
'use client';

import { notFound, useParams } from 'next/navigation';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { PriceChart } from '@/components/trading/price-chart';
import { OrderBook } from '@/components/trading/order-book';
import { TradeForm } from '@/components/trading/trade-form';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { cn } from '@/lib/utils';
import { TrendingUp, Layers, Tag, HelpCircle, History, Sparkles, Loader2 } from 'lucide-react';
import { HypeMeter } from '@/components/trading/hype-meter';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, query, where, limit, doc } from 'firebase/firestore';

export default function AssetPage() {
  const params = useParams();
  const slug = params.slug as string;
  const firestore = useFirestore();

  // This is inefficient, but works for a demo. A real app would query by slug directly if it's an indexed field.
  const assetsQuery = useMemoFirebase(() => {
    if (!firestore || !slug) return null;
    return query(collection(firestore, 'audexAssets'), where('slug', '==', slug), limit(1));
  }, [firestore, slug]);
  const { data: assets, isLoading: isAssetLoading } = useCollection(assetsQuery);
  const asset = assets?.[0];

  const ordersQuery = useMemoFirebase(() => {
    if (!firestore || !asset?.id) return null;
    return collection(firestore, 'audexAssets', asset.id, 'orders');
  }, [firestore, asset?.id]);
  
  const { data: orders, isLoading: areOrdersLoading } = useCollection(ordersQuery);

  const tradeHistoryQuery = useMemoFirebase(() => {
      if(!firestore || !asset?.id) return null;
      return query(collection(firestore, `transactions`), where('assetId', '==', asset.id || ''));
  }, [firestore, asset?.id]);
  const { data: tradeHistory, isLoading: isHistoryLoading } = useCollection(tradeHistoryQuery);


  const buyOrders = orders?.filter(o => o.type === 'buy') || [];
  const sellOrders = orders?.filter(o => o.type === 'sell') || [];


  if (isAssetLoading) {
    return <div className="flex h-[calc(100vh-10rem)] items-center justify-center"><Loader2 className="h-16 w-16 animate-spin" /></div>;
  }

  if (!asset) {
    notFound();
    return null;
  }
  
  const isPositiveChange = asset.marketData.change24h >= 0;

  return (
      <div className="container mx-auto px-4 py-8">
          <TooltipProvider>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Left Column - Asset Info & Trading */}
              <div className="lg:col-span-2 space-y-8">
                {/* Header */}
                <div className="flex flex-col sm:flex-row gap-6 items-start">
                  <Image
                    src={asset.imageUrl}
                    alt={asset.title}
                    width={160}
                    height={160}
                    className="rounded-lg shadow-lg"
                    data-ai-hint={asset.imageHint}
                  />
                  <div className="flex-1">
                    <h1 className="text-4xl font-bold font-headline tracking-tighter">{asset.title}</h1>
                    <p className="text-xl text-muted-foreground">{asset.artist}</p>
                    <div className="flex flex-wrap items-baseline gap-x-6 gap-y-4 mt-4">
                      <Tooltip>
                          <TooltipTrigger>
                              <div className="text-4xl font-bold font-code cursor-help">${asset.marketData.price.toFixed(2)}</div>
                          </TooltipTrigger>
                          <TooltipContent>
                              <p>The current market price of one share of this asset.</p>
                          </TooltipContent>
                      </Tooltip>

                      <Tooltip>
                          <TooltipTrigger>
                              <div className={cn('text-lg font-medium px-3 py-1 rounded-md cursor-help', isPositiveChange ? 'bg-green-500/10 text-green-400' : 'bg-red-500/10 text-red-400')}>
                                {isPositiveChange ? '+' : ''}{asset.marketData.change24h.toFixed(2)}% (24h)
                              </div>
                          </TooltipTrigger>
                           <TooltipContent>
                              <p>The percentage change in the asset's price over the last 24 hours.</p>
                          </TooltipContent>
                      </Tooltip>
                       {asset.marketData.auxScore && (
                          <Tooltip>
                              <TooltipTrigger asChild>
                                  <div className="flex items-center gap-2 text-2xl font-bold cursor-pointer">
                                      <span className="text-foreground/80">AUX:</span>
                                      <span className="font-code text-4xl animated-gradient-text icon-glow">{asset.marketData.auxScore}</span>
                                      <HelpCircle className="h-5 w-5 text-muted-foreground" />
                                  </div>
                              </TooltipTrigger>
                              <TooltipContent>
                                  <p className="max-w-xs">The AUX Score is a proprietary, data-driven metric that provides an objective valuation for each music asset, from its sonic uniqueness to its market momentum.</p>
                              </TooltipContent>
                          </Tooltip>
                      )}
                    </div>
                      <div className="mt-4">
                          <Button asChild className="animated-gradient-bg text-primary-foreground">
                              <Link href={`/vortex/${asset.slug}`}>
                                  <Sparkles className="mr-2" />
                                  Launch VORTEX Visualizer
                              </Link>
                          </Button>
                      </div>
                  </div>
                </div>
                
                {/* Chart */}
                <Card>
                  <CardHeader>
                      <Tooltip>
                          <TooltipTrigger className="text-left">
                              <CardTitle className="flex items-center gap-2 cursor-help">
                                  <TrendingUp className="h-5 w-5 icon-glow" />
                                  Price Chart
                              </CardTitle>
                          </TooltipTrigger>
                          <TooltipContent>
                              <p>Historical price performance of this asset.</p>
                          </TooltipContent>
                      </Tooltip>
                  </CardHeader>
                  <CardContent>
                    <PriceChart assetId={asset.id} />
                  </CardContent>
                </Card>

                {/* Trading Form */}
                <TradeForm />

              </div>

              {/* Right Column - Market Data */}
              <div className="space-y-8">
                <Card>
                  <CardHeader>
                       <Tooltip>
                          <TooltipTrigger className="text-left">
                              <CardTitle className="flex items-center gap-2 cursor-help">
                                  <Layers className="h-5 w-5 icon-glow" />
                                  Order Book
                              </CardTitle>
                          </TooltipTrigger>
                           <TooltipContent>
                              <p>A live list of all buy (Bids) and sell (Asks) orders placed by traders.</p>
                           </TooltipContent>
                      </Tooltip>
                  </CardHeader>
                  <CardContent>
                    {areOrdersLoading ? <Loader2 className="mx-auto h-8 w-8 animate-spin" /> : <OrderBook buyOrders={buyOrders} sellOrders={sellOrders} />}
                  </CardContent>
                </Card>

                <Card>
                   <CardHeader>
                       <Tooltip>
                          <TooltipTrigger className="text-left">
                              <CardTitle className="flex items-center gap-2 cursor-help">
                                  <Tag className="h-5 w-5 icon-glow" />
                                  About Asset
                              </CardTitle>
                          </TooltipTrigger>
                           <TooltipContent>
                              <p>A description of the track and its relevant tags.</p>
                           </TooltipContent>
                      </Tooltip>
                   </CardHeader>
                   <CardContent className="space-y-4">
                      <p className="text-sm text-muted-foreground">{asset.description}</p>
                      <div className="flex flex-wrap gap-2">
                      {asset.tags.map((tag: string) => (
                          <Badge key={tag} variant="secondary" className="font-mono">{tag}</Badge>
                      ))}
                      </div>
                   </CardContent>
                </Card>
                
                <HypeMeter artist={asset.artist} title={asset.title} />

                 <Card>
                  <CardHeader>
                       <Tooltip>
                          <TooltipTrigger className="text-left">
                              <CardTitle className="flex items-center gap-2 cursor-help">
                                  <History className="h-5 w-5 icon-glow" />
                                  Trade History
                              </CardTitle>
                          </TooltipTrigger>
                           <TooltipContent>
                              <p>A log of the most recent trades for this asset.</p>
                           </TooltipContent>
                      </Tooltip>
                  </CardHeader>
                  <CardContent>
                    {isHistoryLoading ? <div className="flex justify-center py-4"><Loader2 className="mx-auto h-8 w-8 animate-spin" /></div> :
                     (tradeHistory && tradeHistory.length > 0) ? (
                        <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Price (USD)</TableHead>
                                <TableHead>Amount</TableHead>
                                <TableHead className="text-right">Time</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {tradeHistory?.map((trade: any) => (
                            <TableRow key={trade.id}>
                                <TableCell className={cn("font-code", trade.type === 'buy' ? 'text-green-400' : 'text-red-400')}>
                                    {trade.pricePerUnit.toFixed(2)}
                                </TableCell>
                                <TableCell>{trade.quantity.toFixed(4)}</TableCell>
                                <TableCell className="text-right text-muted-foreground font-code">{new Date(trade.timestamp).toLocaleTimeString()}</TableCell>
                            </TableRow>
                            ))}
                        </TableBody>
                        </Table>
                     ) : (
                        <p className="text-center text-muted-foreground py-4">No trade history for this asset yet.</p>
                     )
                    }
                  </CardContent>
                </Card>
              </div>
            </div>
          </TooltipProvider>
      </div>
  );
}
