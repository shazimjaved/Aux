'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { DollarSign, ToyBrick, Percent, Repeat, GitBranch, ArrowRight, BrainCircuit, ShieldAlert } from "lucide-react";

export default function EconomyPage() {
  // Placeholder data
  const stats = {
    totalVsdSupply: '1,000,000,000',
    vsdLiteCirculation: '25,432,123,456',
    stakingApy: '5.75%',
    conversionRate: '1,000 VSD Lite = 1 VSD',
  };

  return (
    <div>
        <header className="mb-8">
            <h1 className="text-4xl font-bold tracking-tighter">Token Economy Management</h1>
            <p className="text-muted-foreground">Monitor and manage the flow of VSD and VSD Lite tokens across the platform.</p>
        </header>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Total VSD Supply</CardTitle>
                    <DollarSign className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{stats.totalVsdSupply}</div>
                    <p className="text-xs text-muted-foreground">The total supply of the main VSD token.</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">VSD Lite in Circulation</CardTitle>
                    <ToyBrick className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{stats.vsdLiteCirculation}</div>
                    <p className="text-xs text-muted-foreground">Total platform rewards tokens earned by users.</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Staking APY</CardTitle>
                    <Percent className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{stats.stakingApy}</div>
                    <p className="text-xs text-muted-foreground">Current annual yield for staking VSD tokens.</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Conversion Rate</CardTitle>
                    <Repeat className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold font-mono text-base">{stats.conversionRate}</div>
                    <p className="text-xs text-muted-foreground">Fixed rate for VSD Lite to VSD conversion.</p>
                </CardContent>
            </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><GitBranch /> VSD Network Transactions</CardTitle>
                    <CardDescription>Live feed of significant transactions on the VSD main network.</CardDescription>
                </CardHeader>
                <CardContent>
                    <p className="text-center text-muted-foreground py-8">Main network transaction feed will appear here.</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><BrainCircuit /> Administrative Actions</CardTitle>
                    <CardDescription>High-level tools for managing the token economy. Actions are logged.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex items-center justify-between p-4 border rounded-lg">
                        <div>
                            <h4 className="font-semibold">Mint / Burn VSD Tokens</h4>
                            <p className="text-sm text-muted-foreground">Create or destroy main VSD tokens.</p>
                        </div>
                        <Button variant="destructive" disabled><ShieldAlert className="mr-2" /> Access</Button>
                    </div>
                    <div className="flex items-center justify-between p-4 border rounded-lg">
                        <div>
                            <h4 className="font-semibold">Adjust Staking Rules</h4>
                            <p className="text-sm text-muted-foreground">Modify APY or lock-up periods.</p>
                        </div>
                        <Button variant="outline" disabled>Modify</Button>
                    </div>
                     <div className="flex items-center justify-between p-4 border rounded-lg">
                        <div>
                            <h4 className="font-semibold">Manage Ad Reward Payouts</h4>
                            <p className="text-sm text-muted-foreground">Adjust VSD Lite rewards for ad interactions.</p>
                        </div>
                        <Button variant="outline" disabled>Adjust</Button>
                    </div>
                </CardContent>
            </Card>
        </div>
    </div>
  );
}
