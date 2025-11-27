'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { PlusCircle, CheckSquare, Vote, Archive, MoreHorizontal, Check, X, CircleSlash } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export default function GovernancePage() {
  // Placeholder data
  const proposals = [
    { id: 'prop-001', title: 'Increase artist royalty share to 8%', proposer: '0x...a4b2', status: 'Active', votesFor: 1250, votesAgainst: 300, endDate: '2024-11-15' },
    { id: 'prop-002', title: 'Integrate new genre: Hyperpop', proposer: '0x...c8d1', status: 'Passed', votesFor: 2500, votesAgainst: 150, endDate: '2024-10-20' },
     { id: 'prop-003', title: 'Double the VSD Lite reward for ad views', proposer: '0x...e9f3', status: 'Failed', votesFor: 800, votesAgainst: 1800, endDate: '2024-10-10' },
  ];
  
  const stats = {
      activeProposals: proposals.filter(p => p.status === 'Active').length,
      passedProposals: proposals.filter(p => p.status === 'Passed').length,
      failedProposals: proposals.filter(p => p.status === 'Failed').length,
  }

  return (
    <div>
        <header className="mb-8 flex items-center justify-between">
            <div>
                <h1 className="text-4xl font-bold tracking-tighter">Governance</h1>
                <p className="text-muted-foreground">Manage community proposals and platform-wide voting.</p>
            </div>
            <Button>
                <PlusCircle className="mr-2 h-4 w-4" />
                New Proposal
            </Button>
        </header>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Active Proposals</CardTitle>
                    <Vote className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{stats.activeProposals}</div>
                    <p className="text-xs text-muted-foreground">Currently open for voting.</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Passed Proposals</CardTitle>
                    <CheckSquare className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{stats.passedProposals}</div>
                    <p className="text-xs text-muted-foreground">Successfully voted on and implemented.</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Failed/Archived</CardTitle>
                    <Archive className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{stats.failedProposals}</div>
                    <p className="text-xs text-muted-foreground">Proposals that did not pass or were archived.</p>
                </CardContent>
            </Card>
        </div>

        <div className="mt-8">
            <Card>
                <CardHeader>
                    <CardTitle>Community Proposals</CardTitle>
                    <CardDescription>A list of all proposals submitted by the community for platform governance.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Proposal</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead>Vote Ratio (For/Against)</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {proposals.map((prop) => (
                                <TableRow key={prop.id}>
                                    <TableCell>
                                        <div className="font-medium">{prop.title}</div>
                                        <div className="text-sm text-muted-foreground font-mono">by {prop.proposer}</div>
                                    </TableCell>
                                    <TableCell>
                                        <Badge variant={prop.status === 'Active' ? 'default' : prop.status === 'Passed' ? 'secondary' : 'destructive'}>{prop.status}</Badge>
                                    </TableCell>
                                    <TableCell>
                                        <span className="text-green-400">{prop.votesFor.toLocaleString()}</span> / <span className="text-red-400">{prop.votesAgainst.toLocaleString()}</span>
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <DropdownMenu>
                                            <DropdownMenuTrigger asChild>
                                                <Button variant="ghost" className="h-8 w-8 p-0">
                                                    <span className="sr-only">Open menu</span>
                                                    <MoreHorizontal className="h-4 w-4" />
                                                </Button>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent align="end">
                                                <DropdownMenuItem><Check className="mr-2 h-4 w-4" />Execute Proposal</DropdownMenuItem>
                                                <DropdownMenuItem className="text-destructive"><X className="mr-2 h-4 w-4" />Veto Proposal</DropdownMenuItem>
                                                <DropdownMenuItem><Archive className="mr-2 h-4 w-4" />Archive</DropdownMenuItem>
                                            </DropdownMenuContent>
                                        </DropdownMenu>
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