
'use client';

import { useUser, useFirestore, useCollection, useMemoFirebase } from "@/firebase";
import { collection, query, where, limit } from 'firebase/firestore';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Disc, Heart, Mic, Star, Loader2 } from "lucide-react";
import type { AudexAsset } from "@/lib/types";
import { AssetCard } from "@/components/marketplace/asset-card";

export default function FanDashboardPage() {
    const { profile, loading: isUserLoading } = useUser();
    const firestore = useFirestore();

    const favoriteGenre = profile?.favoriteGenres?.[0] || "Synthwave";

    const recommendationsQuery = useMemoFirebase(() => {
        if (!firestore) return null;
        return query(collection(firestore, 'audexAssets'), where('genre', '==', favoriteGenre), limit(4));
    }, [firestore, favoriteGenre]);

    const { data: recommendedAssets, isLoading: areAssetsLoading } = useCollection<AudexAsset>(recommendationsQuery);

    const isLoading = isUserLoading || areAssetsLoading;

    const stats = {
        favoriteGenre: favoriteGenre,
        followedArtists: profile?.followedArtists?.length || 0,
        favoriteTrack: profile?.favoriteTrack || "N/A",
        wishlistedAssets: profile?.wishlistedAssets?.length || 0,
    };

    return (
        <div className="container mx-auto px-4 py-8">
            <header className="mb-8">
                <h1 className="text-4xl font-bold tracking-tighter">Music Fan Dashboard</h1>
                <p className="text-muted-foreground">Discover and support the music you love.</p>
            </header>
            {isLoading ? <div className="flex items-center justify-center h-64"><Loader2 className="h-12 w-12 animate-spin" /></div> :
            <>
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                     <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">
                                Favorite Genre
                            </CardTitle>
                            <Disc className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{stats.favoriteGenre}</div>
                            <p className="text-xs text-muted-foreground">
                                Based on your activity
                            </p>
                        </CardContent>
                    </Card>
                     <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">
                               Followed Artists
                            </CardTitle>
                            <Mic className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{stats.followedArtists}</div>
                            <p className="text-xs text-muted-foreground">
                                Creators you follow
                            </p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Most Played Track</CardTitle>
                            <Heart className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-xl font-bold truncate">{stats.favoriteTrack}</div>
                             <p className="text-xs text-muted-foreground">
                                Your top track on AUDEX
                            </p>
                        </CardContent>
                    </Card>
                     <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Wishlisted Assets</CardTitle>
                            <Star className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{stats.wishlistedAssets}</div>
                             <p className="text-xs text-muted-foreground">
                                Assets you're watching
                            </p>
                        </CardContent>
                    </Card>
                </div>

                <div className="mt-8">
                    <Card>
                        <CardHeader>
                            <CardTitle>Recommended For You</CardTitle>
                        </CardHeader>
                        <CardContent>
                             {recommendedAssets && recommendedAssets.length > 0 ? (
                                 <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                                    {recommendedAssets.map(asset => (
                                        <AssetCard key={asset.id} asset={asset} />
                                    ))}
                                </div>
                             ) : (
                                <p className="text-muted-foreground text-center py-8">Personalized recommendations will appear here once you're active on the platform.</p>
                             )}
                        </CardContent>
                    </Card>
                </div>
            </>
            }
        </div>
    );
}
