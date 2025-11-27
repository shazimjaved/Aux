'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { BookOpen, Share2, Loader2 } from 'lucide-react';
import { TransactionLedgerV2 as TransactionLedger } from '@/components/p2p/transaction-ledger';
import { ConnectionStatus } from '@/components/vsd-network/connection-status';
import { useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, query, orderBy, limit } from 'firebase/firestore';

export default function VSDNetworkPage() {
  const firestore = useFirestore();
  const transactionsQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return query(collection(firestore, 'transactions'), orderBy('timestamp', 'desc'), limit(50));
  }, [firestore]);
  const { data: transactions, isLoading, error } = useCollection(transactionsQuery);

  return (
    <div className="container mx-auto px-4 py-12">
      <header className="text-center mb-16">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tighter mb-4">
          <span className="animated-gradient-text">VSD Network Interface</span>
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-4xl mx-auto">
          A dedicated interface for monitoring the real-time transaction flow between the AUDEX marketplace and the VSD Network.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-12">
        <Card className="animated-gradient-border">
            <CardHeader>
                <CardTitle className="flex items-center gap-3">
                    <Share2 className="h-6 w-6 icon-glow" />
                    Network Connection
                </CardTitle>
                <CardDescription>
                    This panel verifies the live data link between AUDEX and the VSD Network, ensuring all VSD Lite requests and transactions are being broadcast and received.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <ConnectionStatus isLoading={isLoading} error={error} lastPacketTimestamp={transactions?.[0]?.timestamp} />
            </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-3">
              <BookOpen className="h-6 w-6 icon-glow" />
              Live Transaction Feed (from AUDEX)
            </CardTitle>
            <CardDescription>
              A real-time ledger of all completed AUDEX trades being processed by the VSD Network. This feed ensures transparency and verifiability of all platform activities.
            </CardDescription>
          </CardHeader>
          <CardContent>
             <div className="w-full overflow-x-auto">
                {isLoading ? <div className="flex justify-center"><Loader2 className="mx-auto h-8 w-8 animate-spin" /></div> : <TransactionLedger transactions={transactions || []} />}
              </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
