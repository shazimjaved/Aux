'use client';

import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from 'recharts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Flame, BarChart3, Loader2 } from 'lucide-react';
import { useTheme } from 'next-themes';
import { VSDLogo } from '../vsd-logo';
import { Button } from '../ui/button';
import Link from 'next/link';
import { useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, query, orderBy, limit } from 'firebase/firestore';
import type { AudexAsset } from '@/lib/types';

export function RadioCharts() {
  const firestore = useFirestore();

  const mostPlayedQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return query(collection(firestore, 'audexAssets'), orderBy('plays', 'desc'), limit(6));
  }, [firestore]);
  const { data: mostPlayedData, isLoading: isLoadingMostPlayed } = useCollection<AudexAsset>(mostPlayedQuery);

  const trendingQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return query(collection(firestore, 'audexAssets'), orderBy('trendingScore', 'desc'), limit(6));
  }, [firestore]);
  const { data: trendingData, isLoading: isLoadingTrending } = useCollection<AudexAsset>(trendingQuery);

  const formattedMostPlayed = mostPlayedData?.map(asset => ({name: asset.title, plays: asset.plays || 0}));
  const formattedTrending = trendingData?.map(asset => ({name: asset.title, trend: asset.trendingScore || 0}));


  return (
    <Card className="animated-gradient-border">
      <CardHeader>
        <CardTitle>ND Radio Charts</CardTitle>
        <CardDescription>
            Listener engagement on ND Radio directly powers these charts. The more a song is played, the higher it climbs.
        </CardDescription>
         <div className="mt-4 p-4 rounded-lg bg-primary/5 border border-primary/20 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
                <VSDLogo className="h-10 w-10" />
                <div>
                    <h4 className="font-bold text-primary">Chart & Earn VSD Lite</h4>
                    <p className="text-sm text-muted-foreground">Top-charting artists are rewarded with VSD lite tokens for their performance.</p>
                </div>
            </div>
            <Button variant="outline" asChild>
                <Link href="/how-it-works#vsd-tokens">Learn More</Link>
            </Button>
        </div>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="most-played">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="most-played">
              <BarChart3 className="mr-2" /> Most Played (7 days)
            </TabsTrigger>
            <TabsTrigger value="trending">
              <Flame className="mr-2" /> Trending Now
            </TabsTrigger>
          </TabsList>
          <TabsContent value="most-played">
            {isLoadingMostPlayed ? <div className="h-[250px] w-full flex items-center justify-center"><Loader2 className="h-8 w-8 animate-spin" /></div> :
            <ChartContainer data={formattedMostPlayed} dataKey="plays" />
            }
          </TabsContent>
          <TabsContent value="trending">
             {isLoadingTrending ? <div className="h-[250px] w-full flex items-center justify-center"><Loader2 className="h-8 w-8 animate-spin" /></div> :
             <ChartContainer data={formattedTrending} dataKey="trend" />
             }
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}

function ChartContainer({ data, dataKey }: { data: any[], dataKey: string }) {
    const textColor = 'rgba(255, 255, 255, 0.7)';
    const purpleColor = '#9900ff';
    const greenColor = '#3dcc13';

    return (
        <div className="h-[250px] w-full mt-6">
            <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data} layout="vertical" margin={{ left: 10 }}>
                    <defs>
                        <linearGradient id="barGradient" x1="0" y1="0" x2="1" y2="0">
                            <stop offset="0%" stopColor={purpleColor} stopOpacity={0.9}>
                                <animate attributeName="stop-color" values={`${purpleColor}; ${greenColor}; ${purpleColor}`} dur="8s" repeatCount="indefinite"></animate>
                            </stop>
                            <stop offset="100%" stopColor={greenColor} stopOpacity={0.3}>
                                <animate attributeName="stop-color" values={`${greenColor}; ${purpleColor}; ${greenColor}`} dur="8s" repeatCount="indefinite"></animate>
                            </stop>
                        </linearGradient>
                    </defs>
                    <XAxis type="number" hide />
                    <YAxis 
                        dataKey="name" 
                        type="category" 
                        stroke={textColor} 
                        axisLine={false} 
                        tickLine={false}
                        tick={{ fontSize: 12 }}
                        width={80}
                        interval={0}
                    />
                    <Tooltip
                        cursor={{ fill: 'rgba(255, 255, 255, 0.1)' }}
                        contentStyle={{
                            backgroundColor: 'rgba(10, 10, 15, 0.8)',
                            borderColor: 'rgba(255, 255, 255, 0.2)',
                            backdropFilter: 'blur(4px)',
                            borderRadius: 'var(--radius)',
                        }}
                    />
                    <Bar dataKey={dataKey} fill="url(#barGradient)" radius={[0, 4, 4, 0]} />
                </BarChart>
            </ResponsiveContainer>
        </div>
    )
}
