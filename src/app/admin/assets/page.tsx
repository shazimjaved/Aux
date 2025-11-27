'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Search, MoreHorizontal, Loader2 } from "lucide-react";
import { useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, query } from 'firebase/firestore';
import type { AudexAsset } from '@/lib/types';
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import Image from "next/image";
import { useState } from "react";

export default function AssetsPage() {
  const firestore = useFirestore();
  const [searchTerm, setSearchTerm] = useState('');

  const assetsQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return query(collection(firestore, 'audexAssets'));
  }, [firestore]);

  const { data: assets, isLoading } = useCollection<AudexAsset>(assetsQuery);

  const filteredAssets = assets?.filter(asset =>
    asset.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    asset.artist.toLowerCase().includes(searchTerm.toLowerCase()) ||
    asset.genre.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
        <header className="mb-8">
            <h1 className="text-4xl font-bold tracking-tighter">Asset Management</h1>
            <p className="text-muted-foreground">Manage all music assets listed on the AUDEX platform.</p>
        </header>

        <Card>
            <CardHeader>
                <CardTitle>All Music Assets</CardTitle>
                <CardDescription>
                    <div className="flex items-center justify-between">
                        <span>A list of all assets on the marketplace.</span>
                        <div className="relative w-full max-w-sm">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                            <Input 
                              placeholder="Search by title, artist, or genre..." 
                              className="pl-9"
                              value={searchTerm}
                              onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                    </div>
                </CardDescription>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Asset</TableHead>
                            <TableHead>Genre</TableHead>
                            <TableHead>AUX Score</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                       {isLoading ? (
                            <TableRow>
                                <TableCell colSpan={5} className="text-center">
                                    <Loader2 className="mx-auto h-8 w-8 animate-spin" />
                                </TableCell>
                            </TableRow>
                        ) : filteredAssets && filteredAssets.length > 0 ? (
                            filteredAssets.map((asset) => (
                                <TableRow key={asset.id}>
                                    <TableCell className="font-medium">
                                      <div className="flex items-center gap-3">
                                        <Image src={asset.imageUrl} alt={asset.title} width={40} height={40} className="rounded-md" data-ai-hint={asset.imageHint} />
                                        <div>
                                          <p className="font-bold">{asset.title}</p>
                                          <p className="text-sm text-muted-foreground">{asset.artist}</p>
                                        </div>
                                      </div>
                                    </TableCell>
                                    <TableCell>
                                      <Badge variant="outline">{asset.genre}</Badge>
                                    </TableCell>
                                    <TableCell className="font-mono">{asset.marketData.auxScore || 'N/A'}</TableCell>
                                    <TableCell>
                                        <Badge variant="secondary">Listed</Badge>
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
                                                <DropdownMenuItem>View Details</DropdownMenuItem>
                                                <DropdownMenuItem>Feature on Homepage</DropdownMenuItem>
                                                <DropdownMenuItem className="text-destructive">Unlist Asset</DropdownMenuItem>
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                    </TableCell>
                                </TableRow>
                            ))
                        ) : (
                            <TableRow>
                                <TableCell colSpan={5} className="text-center text-muted-foreground">
                                    No assets found.
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    </div>
  );
}
