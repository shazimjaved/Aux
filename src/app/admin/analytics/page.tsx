'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download, Users, DollarSign, Music, BarChart2, Loader2 } from "lucide-react";
import { ResponsiveContainer, LineChart, CartesianGrid, XAxis, YAxis, Tooltip, Legend, Line, TooltipProps } from 'recharts';
import { useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, query } from 'firebase/firestore';
import type { UserProfile } from '@/firebase/types';
import type { AudexAsset, Transaction } from '@/lib/types';


// Placeholder data for the chart
const data = [
  { name: 'Jan', revenue: 4000, users: 2400 },
  { name: 'Feb', revenue: 3000, users: 1398 },
  { name: 'Mar', revenue: 2000, users: 9800 },
  { name: 'Apr', revenue: 2780, users: 3908 },
  { name: 'May', revenue: 1890, users: 4800 },
  { name: 'Jun', revenue: 2390, users: 3800 },
  { name: 'Jul', revenue: 3490, users: 4300 },
];

const CustomTooltip = ({ active, payload, label }: TooltipProps<number, string>) => {
  if (active && payload && payload.length) {
    return (
      <div className="p-4 rounded-lg bg-card/80 backdrop-blur-sm border-2 border-primary/20 shadow-lg animated-gradient-border">
        <p className="text-sm text-muted-foreground">{label}</p>
        {payload.map((pld, index) => (
            <div key={index} style={{ color: pld.color }}>
                {pld.name}: {pld.value?.toLocaleString()}
            </div>
        ))}
      </div>
    );
  }

  return null;
};


export default function AnalyticsPage() {
    const firestore = useFirestore();

    const usersQuery = useMemoFirebase(() => firestore ? query(collection(firestore, 'users')) : null, [firestore]);
    const { data: users, isLoading: isLoadingUsers } = useCollection<UserProfile>(usersQuery);

    const assetsQuery = useMemoFirebase(() => firestore ? query(collection(firestore, 'audexAssets')) : null, [firestore]);
    const { data: assets, isLoading: isLoadingAssets } = useCollection<AudexAsset>(assetsQuery);

    const transactionsQuery = useMemoFirebase(() => firestore ? query(collection(firestore, 'transactions')) : null, [firestore]);
    const { data: transactions, isLoading: isLoadingTransactions } = useCollection<Transaction>(transactionsQuery);

    const isLoading = isLoadingUsers || isLoadingAssets || isLoadingTransactions;

    const totalRevenue = transactions?.reduce((sum, tx) => sum + tx.totalAmount, 0) || 0;
    
  return (
    <div>
        <header className="mb-8 flex items-center justify-between">
            <div>
                <h1 className="text-4xl font-bold tracking-tighter">Analytics & Reporting</h1>
                <p className="text-muted-foreground">Track platform growth and key performance indicators.</p>
            </div>
            <Button>
                <Download className="mr-2 h-4 w-4" />
                Export Reports
            </Button>
        </header>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Total Users</CardTitle>
                    <Users className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    {isLoading ? <Loader2 className="h-6 w-6 animate-spin" /> : <div className="text-2xl font-bold">{users?.length.toLocaleString() || 0}</div>}
                    <p className="text-xs text-muted-foreground">+12.2% from last month (simulated)</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
                    <DollarSign className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    {isLoading ? <Loader2 className="h-6 w-6 animate-spin" /> : <div className="text-2xl font-bold">${totalRevenue.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</div>}
                    <p className="text-xs text-muted-foreground">+20.1% from last month (simulated)</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Assets Listed</CardTitle>
                    <Music className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    {isLoading ? <Loader2 className="h-6 w-6 animate-spin" /> : <div className="text-2xl font-bold">{assets?.length.toLocaleString() || 0}</div>}
                    <p className="text-xs text-muted-foreground">+5.2% from last month (simulated)</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Total Trades</CardTitle>
                    <BarChart2 className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    {isLoading ? <Loader2 className="h-6 w-6 animate-spin" /> : <div className="text-2xl font-bold">+{transactions?.length.toLocaleString() || 0}</div>}
                    <p className="text-xs text-muted-foreground">+22% from last month (simulated)</p>
                </CardContent>
            </Card>
        </div>

        <div className="mt-8">
            <Card>
                <CardHeader>
                    <CardTitle>Platform Growth</CardTitle>
                    <CardDescription>A monthly overview of total revenue and user growth.</CardDescription>
                </CardHeader>
                <CardContent className="pl-2">
                    <div className="h-[350px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={data}>
                                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border) / 0.2)" />
                                <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" />
                                <YAxis stroke="hsl(var(--muted-foreground))" />
                                <Tooltip content={<CustomTooltip />} />
                                <Legend />
                                <Line type="monotone" dataKey="revenue" name="Revenue ($)" stroke="#9900ff" strokeWidth={2} activeDot={{ r: 8 }} />
                                <Line type="monotone" dataKey="users" name="New Users" stroke="#3dcc13" strokeWidth={2} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </CardContent>
            </Card>
        </div>
    </div>
  );
}
