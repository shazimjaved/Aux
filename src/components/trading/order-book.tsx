
"use client"

import type { Order } from '@/lib/types';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { cn } from '@/lib/utils';
import { ScrollArea } from '../ui/scroll-area';

interface OrderBookProps {
  buyOrders: Order[];
  sellOrders: Order[];
}

export function OrderBook({ buyOrders, sellOrders }: OrderBookProps) {
  // Sort buy orders descending by price, and sell orders ascending by price
  const sortedBuyOrders = [...buyOrders].sort((a, b) => b.price - a.price);
  const sortedSellOrders = [...sellOrders].sort((a, b) => a.price - b.price);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <OrderTable title="Bids" orders={sortedBuyOrders} type="buy" />
      <OrderTable title="Asks" orders={sortedSellOrders} type="sell" />
    </div>
  );
}

interface OrderTableProps {
  title: string;
  orders: Order[];
  type: 'buy' | 'sell';
}

function OrderTable({ title, orders, type }: OrderTableProps) {
  const isBuy = type === 'buy';

  return (
    <div>
      <h3 className="font-bold text-center mb-2">{title}</h3>
      <ScrollArea className="h-64">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className={cn("font-code", isBuy ? 'text-green-400' : 'text-red-400')}>Price (USD)</TableHead>
              <TableHead className="text-right">Quantity</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {orders.map((order) => (
              <TableRow key={order.id} className="relative font-code">
                <TableCell className={cn(isBuy ? 'text-green-400' : 'text-red-400')}>{order.price.toFixed(2)}</TableCell>
                <TableCell className="text-right">{order.quantity}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </ScrollArea>
    </div>
  );
}
