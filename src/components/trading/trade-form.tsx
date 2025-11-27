"use client"

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Handshake, AlertTriangle } from "lucide-react";
import { cn } from "@/lib/utils";
import { VSDLogo } from "../vsd-logo";

export function TradeForm() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Trade</CardTitle>
                <CardDescription>Select buy or sell and choose an order type.</CardDescription>
            </CardHeader>
            <CardContent>
                <Tabs defaultValue="buy" className="w-full">
                    <TabsList className="grid w-full grid-cols-2">
                        <TabsTrigger value="buy" className="data-[state=active]:bg-green-500/80 data-[state=active]:text-white">Buy</TabsTrigger>
                        <TabsTrigger value="sell" className="data-[state=active]:bg-red-500/80 data-[state=active]:text-white">Sell</TabsTrigger>
                    </TabsList>
                    <TabsContent value="buy">
                        <OrderForm type="buy" />
                    </TabsContent>
                    <TabsContent value="sell">
                        <OrderForm type="sell" />
                    </TabsContent>
                </Tabs>
                <div className="mt-6 p-4 bg-yellow-900/20 border border-yellow-700/50 rounded-lg text-yellow-300/80 text-xs">
                   <div className="flex items-start gap-3">
                     <AlertTriangle className="h-5 w-5 flex-shrink-0 mt-0.5" />
                     <div>
                        <p className="font-bold mb-1">Risk Warning</p>
                        <p>Trading digital assets involves significant risk and can result in the loss of your invested capital. You should not invest more than you can afford to lose. These are speculative instruments and are not suitable for all investors. Ensure you fully understand the risks involved and seek independent financial advice if necessary.</p>
                     </div>
                   </div>
                </div>
            </CardContent>
        </Card>
    );
}

function OrderForm({ type }: { type: 'buy' | 'sell' }) {
    const isBuy = type === 'buy';

    return (
        <Tabs defaultValue="market" className="w-full mt-4">
            <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="market">Market</TabsTrigger>
                <TabsTrigger value="limit">Limit</TabsTrigger>
            </TabsList>
            <TabsContent value="market" className="space-y-4 pt-4">
                <div className="space-y-2">
                    <Label htmlFor="market-amount">Amount</Label>
                    <Input id="market-amount" placeholder="0.0000" type="number" />
                </div>
                <Button className={cn("w-full", isBuy ? 'bg-green-500 hover:bg-green-500/90 text-white' : 'bg-red-500 hover:bg-red-500/90 text-white')}>
                    {isBuy ? 'Buy' : 'Sell'} Asset
                </Button>
            </TabsContent>
            <TabsContent value="limit" className="space-y-4 pt-4">
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label htmlFor="limit-price">Limit Price</Label>
                        <Input id="limit-price" placeholder="152.45" type="number" />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="limit-amount">Amount</Label>
                        <Input id="limit-amount" placeholder="0.0000" type="number" />
                    </div>
                </div>
                 <div className="space-y-2">
                    <Label>Total</Label>
                    <Input readOnly value="$0.00" />
                </div>
                <Button className={cn("w-full", isBuy ? 'bg-green-500 hover:bg-green-500/90 text-white' : 'bg-red-500 hover:bg-red-500/90 text-white')}>
                    {isBuy ? 'Place Buy Order' : 'Place Sell Order'}
                </Button>
            </TabsContent>
            <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-4 text-sm">
               <Button variant="outline" className="w-full" asChild>
                   <Link href="/exchange">
                        <Handshake className="mr-2 h-4 w-4" /> Propose P2P Exchange (Asset)
                   </Link>
               </Button>
               <Button variant="outline" asChild className="w-full">
                   <Link href="/vsd-network">
                       <VSDLogo className="mr-2 h-5 w-5" /> Monitor VSD Network
                   </Link>
               </Button>
           </div>
        </Tabs>
    );
}
