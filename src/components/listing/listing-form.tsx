"use client";

import { useState, useTransition } from "react";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useToast } from "@/hooks/use-toast";

import { getAlbumArtwork, getSongMetadata } from "@/app/actions";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { UploadCloud, WandSparkles, Loader2, ShieldCheck, CheckCircle, Clock } from "lucide-react";
import { Badge } from "../ui/badge";
import { AdvancedArtworkMakerModal } from "./advanced-artwork-maker-modal";
import { MusoLogo } from "../muso-logo";

const formSchema = z.object({
  title: z.string().min(2, { message: "Title must be at least 2 characters." }),
  artist: z.string().min(2, { message: "Artist name must be at least 2 characters." }),
  genre: z.string().min(2, { message: "Genre must be at least 2 characters." }),
  description: z.string().optional(),
  tags: z.array(z.string()).optional(),
  artwork: z.string().optional(),
  audioFile: z.any().refine(file => file?.length > 0, 'Audio file is required.').optional(),
});

type FormData = z.infer<typeof formSchema>;
type VerificationStatus = 'pending' | 'loading' | 'success' | 'failed';

export function ListingForm() {
  const [isMetadataLoading, startMetadataTransition] = useTransition();
  const [isArtworkLoading, startArtworkTransition] = useTransition();
  const [tags, setTags] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState("");
  const [artworkUrl, setArtworkUrl] = useState<string | null>(null);
  const [isAdvancedMakerOpen, setIsAdvancedMakerOpen] = useState(false);
  const [verificationStatus, setVerificationStatus] = useState<VerificationStatus>('pending');
  const { toast } = useToast();

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: "",
      artist: "",
      genre: "",
      description: "",
      tags: [],
    },
  });

  const handleArtworkFromModal = (newArtworkUrl: string) => {
    setArtworkUrl(newArtworkUrl);
    form.setValue("artwork", newArtworkUrl);
    toast({
        title: "Advanced Artwork Applied!",
        description: "Your custom cover has been added to your listing.",
    });
  };

  const handleVerification = async () => {
    const audioFile = form.getValues("audioFile");
    if (!audioFile || audioFile.length === 0) {
        toast({
            variant: 'destructive',
            title: 'Audio File Required',
            description: 'Please upload your audio file before running verification.'
        });
        return;
    }

    setVerificationStatus('loading');
    toast({
        title: "Verifying Asset...",
        description: "Connecting to Muso.AI to scan your track. This may take a moment."
    });

    try {
        const response = await fetch('/api/muso-verify', {
            method: 'POST',
            // In a real implementation, you'd send the file data here.
            // For now, we send a placeholder.
            body: JSON.stringify({ fileName: audioFile[0].name }) 
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error || 'Verification request failed');
        }

        const result = await response.json();
        
        // This is where you would handle Muso's asynchronous workflow,
        // potentially by polling a status endpoint with the returned track ID.
        // For this demo, we'll simulate a success after a short delay.
        setTimeout(() => {
            if (result.status === 'SUCCESS') {
                setVerificationStatus('success');
                toast({
                    title: "Verification Complete!",
                    description: "Asset certified by Muso.AI. You can now list your asset.",
                });
            } else {
                setVerificationStatus('failed');
                toast({
                    variant: 'destructive',
                    title: "Verification Failed",
                    description: result.message || "The asset could not be verified.",
                });
            }
        }, 2000);

    } catch (error: any) {
        setVerificationStatus('failed');
        toast({
            variant: 'destructive',
            title: "Verification Error",
            description: error.message || "An unexpected error occurred during verification.",
        });
    }
  }

  const handleGenerateMetadata = () => {
    const { title, artist, genre } = form.getValues();
    if (!title || !artist || !genre) {
      toast({
        variant: "destructive",
        title: "Missing Information",
        description: "Please provide a Title, Artist, and Genre to generate metadata.",
      });
      return;
    }
    startMetadataTransition(async () => {
      const result = await getSongMetadata({ title, artist, genre });
      if (result.data) {
        form.setValue("description", result.data.description);
        setTags(result.data.tags);
        form.setValue("tags", result.data.tags);
        toast({
          title: "Metadata Generated",
          description: "Description and tags have been populated by AI.",
        });
      } else {
        toast({
          variant: "destructive",
          title: "Generation Failed",
          description: result.error,
        });
      }
    });
  };
  
  const handleGenerateArtwork = () => {
    const { title, artist, genre } = form.getValues();
    if (!title || !artist || !genre) {
      toast({
        variant: "destructive",
        title: "Missing Information",
        description: "Please provide a Title, Artist, and Genre to generate artwork.",
      });
      return;
    }
    startArtworkTransition(async () => {
      setArtworkUrl(null);
      const result = await getAlbumArtwork({ title, artist, genre });
      if (result.data?.artworkDataUri) {
        setArtworkUrl(result.data.artworkDataUri);
        form.setValue("artwork", result.data.artworkDataUri);
         toast({
          title: "Artwork Generated!",
          description: "Your AI-powered album cover is ready.",
        });
      } else {
         toast({
          variant: "destructive",
          title: "Generation Failed",
          description: result.error,
        });
      }
    });
  };

  const handleTagKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      const newTag = tagInput.trim();
      if (newTag && !tags.includes(newTag)) {
        const newTags = [...tags, newTag];
        setTags(newTags);
        form.setValue("tags", newTags);
      }
      setTagInput("");
    }
  };

  const removeTag = (tagToRemove: string) => {
    const newTags = tags.filter((tag) => tag !== tagToRemove);
    setTags(newTags);
    form.setValue("tags", newTags);
  };

  function onSubmit(values: FormData) {
    if (verificationStatus !== 'success') {
        toast({
            variant: 'destructive',
            title: 'Asset Not Verified',
            description: 'Please complete the Muso.AI verification before listing your asset.'
        });
        return;
    }
    console.log(values);
    toast({ title: "Listing Submitted!", description: "Your asset is being processed and will appear on the marketplace shortly." });
  }

  return (
    <>
    <AdvancedArtworkMakerModal
        isOpen={isAdvancedMakerOpen}
        onOpenChange={setIsAdvancedMakerOpen}
        onArtworkGenerated={handleArtworkFromModal}
        title={form.watch('title')}
        artist={form.watch('artist')}
        genre={form.watch('genre')}
    />
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8 animated-gradient-border p-8 rounded-lg">
        {/* Step 1: Core Information */}
        <Card className="bg-card/70">
            <CardHeader>
                <CardTitle>1. Core Information</CardTitle>
                <CardDescription>Start with the basics. This information is essential for your listing.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <FormField name="title" control={form.control} render={({ field }) => (
                  <FormItem><FormLabel>Song Title</FormLabel><FormControl><Input placeholder="e.g., Quantum Drift" {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                <FormField name="artist" control={form.control} render={({ field }) => (
                  <FormItem><FormLabel>Artist Name</FormLabel><FormControl><Input placeholder="e.g., Cosmic Voyager" {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                <FormField name="genre" control={form.control} render={({ field }) => (
                  <FormItem><FormLabel>Genre</FormLabel><FormControl><Input placeholder="e.g., Ambient, Synthwave, Lofi" {...field} /></FormControl><FormMessage /></FormItem>
                )} />
            </CardContent>
        </Card>

        {/* Step 2: AI Enhancements */}
        <Card className="bg-card/70">
            <CardHeader>
                <CardTitle>2. AI-Powered Enhancements</CardTitle>
                <CardDescription>Let our AI help you craft the perfect listing. Based on your core info, we can generate descriptions, tags, and even your album art.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-8">
                {/* AI Metadata Generation */}
                <div className="space-y-4 p-6 border rounded-lg">
                    <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                        <div>
                            <h4 className="font-semibold">Generate Description & Tags</h4>
                            <p className="text-sm text-muted-foreground">Create a compelling narrative and discoverable tags for your track.</p>
                        </div>
                        <Button type="button" variant="outline" onClick={handleGenerateMetadata} disabled={isMetadataLoading} className="flex-shrink-0">
                            {isMetadataLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <WandSparkles className="mr-2 h-4 w-4" />}
                            Generate with AI
                        </Button>
                    </div>
                    <div className="space-y-4 pt-4 border-t">
                        <FormField name="description" control={form.control} render={({ field }) => (
                            <FormItem><FormLabel>AI-Generated Description</FormLabel><FormControl><Textarea placeholder="A compelling description of the song will appear here..." {...field} rows={4} /></FormControl><FormMessage /></FormItem>
                        )} />
                        <FormItem>
                            <FormLabel>AI-Generated Tags</FormLabel>
                            <FormControl>
                                <div>
                                    <div className="flex flex-wrap gap-2 mb-2 min-h-[2.5rem] p-2 border rounded-md bg-background/50">
                                        {tags.length > 0 ? tags.map((tag) => (
                                            <Badge key={tag} variant="secondary">
                                                {tag}
                                                <button type="button" onClick={() => removeTag(tag)} className="ml-2 rounded-full outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2">&times;</button>
                                            </Badge>
                                        )) : <span className="text-sm text-muted-foreground">Tags will appear here...</span>}
                                    </div>
                                    <Input 
                                        placeholder="Add or modify tags, then press Enter"
                                        value={tagInput}
                                        onChange={(e) => setTagInput(e.target.value)}
                                        onKeyDown={handleTagKeyDown}
                                    />
                                </div>
                            </FormControl>
                            <FormDescription>Press Enter or comma to add a tag. Feel free to edit the AI's suggestions.</FormDescription>
                        </FormItem>
                    </div>
                </div>

                {/* AI Artwork Generation */}
                <div className="space-y-4 p-6 border rounded-lg">
                    <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                        <div>
                            <h4 className="font-semibold">Generate Album Artwork</h4>
                            <p className="text-sm text-muted-foreground">Create a unique, professional cover for your music in seconds.</p>
                        </div>
                        <Button type="button" variant="outline" onClick={handleGenerateArtwork} disabled={isArtworkLoading} className="flex-shrink-0">
                            {isArtworkLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <WandSparkles className="mr-2 h-4 w-4" />}
                            Quick Generate
                        </Button>
                    </div>
                    <div className="aspect-square w-full max-w-md mx-auto border-2 border-dashed rounded-lg flex items-center justify-center bg-card/50 overflow-hidden mt-4">
                        {isArtworkLoading ? <Loader2 className="h-16 w-16 animate-spin text-muted-foreground" /> :
                         artworkUrl ? <Image src={artworkUrl} alt="Generated artwork" width={1024} height={1024} className="w-full h-full object-cover" /> :
                         <div className="text-center text-muted-foreground p-8">
                            <WandSparkles className="mx-auto h-16 w-16" />
                            <p className="mt-4 font-semibold">Ready to visualize your sound?</p>
                            <p className="text-sm">Click generate to create your artwork.</p>
                         </div>
                        }
                    </div>
                     <FormDescription className="text-center">
                        Want more control? <Button variant="link" type="button" onClick={() => setIsAdvancedMakerOpen(true)} className="p-0 h-auto">Use the Advanced Artwork Maker.</Button>
                    </FormDescription>
                </div>
            </CardContent>
        </Card>
        
        {/* Step 3: Audio Upload */}
        <Card className="bg-card/70">
            <CardHeader>
                <CardTitle>3. Upload Audio</CardTitle>
                <CardDescription>Upload your final audio file. This will be scanned for verification.</CardDescription>
            </CardHeader>
            <CardContent>
                <FormField
                    control={form.control}
                    name="audioFile"
                    render={({ field: { onChange, ...props } }) => (
                        <FormItem>
                            <FormControl>
                                <label htmlFor="audio-upload" className="border-2 border-dashed rounded-lg p-12 text-center cursor-pointer hover:border-primary transition-colors bg-card/50 block">
                                    <UploadCloud className="mx-auto h-12 w-12 text-muted-foreground" />
                                    <p className="mt-4 font-semibold text-muted-foreground">Click or drag file to this area to upload</p>
                                    <p className="mt-1 text-xs text-muted-foreground">MP3, WAV, FLAC supported. Max 100MB.</p>
                                    <Input 
                                        id="audio-upload" 
                                        type="file" 
                                        className="sr-only" 
                                        accept="audio/mp3,audio/wav,audio/flac"
                                        onChange={(e) => onChange(e.target.files)}
                                    />
                                </label>
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
            </CardContent>
        </Card>

        {/* Step 4: Verification */}
        <Card className="bg-card/70">
            <CardHeader>
                <CardTitle>4. Verification</CardTitle>
                <CardDescription>To ensure platform integrity, all assets must be verified for originality and copyright through our partner, Muso.AI.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="flex items-center justify-center p-6 border rounded-lg gap-6">
                    <MusoLogo className="h-12 w-auto" />
                    <Button type="button" onClick={handleVerification} disabled={verificationStatus === 'loading' || verificationStatus === 'success'}>
                        {verificationStatus === 'loading' && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                        {verificationStatus === 'pending' && "Run Verification"}
                        {verificationStatus === 'success' && <><CheckCircle className="mr-2 h-4 w-4" /> Verified</>}
                        {verificationStatus === 'failed' && "Retry Verification"}
                    </Button>
                </div>
                 <div className="p-4 bg-muted/50 rounded-lg">
                    <h4 className="font-semibold mb-2">Verification Status:</h4>
                    <div className="space-y-3 text-sm">
                        <div className="flex items-center gap-3">
                            {verificationStatus === 'success' || verificationStatus === 'loading' ? <CheckCircle className="h-5 w-5 text-green-400" /> : <Clock className="h-5 w-5 text-muted-foreground" />}
                            <span>Copyright Scan</span>
                            {verificationStatus === 'loading' && <Loader2 className="h-4 w-4 animate-spin ml-auto" />}
                            {verificationStatus === 'success' && <span className="ml-auto font-bold text-green-400">Passed</span>}
                        </div>
                         <div className="flex items-center gap-3">
                            {verificationStatus === 'success' || verificationStatus === 'loading' ? <CheckCircle className="h-5 w-5 text-green-400" /> : <Clock className="h-5 w-5 text-muted-foreground" />}
                            <span>Sample Identification</span>
                             {verificationStatus === 'loading' && <Loader2 className="h-4 w-4 animate-spin ml-auto" />}
                            {verificationStatus === 'success' && <span className="ml-auto font-bold text-green-400">Passed (No samples found)</span>}
                        </div>
                    </div>
                </div>
            </CardContent>
        </Card>
        
        <div className="flex justify-center pt-8">
            <Button size="lg" type="submit" className="w-full max-w-xs animated-gradient-bg text-primary-foreground text-lg py-6" disabled={verificationStatus !== 'success'}>
                <ShieldCheck className="mr-2" />
                List Certified Asset
            </Button>
        </div>
      </form>
    </Form>
    </>
  );
}
