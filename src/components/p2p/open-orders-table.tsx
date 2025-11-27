'use client';

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { VSDLogo } from '../vsd-logo';
import { formatDistanceToNow } from 'date-fns';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';
import type { Order } from '@/lib/types';

interface OpenOrdersTableV2Props {
    orders: Order[];
}

export function OpenOrdersTableV2({ orders }: OpenOrdersTableV2Props) {
    const { toast } = useToast();

    const handleAccept = (order: Order) => {
        toast({
            title: "Trade Accepted!",
            description: `You have accepted the ${order.type} order for ${order.quantity} unit(s) of ${order.assetTitle}.`,
        });
        // In a real app, this would trigger the trade execution logic
    }
  
  if (!orders || orders.length === 0) {
    return <p className="text-muted-foreground text-center">There are no open orders for this asset.</p>
  }

  return (
      <Table>
          <TableHeader>
              <TableRow>
              <TableHead>Asset</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Price (VSD)</TableHead>
              <TableHead>Quantity</TableHead>
              <TableHead>User</TableHead>
              <TableHead>Time</TableHead>
              <TableHead className="text-right">Action</TableHead>
              </TableRow>
          </TableHeader>
          <TableBody>
              {orders.map((order) => (
              <TableRow key={order.id}>
                  <TableCell className="font-medium">{order.assetTitle}</TableCell>
                  <TableCell>
                      <Badge variant={order.type === 'buy' ? 'default' : 'destructive'} className={cn(
                          order.type === 'buy' ? 'bg-green-500/20 text-green-300 border-green-500/30' : 'bg-red-500/20 text-red-300 border-red-500/30'
                      )}>{order.type}</Badge>
                  </TableCell>
                  <TableCell className="font-code flex items-center gap-1.5"><VSDLogo className="h-4 w-4" />{order.price.toFixed(2)}</TableCell>
                  <TableCell>{order.quantity}</TableCell>
                  <TableCell className="text-muted-foreground font-mono text-xs">{order.userId.substring(0,8)}...</TableCell>
                  <TableCell className="text-muted-foreground">{formatDistanceToNow(new Date(order.orderDate), { addSuffix: true })}</TableCell>
                  <TableCell className="text-right">
                  <Button variant="outline" size="sm" onClick={() => handleAccept(order)}>Accept</Button>
                  </TableCell>
              </TableRow>
              ))}
          </TableBody>
      </Table>
  );
}
