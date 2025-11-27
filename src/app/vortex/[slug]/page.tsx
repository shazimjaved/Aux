'use client';

import { notFound, useParams } from 'next/navigation';
import { VortexVisualizer } from '@/components/vortex/visualizer';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowLeft, Loader2 } from 'lucide-react';
import { useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, query, where, limit } from 'firebase/firestore';

export default function VortexPage() {
  const params = useParams();
  const slug = params.slug as string;
  const firestore = useFirestore();

  const assetQuery = useMemoFirebase(() => {
    if (!firestore || !slug) return null;
    return query(collection(firestore, 'audexAssets'), where('slug', '==', slug), limit(1));
  }, [firestore, slug]);

  const { data: assets, isLoading } = useCollection(assetQuery);
  const asset = assets?.[0];
  
  if (isLoading) {
    return <div className="flex h-[calc(100vh-4rem)] items-center justify-center bg-black"><Loader2 className="h-16 w-16 animate-spin text-primary" /></div>;
  }

  if (!asset) {
    notFound();
    return null;
  }

  return (
    <div className="relative h-[calc(100vh-4rem)] w-full overflow-hidden flex flex-col">
      <div className="absolute top-4 left-4 z-20">
         <Button asChild variant="outline">
           <Link href={`/asset/${asset.slug}`}>
             <ArrowLeft className="mr-2" />
             Back to Asset
           </Link>
         </Button>
       </div>
      <VortexVisualizer asset={asset} />
      <div className="absolute bottom-0 left-0 right-0 z-10 p-8 bg-gradient-to-t from-black/80 to-transparent pointer-events-none">
        <div className="container mx-auto">
            <h1 className="text-4xl md:text-6xl font-bold tracking-tighter text-white drop-shadow-2xl">{asset.title}</h1>
            <p className="text-xl md:text-2xl text-white/80 drop-shadow-lg">{asset.artist}</p>
        </div>
      </div>
    </div>
  );
}
