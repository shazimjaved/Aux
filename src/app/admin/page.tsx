'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Activity, BarChart, DollarSign, Users, Loader2 } from "lucide-react";
import { useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, query } from 'firebase/firestore';
import type { UserProfile } from '@/firebase/types';
import type { AudexAsset, Transaction } from '@/lib/types';


export default function AdminPage() {
    const firestore = useFirestore();

    const usersQuery = useMemoFirebase(() => firestore ? query(collection(firestore, 'users')) : null, [firestore]);
    const { data: users, isLoading: isLoadingUsers } = useCollection<UserProfile>(usersQuery);

    const assetsQuery = useMemoFirebase(() => firestore ? query(collection(firestore, 'audexAssets')) : null, [firestore]);
    const { data: assets, isLoading: isLoadingAssets } = useCollection<AudexAsset>(assetsQuery);

    const transactionsQuery = useMemoFirebase(() => firestore ? query(collection(firestore, 'transactions')) : null, [firestore]);
    const { data: transactions, isLoading: isLoadingTransactions } = useCollection<Transaction>(transactionsQuery);

    const isLoading = isLoadingUsers || isLoadingAssets || isLoadingTransactions;

    const totalRevenue = transactions?.reduce((sum, tx) => sum + tx.totalAmount, 0) || 0;
    const totalSales = transactions?.length || 0;

    return (
        <div>
            <header className="mb-8">
                <h1 className="text-4xl font-bold tracking-tighter">Admin Dashboard</h1>
                <p className="text-muted-foreground">Platform overview and key metrics.</p>
            </header>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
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
                        <CardTitle className="text-sm font-medium">Active Users</CardTitle>
                        <Users className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        {isLoading ? <Loader2 className="h-6 w-6 animate-spin" /> : <div className="text-2xl font-bold">{users?.length || 0}</div>}
                        <p className="text-xs text-muted-foreground">+12.2% from last month (simulated)</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Sales</CardTitle>
                        <BarChart className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        {isLoading ? <Loader2 className="h-6 w-6 animate-spin" /> : <div className="text-2xl font-bold">+{totalSales.toLocaleString()}</div>}
                        <p className="text-xs text-muted-foreground">+19% from last month (simulated)</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Assets Under Management</CardTitle>
                        <Activity className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        {isLoading ? <Loader2 className="h-6 w-6 animate-spin" /> : <div className="text-2xl font-bold">{assets?.length || 0}</div>}
                        <p className="text-xs text-muted-foreground">Total assets listed on the platform.</p>
                    </CardContent>
                </Card>
            </div>
            <div className="mt-8">
              <Card>
                <CardHeader>
                  <CardTitle>Recent Activity</CardTitle>
                  <CardDescription>A log of recent administrative and user actions will be shown here.</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-center py-8">Activity feed coming soon.</p>
                </CardContent>
              </Card>
            </div>
        </div>
    );
}
