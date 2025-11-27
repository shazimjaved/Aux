'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { PlusCircle, DollarSign, Eye, Users } from "lucide-react";

export default function AdvertisingPage() {
  // Placeholder data
  const campaigns = [
    { id: 'camp-001', name: 'Synthwave Sounds Vol. 3', advertiser: 'Futurewave Records', status: 'Active', budget: 5000, spent: 1250 },
    { id: 'camp-002', name: 'New Lofi Beats Drop', advertiser: 'Chillhop Cafe', status: 'Paused', budget: 2000, spent: 1800 },
  ];

  return (
    <div>
        <header className="mb-8 flex items-center justify-between">
            <div>
                <h1 className="text-4xl font-bold tracking-tighter">Advertising &amp; Rewards</h1>
                <p className="text-muted-foreground">Manage ad campaigns and the VSD Lite rewards system.</p>
            </div>
            <Button>
                <PlusCircle className="mr-2 h-4 w-4" />
                New Campaign
            </Button>
        </header>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Total Ad Revenue</CardTitle>
                    <DollarSign className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">$12,874.00</div>
                    <p className="text-xs text-muted-foreground">+15.3% from last month</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Total Ad Views</CardTitle>
                    <Eye className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">1,250,890</div>
                    <p className="text-xs text-muted-foreground">Total impressions this month</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Active Advertisers</CardTitle>
                    <Users className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">42</div>
                    <p className="text-xs text-muted-foreground">+5 since last week</p>
                </CardContent>
            </Card>
             <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">VSD Lite Rewards/View</CardTitle>
                    <DollarSign className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">0.25 VSD Lite</div>
                    <p className="text-xs text-muted-foreground">Current payout rate</p>
                </CardContent>
            </Card>
        </div>
        
        <div className="mt-8">
            <Card>
                <CardHeader>
                    <CardTitle>Active Ad Campaigns</CardTitle>
                    <CardDescription>A list of all current and past advertising campaigns on the platform.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Campaign</TableHead>
                                <TableHead>Advertiser</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead>Budget</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {campaigns.map((campaign) => (
                                <TableRow key={campaign.id}>
                                    <TableCell className="font-medium">{campaign.name}</TableCell>
                                    <TableCell>{campaign.advertiser}</TableCell>
                                    <TableCell>{campaign.status}</TableCell>
                                    <TableCell>${campaign.budget.toLocaleString()}</TableCell>
                                    <TableCell className="text-right">
                                        <Button variant="outline" size="sm">Manage</Button>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    </div>
  );
}
