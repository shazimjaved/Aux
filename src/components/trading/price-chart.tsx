
"use client"

import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis, TooltipProps } from "recharts"
import { useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, query, where, orderBy, limit } from 'firebase/firestore';
import { Loader2 } from 'lucide-react';

const CustomTooltip = ({ active, payload, label }: TooltipProps<number, string>) => {
  if (active && payload && payload.length) {
    return (
      <div className="p-4 rounded-lg bg-card/80 backdrop-blur-sm border-2 border-[#9900ff]/50 shadow-lg">
        <p className="text-sm text-muted-foreground">{new Date(label).toLocaleDateString()}</p>
        <p className="text-lg font-bold font-code text-[#9900ff]">{`$${payload[0].value?.toFixed(2)}`}</p>
      </div>
    );
  }

  return null;
};

export function PriceChart({ assetId }: { assetId: string }) {
  const firestore = useFirestore();

  const priceHistoryQuery = useMemoFirebase(() => {
    if (!firestore || !assetId) return null;
    // In a real app, you'd have a subcollection for price history. Here we simulate it from transactions.
    return query(collection(firestore, 'transactions'), where('assetId', '==', assetId), orderBy('timestamp', 'desc'), limit(30));
  }, [firestore, assetId]);

  const { data: priceHistory, isLoading } = useCollection(priceHistoryQuery);

  const chartData = priceHistory
    ? [...priceHistory]
        .reverse() // Firestore returns desc, we want chronological for the chart
        .map(trade => ({
          name: new Date(trade.timestamp).toISOString(),
          price: trade.pricePerUnit,
        }))
    : [];


  if (isLoading) {
    return <div className="h-[300px] w-full flex items-center justify-center"><Loader2 className="h-10 w-10 animate-spin" /></div>;
  }
  
  if (!priceHistory || priceHistory.length === 0) {
      return <div className="h-[300px] w-full flex items-center justify-center text-muted-foreground">No price history available for this asset yet.</div>;
  }

  const purpleColor = '#9900ff';
  const greenColor = '#3dcc13';

  return (
    <div className="h-[300px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={chartData}
          margin={{
            top: 5,
            right: 10,
            left: -10,
            bottom: 0,
          }}
        >
          <defs>
            <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={purpleColor} stopOpacity={0.4}/>
              <stop offset="95%" stopColor={purpleColor} stopOpacity={0}/>
            </linearGradient>
             <linearGradient id="cursorGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={greenColor} stopOpacity="1" />
              <stop offset="100%" stopColor={greenColor} stopOpacity="0" />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.1)" />
          <XAxis 
            dataKey="name" 
            tickLine={false}
            axisLine={false}
            tickMargin={8}
            tickFormatter={(str) => new Date(str).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
            tick={{ fill: 'rgba(255, 255, 255, 0.7)', fontSize: 12 }}
          />
          <YAxis 
            orientation="right"
            tickLine={false}
            axisLine={false}
            tickMargin={8}
            domain={['dataMin - 1', 'dataMax + 1']}
            tickFormatter={(value) => `$${value.toFixed(2)}`}
            tick={{ fill: 'rgba(255, 255, 255, 0.7)', fontSize: 12 }}
          />
          <Tooltip
            cursor={{ stroke: 'url(#cursorGradient)', strokeWidth: 2 }}
            content={<CustomTooltip />}
          />
          <Area 
            type="monotone" 
            dataKey="price" 
            stroke={purpleColor} 
            strokeWidth={2.5} 
            fillOpacity={1} 
            fill="url(#colorPrice)" 
            dot={false}
            activeDot={{ 
                r: 6, 
                stroke: greenColor, 
                fill: '#1a0526',
                strokeWidth: 2 
            }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}
