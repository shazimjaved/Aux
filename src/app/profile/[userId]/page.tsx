'use client';

import { useParams } from 'next/navigation';
import { useFirestore, useDoc, useCollection, useMemoFirebase } from '@/firebase';
import { doc, collection, query, where } from 'firebase/firestore';
import type { UserProfile } from '@/firebase/types';
import type { AudexAsset } from '@/lib/types';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2, Mail, User, Disc, Heart } from 'lucide-react';
import { AssetCard } from '@/components/marketplace/asset-card';
import { Badge } from '@/components/ui/badge';

export default function ProfilePage() {
  const params = useParams();
  const userId = params.userId as string;
  const firestore = useFirestore();

  const userDocRef = useMemoFirebase(() => {
    if (!firestore || !userId) return null;
    return doc(firestore, 'users', userId);
  }, [firestore, userId]);
  const { data: profile, isLoading: isProfileLoading } = useDoc<UserProfile>(userDocRef);

  const ownedAssetsQuery = useMemoFirebase(() => {
    if (!firestore || !userId) return null;
    return query(collection(firestore, 'users', userId, 'audexAssets'));
  }, [firestore, userId]);
  const { data: ownedAssets, isLoading: areAssetsLoading } = useCollection<AudexAsset>(ownedAssetsQuery);

  const isLoading = isProfileLoading || areAssetsLoading;
  
  if (isLoading) {
      return <div className="flex h-[calc(100vh-10rem)] items-center justify-center"><Loader2 className="h-16 w-16 animate-spin" /></div>;
  }

  if (!profile) {
    return <div className="flex h-[calc(100vh-10rem)] items-center justify-center"><p className="text-muted-foreground">User not found.</p></div>;
  }

  const userInitial = profile?.firstName ? profile.firstName[0].toUpperCase() : profile?.email?.[0].toUpperCase();

  return (
    <div className="container mx-auto px-4 py-12">
      <header className="flex flex-col md:flex-row items-center gap-8 mb-12">
        <Avatar className="h-32 w-32 border-4 border-primary">
          <AvatarImage src={profile.photoURL} alt={`${profile.firstName} ${profile.lastName}`} />
          <AvatarFallback className="text-4xl">{userInitial}</AvatarFallback>
        </Avatar>
        <div>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tighter">{profile.firstName} {profile.lastName}</h1>
            <p className="text-lg text-muted-foreground font-mono">{userId}</p>
            <div className="flex flex-wrap items-center gap-4 mt-4">
                <Badge variant="secondary" className="text-base"><User className="mr-2" />{profile.role}</Badge>
                {profile.email && <span className="flex items-center gap-2 text-muted-foreground"><Mail className="h-4 w-4" /> {profile.email}</span>}
            </div>
             {profile.favoriteGenres && profile.favoriteGenres.length > 0 && (
                <div className="mt-4">
                    <h3 className="text-sm font-semibold text-muted-foreground mb-2 flex items-center gap-2"><Heart className="h-4 w-4" /> Favorite Genres</h3>
                    <div className="flex flex-wrap gap-2">
                        {profile.favoriteGenres.map((genre: string) => (
                            <Badge key={genre} variant="outline">{genre}</Badge>
                        ))}
                    </div>
                </div>
            )}
        </div>
      </header>

       <div>
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2"><Disc className="h-5 w-5 icon-glow" />Asset Collection</CardTitle>
            </CardHeader>
            <CardContent>
                {ownedAssets && ownedAssets.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                        {ownedAssets.map(asset => (
                            <AssetCard key={asset.id} asset={asset} />
                        ))}
                    </div>
                ) : (
                    <p className="text-center text-muted-foreground py-12">This user's collection is empty.</p>
                )}
            </CardContent>
        </Card>
      </div>
    </div>
  );
}