'use client';

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { VSDLogo } from '../vsd-logo';
import { format } from 'date-fns';
import type { Transaction } from '@/lib/types';


interface TransactionLedgerV2Props {
    transactions: Transaction[];
}

export function TransactionLedgerV2({ transactions }: TransactionLedgerV2Props) {
  if (!transactions || transactions.length === 0) {
    return <p className="text-muted-foreground text-center">No transactions on the ledger yet.</p>
  }
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Item</TableHead>
          <TableHead>From</TableHead>
          <TableHead>To</TableHead>
          <TableHead>Total Amount</TableHead>
          <TableHead>Fee (7%)</TableHead>
          <TableHead className="text-right">Timestamp</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {transactions.map((tx) => (
          <TableRow key={tx.id}>
            <TableCell className="font-medium">{tx.assetTitle}</TableCell>
            <TableCell className="text-muted-foreground font-mono text-xs">{tx.sellerId.substring(0,8)}...</TableCell>
            <TableCell className="text-muted-foreground font-mono text-xs">{tx.buyerId.substring(0,8)}...</TableCell>
            <TableCell className="font-code flex items-center gap-1.5"><VSDLogo className="h-4 w-4"/> {tx.totalAmount.toFixed(2)}</TableCell>
            <TableCell className="font-code text-yellow-400 flex items-center gap-1.5"><VSDLogo className="h-4 w-4"/> {tx.fee.toFixed(2)}</TableCell>
            <TableCell className="text-right text-muted-foreground">{format(new Date(tx.timestamp), 'PPpp')}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
