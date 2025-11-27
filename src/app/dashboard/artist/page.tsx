'use client';

import { useUser, useFirestore, useCollection, useMemoFirebase } from "@/firebase";
import { collection, query, where } from 'firebase/firestore';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Library, Music, Users, Loader2 } from "lucide-react";
import type { AudexAsset } from "@/lib/types";
import { AssetCard } from "@/components/marketplace/asset-card";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function ArtistDashboardPage() {
    const { user, profile } = useUser();
    const firestore = useFirestore();

    const listedAssetsQuery = useMemoFirebase(() => {
        if (!firestore || !user) return null;
        
        // Artists and admins see the assets they own on this dashboard.
        // The main admin asset view is in the /admin/assets page.
        return query(collection(firestore, 'audexAssets'), where('ownerId', '==', user.uid));
    }, [firestore, user]);

    const { data: listedAssets, isLoading } = useCollection<AudexAsset>(listedAssetsQuery);

    const stats = {
        totalAssets: listedAssets?.length || 0,
        totalEarnings: listedAssets?.reduce((acc, asset) => acc + (asset.marketData.price * 0.1), 0) || 0, // Simplified earnings
        monthlyListeners: profile?.monthlyListeners || 0,
        followers: profile?.followers || 0,
    };

    return (
        <div className="container mx-auto px-4 py-8">
            <header className="mb-8">
                <h1 className="text-4xl font-bold tracking-tighter">Artist Dashboard</h1>
                <p className="text-muted-foreground">Your creative command center.</p>
            </header>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">
                            Listed Assets
                        </CardTitle>
                        <Library className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{stats.totalAssets}</div>
                        <p className="text-xs text-muted-foreground">
                            songs on the marketplace
                        </p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">
                            Total Earnings (Simulated)
                        </CardTitle>
                        <BarChart className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">${stats.totalEarnings.toLocaleString()}</div>
                         <p className="text-xs text-muted-foreground">
                            from initial sales and royalties
                        </p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Monthly Listeners</CardTitle>
                        <Music className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{stats.monthlyListeners.toLocaleString()}</div>
                         <p className="text-xs text-muted-foreground">
                            across all platforms (simulated)
                        </p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">AUDEX Followers</CardTitle>
                        <Users className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{stats.followers.toLocaleString()}</div>
                         <p className="text-xs text-muted-foreground">
                           users following you here
                        </p>
                    </CardContent>
                </Card>
            </div>
            
            <div className="mt-8">
                <Card>
                    <CardHeader>
                        <CardTitle>Your Music Assets</CardTitle>
                    </CardHeader>
                    <CardContent>
                        {isLoading ? <div className="flex justify-center py-8"><Loader2 className="h-8 w-8 animate-spin" /></div> :
                         listedAssets && listedAssets.length > 0 ? (
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                                {listedAssets.map(asset => (
                                    <AssetCard key={asset.id} asset={asset} />
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-12">
                                <p className="text-muted-foreground mb-4">You haven't listed any music yet.</p>
                                <Button asChild>
                                    <Link href="/list-music">List Your First Track</Link>
                                </Button>
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
