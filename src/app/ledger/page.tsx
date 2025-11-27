
'use client';

import { useFirestore, useCollection, useMemoFirebase, useUser } from '@/firebase';
import { collection, query, orderBy, limit } from 'firebase/firestore';
import type { AudexAsset, Transaction } from '@/lib/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { BookOpen, Repeat, Library, Loader2, LogIn } from 'lucide-react';
import Link from 'next/link';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { VSDLogo } from '@/components/vsd-logo';
import { formatDistanceToNow } from 'date-fns';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const PUBLIC_ITEM_LIMIT = 5;

export default function LedgerPage() {
  const firestore = useFirestore();
  const { user } = useUser();

  const transactionsQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return query(collection(firestore, 'transactions'), orderBy('timestamp', 'desc'), limit(50));
  }, [firestore]);
  const { data: transactions, isLoading: isLoadingTransactions } = useCollection<Transaction>(transactionsQuery);

  const assetsQuery = useMemoFirebase(() => {
      if (!firestore) return null;
      return query(collection(firestore, 'audexAssets'), orderBy('title', 'asc'));
  }, [firestore]);
  const { data: assets, isLoading: isLoadingAssets } = useCollection<AudexAsset>(assetsQuery);


  return (
    <div className="container mx-auto px-4 py-12">
      <header className="text-center mb-16">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tighter mb-4">
          <span className="animated-gradient-text">The Public Ledger</span>
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-4xl mx-auto">
          A transparent, immutable record of all activity on the AUDEX platform. This is the source of truth for the new music economy.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-3"><Repeat className="h-6 w-6 icon-glow" /> Recent Transactions</CardTitle>
                <CardDescription>The latest trades completed on the marketplace.</CardDescription>
            </CardHeader>
            <CardContent className="relative">
                 <div className="w-full overflow-x-auto">
                    {isLoadingTransactions ? <div className="flex justify-center h-96 items-center"><Loader2 className="mx-auto h-8 w-8 animate-spin" /></div> : <TransactionTable transactions={transactions || []} isLoggedIn={!!user} />}
                </div>
                {!user && !isLoadingTransactions && (transactions?.length || 0) > PUBLIC_ITEM_LIMIT && <LoginPrompt />}
            </CardContent>
        </Card>
         <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-3"><Library className="h-6 w-6 icon-glow" /> Asset Ownership</CardTitle>
                <CardDescription>A complete list of all tokenized assets and their current owners.</CardDescription>
            </CardHeader>
            <CardContent className="relative">
                 <div className="w-full overflow-x-auto">
                    {isLoadingAssets ? <div className="flex justify-center h-96 items-center"><Loader2 className="mx-auto h-8 w-8 animate-spin" /></div> : <AssetOwnershipTable assets={assets || []} isLoggedIn={!!user}/>}
                </div>
                 {!user && !isLoadingAssets && (assets?.length || 0) > PUBLIC_ITEM_LIMIT && <LoginPrompt />}
            </CardContent>
        </Card>
      </div>
    </div>
  );
}


function TransactionTable({ transactions, isLoggedIn }: { transactions: Transaction[], isLoggedIn: boolean }) {
    if (transactions.length === 0) return <p className="text-center text-muted-foreground py-8">No transactions yet.</p>;

    const itemsToShow = isLoggedIn ? transactions : transactions.slice(0, PUBLIC_ITEM_LIMIT);
    const blurredItemsCount = isLoggedIn ? 0 : Math.min(5, transactions.length - PUBLIC_ITEM_LIMIT);


    return (
         <Table>
            <TableHeader>
            <TableRow>
                <TableHead>Asset</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead className="text-right">Time</TableHead>
            </TableRow>
            </TableHeader>
            <TableBody>
            {itemsToShow.map((tx) => (
                <TableRow key={tx.id}>
                <TableCell>
                    <Link href={`/asset/${tx.assetId}`} className="font-medium hover:underline">{tx.assetTitle}</Link>
                    <div className="text-xs text-muted-foreground font-mono">
                        From: <Link href={`/profile/${tx.sellerId}`} className="hover:underline">{tx.sellerId.substring(0,8)}</Link>
                        <br/>
                        To: <Link href={`/profile/${tx.buyerId}`} className="hover:underline">{tx.buyerId.substring(0,8)}</Link>
                    </div>
                </TableCell>
                <TableCell><Badge variant="secondary">TRADE</Badge></TableCell>
                 <TableCell className="font-code flex items-center gap-1.5"><VSDLogo className="h-4 w-4"/> {tx.totalAmount.toFixed(2)}</TableCell>
                <TableCell className="text-right text-muted-foreground">{formatDistanceToNow(new Date(tx.timestamp), { addSuffix: true })}</TableCell>
                </TableRow>
            ))}
            {!isLoggedIn && Array.from({ length: blurredItemsCount }).map((_, index) => (
                <TableRow key={`blur-tx-${index}`} className="blur-sm pointer-events-none">
                     <TableCell>
                        <p className="font-medium">Blurred Transaction</p>
                        <div className="text-xs text-muted-foreground font-mono">From: ******<br/>To: ******</div>
                    </TableCell>
                    <TableCell><Badge variant="secondary">TRADE</Badge></TableCell>
                    <TableCell className="font-code">**.**</TableCell>
                    <TableCell className="text-right text-muted-foreground">sometime ago</TableCell>
                </TableRow>
            ))}
            </TableBody>
        </Table>
    );
}

function AssetOwnershipTable({ assets, isLoggedIn }: { assets: AudexAsset[], isLoggedIn: boolean }) {
    if (assets.length === 0) return <p className="text-center text-muted-foreground py-8">No assets listed.</p>;

    const itemsToShow = isLoggedIn ? assets : assets.slice(0, PUBLIC_ITEM_LIMIT);
    const blurredItemsCount = isLoggedIn ? 0 : Math.min(5, assets.length - PUBLIC_ITEM_LIMIT);


    return (
        <Table>
            <TableHeader>
                <TableRow>
                    <TableHead>Asset</TableHead>
                    <TableHead>Owner</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {itemsToShow.map(asset => (
                    <TableRow key={asset.id}>
                         <TableCell>
                            <Link href={`/asset/${asset.slug}`} className="flex items-center gap-3 group">
                                <Image src={asset.imageUrl} alt={asset.title} width={40} height={40} className="rounded-md" />
                                <div>
                                    <p className="font-bold group-hover:underline">{asset.title}</p>
                                    <p className="text-sm text-muted-foreground">{asset.artist}</p>
                                </div>
                            </Link>
                        </TableCell>
                        <TableCell>
                            <Link href={`/profile/${asset.ownerId}`} className="font-mono text-xs text-muted-foreground hover:underline">
                                {asset.ownerId}
                            </Link>
                        </TableCell>
                    </TableRow>
                ))}
                 {!isLoggedIn && Array.from({ length: blurredItemsCount }).map((_, index) => (
                    <TableRow key={`blur-asset-${index}`} className="blur-sm pointer-events-none">
                        <TableCell>
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-muted rounded-md"></div>
                                <div>
                                    <p className="font-bold">Blurred Asset</p>
                                    <p className="text-sm text-muted-foreground">******</p>
                                </div>
                            </div>
                        </TableCell>
                        <TableCell>
                             <span className="font-mono text-xs text-muted-foreground">******************</span>
                        </TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    )
}

function LoginPrompt() {
    return (
        <div className="absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-card to-transparent pointer-events-none">
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-auto">
                <p className="font-bold text-lg">See the Full Ledger</p>
                <Button asChild>
                    <Link href="/login">
                        <LogIn className="mr-2 h-4 w-4" /> Login to View All
                    </Link>
                </Button>
            </div>
        </div>
    )
}
