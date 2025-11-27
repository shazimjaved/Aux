'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ShieldCheck, Search, FileText } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";

export default function MusoActivityPage() {
  // Placeholder data
  const activities = [
    { id: 'muso-001', assetTitle: 'Cybernetic Bloom', assetId: 'cybernetic-bloom', type: 'Copyright Scan', status: 'Success', timestamp: '2024-10-26T10:00:00Z' },
    { id: 'muso-002', assetTitle: 'Echoes of Tomorrow', assetId: 'echoes-of-tomorrow', type: 'Copyright Scan', status: 'Success', timestamp: '2024-10-26T10:05:00Z' },
    { id: 'muso-003', assetTitle: 'Rebel Yell (Cover)', assetId: 'rebel-yell-cover', type: 'Copyright Scan', status: 'Failed: Match Found', timestamp: '2024-10-26T10:10:00Z' },
    { id: 'muso-004', assetTitle: 'Velvet Static', assetId: 'velvet-static', type: 'Sample Identification', status: 'Success: 2 Samples Found', timestamp: '2024-10-26T10:15:00Z' },
  ];

  return (
    <div>
        <header className="mb-8 flex items-center justify-between">
            <div>
                <h1 className="text-4xl font-bold tracking-tighter">Muso.AI Activity Log</h1>
                <p className="text-muted-foreground">A complete audit trail of all copyright and sample verification API calls.</p>
            </div>
        </header>

        <Card>
            <CardHeader>
                <CardTitle>Verification History</CardTitle>
                 <div className="flex items-center justify-between">
                    <CardDescription>Search and filter all verification events.</CardDescription>
                    <div className="relative w-full max-w-sm">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input 
                            placeholder="Search by asset title or ID..." 
                            className="pl-9"
                        />
                    </div>
                </div>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Asset</TableHead>
                            <TableHead>Verification Type</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead>Timestamp</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {activities.map((activity) => (
                            <TableRow key={activity.id}>
                                <TableCell className="font-medium">
                                    <div className="font-bold">{activity.assetTitle}</div>
                                    <div className="text-xs text-muted-foreground font-mono">{activity.assetId}</div>
                                </TableCell>
                                <TableCell>
                                    <Badge variant="outline">{activity.type}</Badge>
                                </TableCell>
                                <TableCell>
                                    <Badge variant={activity.status.startsWith('Success') ? 'secondary' : 'destructive'} className={activity.status.startsWith('Success') ? 'bg-green-500/20 text-green-300 border-green-500/30' : ''}>
                                        {activity.status}
                                    </Badge>
                                </TableCell>
                                <TableCell>{new Date(activity.timestamp).toLocaleString()}</TableCell>
                                <TableCell className="text-right">
                                    <Button variant="ghost" size="sm">
                                        <FileText className="mr-2 h-4 w-4" />
                                        View Log
                                    </Button>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    </div>
  );
}
