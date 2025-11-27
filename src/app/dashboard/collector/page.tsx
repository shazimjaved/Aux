
'use client';

import { useUser, useFirestore, useCollection, useMemoFirebase } from "@/firebase";
import { collection, query } from 'firebase/firestore';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Briefcase, BarChart, TrendingUp, TrendingDown, Loader2 } from "lucide-react";
import type { AudexAsset } from "@/lib/types";
import { AssetCard } from "@/components/marketplace/asset-card";
import Link from 'next/link';

export default function CollectorDashboardPage() {
    const { user } = useUser();
    const firestore = useFirestore();

    const ownedAssetsQuery = useMemoFirebase(() => {
        if (!firestore || !user) return null;
        return query(collection(firestore, 'users', user.uid, 'audexAssets'));
    }, [firestore, user]);

    const { data: ownedAssets, isLoading } = useCollection<AudexAsset>(ownedAssetsQuery);

    if (isLoading) {
        return <div className="flex h-screen items-center justify-center"><Loader2 className="h-16 w-16 animate-spin" /></div>;
    }

    const portfolioValue = ownedAssets?.reduce((acc, asset) => acc + asset.marketData.price, 0) || 0;
    const totalAssets = ownedAssets?.length || 0;
    const sortedByChange = ownedAssets ? [...ownedAssets].sort((a, b) => b.marketData.change24h - a.marketData.change24h) : [];
    const bestPerformer = sortedByChange[0];
    const worstPerformer = sortedByChange[sortedByChange.length - 1];

    return (
        <div className="container mx-auto px-4 py-8">
            <header className="mb-8">
                <h1 className="text-4xl font-bold tracking-tighter">Collector Dashboard</h1>
                <p className="text-muted-foreground">Your personal music stock exchange.</p>
            </header>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">
                            Portfolio Value
                        </CardTitle>
                        <BarChart className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">${portfolioValue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
                        <p className="text-xs text-muted-foreground">
                            +5.8% from last month
                        </p>
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">
                            Assets Owned
                        </CardTitle>
                        <Briefcase className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{totalAssets}</div>
                        <p className="text-xs text-muted-foreground">
                            unique music assets
                        </p>
                    </CardContent>
                </Card>
                {bestPerformer && (
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Best Performer (24h)</CardTitle>
                            <TrendingUp className="h-4 w-4 text-green-400" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-xl font-bold truncate">{bestPerformer.title}</div>
                            <p className="text-xs text-green-400 font-semibold">
                                +{bestPerformer.marketData.change24h.toFixed(2)}%
                            </p>
                        </CardContent>
                    </Card>
                )}
                 {worstPerformer && bestPerformer?.id !== worstPerformer?.id && (
                     <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Worst Performer (24h)</CardTitle>
                            <TrendingDown className="h-4 w-4 text-red-400" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-xl font-bold truncate">{worstPerformer.title}</div>
                            <p className="text-xs text-red-400 font-semibold">
                                {worstPerformer.marketData.change24h.toFixed(2)}%
                            </p>
                        </CardContent>
                    </Card>
                 )}
            </div>

             <div className="mt-8">
                <Card>
                    <CardHeader>
                        <CardTitle>Your Collection</CardTitle>
                    </CardHeader>
                    <CardContent>
                        {isLoading ? <Loader2 className="mx-auto h-8 w-8 animate-spin" /> :
                         ownedAssets && ownedAssets.length > 0 ? (
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                                {ownedAssets.map(asset => (
                                    <AssetCard key={asset.id} asset={asset} />
                                ))}
                            </div>
                        ) : (
                            <p className="text-muted-foreground text-center py-8">Your collection is empty. <Link href="/marketplace" className="text-primary underline">Explore the marketplace</Link> to get started.</p>
                        )}
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
