
'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import type { AudexAsset } from '@/lib/types';
import { VSDLogo } from '../vsd-logo';

const proposeTradeSchema = z.object({
  tradeType: z.enum(['buy', 'sell']),
  assetId: z.string().min(1, 'Please select an asset.'),
  quantity: z.coerce.number().positive('Quantity must be positive.'),
  price: z.coerce.number().positive('Price must be positive.'),
});

type ProposeTradeFormValues = z.infer<typeof proposeTradeSchema>;

interface ProposeTradeFormV2Props {
  assets: AudexAsset[];
}

export function ProposeTradeFormV2({ assets }: ProposeTradeFormV2Props) {
  const { toast } = useToast();

  const form = useForm<ProposeTradeFormValues>({
    resolver: zodResolver(proposeTradeSchema),
    defaultValues: {
      tradeType: 'buy',
      assetId: '',
      quantity: 1,
      price: 0,
    },
  });

  const onSubmit = (data: ProposeTradeFormValues) => {
    // In a real app, this would submit the proposal to Firestore
    console.log('Trade Proposal:', data);
    toast({
      title: 'Trade Proposal Submitted!',
      description: `Your ${data.tradeType} order has been listed on the exchange.`,
    });
    form.reset();
  };

  const selectedAssetId = form.watch('assetId');
  const selectedAsset = assets.find(a => a.id === selectedAssetId);
  const quantity = form.watch('quantity');
  const price = form.watch('price');
  const total = quantity * price;
  const fee = total * 0.07;
  const totalWithFee = total + fee;

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="tradeType"
          render={({ field }) => (
            <FormItem className="space-y-3">
              <FormLabel>You want to...</FormLabel>
              <FormControl>
                <RadioGroup
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                  className="flex space-x-4"
                >
                  <FormItem className="flex items-center space-x-2 space-y-0">
                    <FormControl>
                      <RadioGroupItem value="buy" />
                    </FormControl>
                    <FormLabel className="font-normal">Buy</FormLabel>
                  </FormItem>
                  <FormItem className="flex items-center space-x-2 space-y-0">
                    <FormControl>
                      <RadioGroupItem value="sell" />
                    </FormControl>
                    <FormLabel className="font-normal">Sell</FormLabel>
                  </FormItem>
                </RadioGroup>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="assetId"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Music Asset</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Select an asset to trade" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {assets && assets.filter(a => a.marketData.isRegistered).map(asset => (
                    <SelectItem key={asset.id} value={asset.id}>
                      {asset.title} by {asset.artist}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />
        
        <div className="grid grid-cols-2 gap-4">
            <FormField
            control={form.control}
            name="quantity"
            render={({ field }) => (
                <FormItem>
                <FormLabel>Quantity</FormLabel>
                <FormControl>
                    <Input type="number" placeholder="1" {...field} />
                </FormControl>
                <FormMessage />
                </FormItem>
            )}
            />
            <FormField
            control={form.control}
            name="price"
            render={({ field }) => (
                <FormItem>
                <FormLabel>Price per unit (VSD)</FormLabel>
                <FormControl>
                    <Input type="number" placeholder={selectedAsset ? selectedAsset.marketData.price.toFixed(2) : '0.00'} {...field} />
                </FormControl>
                <FormMessage />
                </FormItem>
            )}
            />
        </div>

        <div className="space-y-4 rounded-lg bg-muted/50 p-4">
            <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Total</span>
                <span className="font-medium flex items-center gap-1.5"><VSDLogo className="h-4 w-4" /> {total.toFixed(2)} VSD</span>
            </div>
             <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Platform Fee (7%)</span>
                <span className="font-medium flex items-center gap-1.5"><VSDLogo className="h-4 w-4" /> {fee.toFixed(2)} VSD</span>
            </div>
             <div className="flex justify-between text-base font-bold border-t border-border pt-3 mt-3">
                <span>You will {form.getValues('tradeType') === 'buy' ? 'Pay' : 'Receive'}</span>
                <span className="flex items-center gap-1.5"><VSDLogo className="h-4 w-4" /> {form.getValues('tradeType') === 'buy' ? totalWithFee.toFixed(2) : total.toFixed(2)} VSD</span>
            </div>
        </div>


        <Button type="submit" className="w-full animated-gradient-bg text-primary-foreground">
          Submit Trade Proposal
        </Button>
      </form>
    </Form>
  );
}
