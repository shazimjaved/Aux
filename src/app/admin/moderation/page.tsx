'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Search, Flag, MessageSquareWarning, History, Check, X, ShieldAlert } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { MoreHorizontal } from "lucide-react"

export default function ModerationPage() {
  // Placeholder data - in a real app, this would come from Firestore
  const flaggedAssets = [
    { id: 'fa-001', title: 'Offensive Track Name', artist: 'User123', reason: 'Hate Speech', date: '2024-10-26', status: 'Pending' },
    { id: 'fa-002', title: 'Copyright Claim on "Future Funk"', artist: 'User456', reason: 'Copyright', date: '2024-10-25', status: 'Pending' },
  ];
  const userReports = [
      { id: 'ur-001', reportedUser: 'SpammerX', reportingUser: 'User789', reason: 'Spamming P2P offers', date: '2024-10-26', status: 'Pending' },
  ]

  return (
    <div>
        <header className="mb-8">
            <h1 className="text-4xl font-bold tracking-tighter">Content Moderation</h1>
            <p className="text-muted-foreground">Review flagged content, manage user reports, and maintain platform integrity.</p>
        </header>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><Flag className="icon-glow" /> Flagged Assets Queue</CardTitle>
                    <CardDescription>
                        Assets automatically or manually flagged for review.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Asset</TableHead>
                                <TableHead>Reason</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {flaggedAssets.map((asset) => (
                                <TableRow key={asset.id}>
                                    <TableCell>
                                        <div className="font-medium">{asset.title}</div>
                                        <div className="text-sm text-muted-foreground">{asset.artist}</div>
                                    </TableCell>
                                    <TableCell>
                                        <Badge variant={asset.reason === 'Copyright' ? 'destructive' : 'secondary'}>{asset.reason}</Badge>
                                    </TableCell>
                                    <TableCell>
                                        <Badge variant="outline">{asset.status}</Badge>
                                    </TableCell>
                                    <TableCell className="text-right">
                                       <ModerationActions />
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>

             <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><MessageSquareWarning className="icon-glow" /> User Reports Queue</CardTitle>
                    <CardDescription>
                        Reports filed by users against other users or content.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                     <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Reported User</TableHead>
                                <TableHead>Reason</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {userReports.map((report) => (
                                <TableRow key={report.id}>
                                    <TableCell>
                                        <div className="font-medium">{report.reportedUser}</div>
                                        <div className="text-sm text-muted-foreground">Reported by: {report.reportingUser}</div>
                                    </TableCell>
                                    <TableCell>
                                        <Badge variant="secondary">{report.reason}</Badge>
                                    </TableCell>
                                     <TableCell>
                                        <Badge variant="outline">{report.status}</Badge>
                                    </TableCell>
                                    <TableCell className="text-right">
                                       <ModerationActions />
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
        
         <div className="mt-8">
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><History /> Moderation Log</CardTitle>
                    <CardDescription>A log of all moderation actions taken by administrators.</CardDescription>
                </CardHeader>
                <CardContent>
                     <p className="text-center text-muted-foreground py-8">Moderation action history will be displayed here.</p>
                </CardContent>
            </Card>
        </div>

    </div>
  );
}

function ModerationActions() {
    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="h-8 w-8 p-0">
                    <span className="sr-only">Open menu</span>
                    <MoreHorizontal className="h-4 w-4" />
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
                <DropdownMenuItem><Check className="mr-2 h-4 w-4" />Approve</DropdownMenuItem>
                <DropdownMenuItem className="text-destructive"><X className="mr-2 h-4 w-4" />Remove Content</DropdownMenuItem>
                <DropdownMenuItem className="text-yellow-500"><ShieldAlert className="mr-2 h-4 w-4" />Warn User</DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    )
}
