
'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Handshake, BookOpen, Repeat, Loader2 } from 'lucide-react';
import { ProposeTradeFormV2 } from '@/components/p2p/propose-trade-form';
import { OpenOrdersTableV2 } from '@/components/p2p/open-orders-table';
import { TransactionLedgerV2 } from '@/components/p2p/transaction-ledger';
import { useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, query, where } from 'firebase/firestore';
import type { AudexAsset, Order, Transaction } from '@/lib/types';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Info } from 'lucide-react';

export default function P2PExchangePage() {
  const firestore = useFirestore();

  const assetsQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return query(collection(firestore, 'audexAssets'));
  }, [firestore]);
  const { data: assets, isLoading: isLoadingAssets } = useCollection<AudexAsset>(assetsQuery);
  
  // This is a simplified query for demonstration. In a real app, you'd likely query a dedicated 'orders' collection group.
  const ordersQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return query(collection(firestore, 'audexAssets/cybernetic-bloom/orders'));
  }, [firestore]);
  const { data: openOrders, isLoading: isLoadingOrders } = useCollection<Order>(ordersQuery);

  const transactionsQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return query(collection(firestore, 'transactions'));
  }, [firestore]);
  const { data: transactions, isLoading: isLoadingTransactions } = useCollection<Transaction>(transactionsQuery);

  return (
    <div className="container mx-auto px-4 py-12">
      <header className="text-center mb-16">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tighter mb-4">
          <span className="animated-gradient-text">P2P Exchange</span>
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-4xl mx-auto">
          This is the heart of decentralized trading on AUDEX. Propose direct trades with other collectors for music assets or VSD Lite tokens. Your terms, your trades, powered by the community.
        </p>
      </header>

       <Alert className="mb-12">
          <Info className="h-4 w-4" />
          <AlertTitle className="font-bold">Welcome to the Exchange</AlertTitle>
          <AlertDescription>
            The Peer-to-Peer (P2P) Exchange is where you can create specific 'buy' or 'sell' orders that are visible to the entire community. Unlike a market order, which executes instantly at the current price, a P2P order allows you to set your desired price and quantity. Your order will remain open until another user accepts your terms, creating a direct trade recorded on the public ledger.
          </AlertDescription>
        </Alert>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Left Column: Propose & Open Orders */}
        <div className="lg:col-span-1 space-y-12">
          <Card className="animated-gradient-border">
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <Handshake className="h-6 w-6 icon-glow" />
                Propose a Trade
              </CardTitle>
              <CardDescription>
                Create a buy or sell order for a music asset. Your proposal will be listed publicly for other users to accept.
              </CardDescription>
            </CardHeader>
            <CardContent>
              {isLoadingAssets ? <div className="flex justify-center"><Loader2 className="mx-auto h-8 w-8 animate-spin" /></div> : <ProposeTradeFormV2 assets={assets || []} />}
            </CardContent>
          </Card>
        </div>
        
        {/* Right Column: Ledger */}
        <div className="lg:col-span-2 space-y-12">
           <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <Repeat className="h-6 w-6 icon-glow" />
                Open Orders
              </CardTitle>
              <CardDescription>
                Live trade proposals from other users. Accept an order to complete the trade. For this demo, only orders for 'Cybernetic Bloom' are shown.
              </CardDescription>
            </CardHeader>
            <CardContent>
               <div className="w-full overflow-x-auto">
                {isLoadingOrders ? <div className="flex justify-center"><Loader2 className="mx-auto h-8 w-8 animate-spin" /></div> : <OpenOrdersTableV2 orders={openOrders || []} />}
               </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <BookOpen className="h-6 w-6 icon-glow" />
                Public Transaction Ledger
              </CardTitle>
              <CardDescription>
                A transparent and immutable record of all completed trades on the AUDEX P2P exchange.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="w-full overflow-x-auto">
               {isLoadingTransactions ? <div className="flex justify-center"><Loader2 className="mx-auto h-8 w-8 animate-spin" /></div> : <TransactionLedgerV2 transactions={transactions || []} />}
               </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
