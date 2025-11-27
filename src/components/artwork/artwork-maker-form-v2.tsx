"use client";

import { useState, useTransition, useEffect } from "react";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useToast } from "@/hooks/use-toast";
import { getAlbumArtwork } from "@/app/actions";
import { GenerateAlbumArtworkInput, GenerateAlbumArtworkInputSchema } from "@/ai/schemas/artwork";
import { motion, AnimatePresence } from "framer-motion";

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
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { WandSparkles, Loader2, Download, Gem, ArrowLeft, ArrowRight } from "lucide-react";

type FormData = GenerateAlbumArtworkInput;
type Step = "vision" | "inspiration" | "style" | "generate";

const steps: { id: Step; title: string; fields?: (keyof FormData)[], progress: number }[] = [
  { id: "vision", title: "Core Vision", fields: ["title", "artist", "genre"], progress: 25 },
  { id: "inspiration", title: "Inspiration", progress: 50 },
  { id: "style", title: "Artistic Style", progress: 75 },
  { id: "generate", title: "Generate", progress: 100 },
];

interface ArtworkMakerFormV2Props {
    onArtworkGenerated?: (artworkDataUri: string) => void;
    initialData?: Partial<FormData>;
}

export function ArtworkMakerFormV2({ onArtworkGenerated, initialData }: ArtworkMakerFormV2Props) {
  const [isArtworkLoading, startArtworkTransition] = useTransition();
  const [artworkUrl, setArtworkUrl] = useState<string | null>(null);
  const [currentStep, setCurrentStep] = useState<Step>("vision");
  const { toast } = useToast();

  const form = useForm<FormData>({
    resolver: zodResolver(GenerateAlbumArtworkInputSchema),
    mode: "onChange",
    defaultValues: {
      title: "",
      artist: "",
      genre: "",
      lyrics: "",
      style: "",
      mood: "",
      colorPalette: "",
      negativePrompt: "",
      ...initialData,
    },
  });

  useEffect(() => {
    if (initialData) {
      form.reset({
        ...form.getValues(),
        ...initialData,
      });
    }
  }, [initialData, form]);

  const handleGenerateArtwork = (values: FormData) => {
    startArtworkTransition(async () => {
      setArtworkUrl(null);
      toast({
        title: "🎨 Generating Artwork...",
        description: "The AI is crafting your vision. This may take a moment.",
      });
      const result = await getAlbumArtwork(values);
      if (result.data?.artworkDataUri) {
        if (onArtworkGenerated) {
          onArtworkGenerated(result.data.artworkDataUri);
        } else {
          setArtworkUrl(result.data.artworkDataUri);
        }
        toast({
            title: "Artwork Generated!",
            description: "Your unique album cover is ready.",
        })
      } else {
         toast({
          variant: "destructive",
          title: "Generation Failed",
          description: result.error || "Could not generate artwork. Please try again.",
        });
      }
    });
  };

  const downloadImage = () => {
    if(artworkUrl) {
        const link = document.createElement('a');
        link.href = artworkUrl;
        link.download = `${form.getValues('title').replace(/ /g, '_')}_artwork.png`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }
  }

  const stepIndex = steps.findIndex(s => s.id === currentStep);
  const stepDetails = steps[stepIndex];

  const nextStep = async () => {
    const isStepValid = await form.trigger(stepDetails.fields);
    if (!isStepValid) return;
    
    if (stepIndex < steps.length - 1) {
      setCurrentStep(steps[stepIndex + 1].id);
    }
  };

  const prevStep = () => {
    if (stepIndex > 0) {
      setCurrentStep(steps[stepIndex - 1].id);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
      {/* Left Column - Image Preview */}
      <Card className="sticky top-24 animated-gradient-border">
          <CardHeader>
              <CardTitle>Artwork Preview</CardTitle>
              <CardDescription>Your generated album cover will appear here.</CardDescription>
          </CardHeader>
          <CardContent>
              <div className="aspect-square w-full rounded-lg flex items-center justify-center bg-card/50 overflow-hidden border-2 border-dashed">
                  {isArtworkLoading ? <Loader2 className="h-16 w-16 animate-spin text-muted-foreground" /> :
                   artworkUrl ? <Image src={artworkUrl} alt="Generated artwork" width={1024} height={1024} className="w-full h-full object-cover" /> :
                   <div className="text-center text-muted-foreground p-8">
                      <WandSparkles className="mx-auto h-16 w-16" />
                      <p className="mt-4 font-semibold">Your vision awaits</p>
                      <p className="text-sm">Complete the steps to generate your artwork.</p>
                   </div>
                  }
              </div>
          </CardContent>
          {artworkUrl && !isArtworkLoading && (
              <CardFooter className="flex-col gap-4 items-stretch">
                   <Button size="lg" onClick={downloadImage} className="animated-gradient-bg text-primary-foreground">
                      <Download className="mr-2 h-4 w-4" /> Download
                  </Button>
                   <Button size="lg" variant="outline" disabled>
                      <Gem className="mr-2 h-4 w-4" /> Mint as NFT (coming soon)
                  </Button>
              </CardFooter>
          )}
      </Card>


      {/* Right Column - Form */}
      <div className="lg:col-span-1">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleGenerateArtwork)} className="space-y-6">
            <div className="mb-6">
                <Progress value={stepDetails.progress} className="w-full" />
                <p className="text-sm text-muted-foreground mt-2 text-center">Step {stepIndex + 1} of {steps.length}: {stepDetails.title}</p>
            </div>
            
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStep}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.3 }}
              >
                {currentStep === "vision" && (
                  <Card>
                    <CardHeader><CardTitle>1. Core Vision</CardTitle><CardDescription>Start with the basics.</CardDescription></CardHeader>
                    <CardContent className="space-y-4">
                      <FormField name="title" control={form.control} render={({ field }) => (<FormItem><FormLabel>Album Title *</FormLabel><FormControl><Input placeholder="e.g., Neon Dreams" {...field} /></FormControl><FormMessage /></FormItem>)} />
                      <FormField name="artist" control={form.control} render={({ field }) => (<FormItem><FormLabel>Artist Name *</FormLabel><FormControl><Input placeholder="e.g., Synthwave Rider" {...field} /></FormControl><FormMessage /></FormItem>)} />
                      <FormField control={form.control} name="genre" render={({ field }) => (<FormItem><FormLabel>Genre *</FormLabel><Select onValueChange={field.onChange} defaultValue={field.value}><FormControl><SelectTrigger><SelectValue placeholder="Select a genre" /></SelectTrigger></FormControl><SelectContent><SelectItem value="synthwave">Synthwave</SelectItem><SelectItem value="cyberpunk">Cyberpunk</SelectItem><SelectItem value="lofi-hip-hop">Lofi Hip-Hop</SelectItem><SelectItem value="ambient">Ambient</SelectItem><SelectItem value="outrun">Outrun</SelectItem><SelectItem value="idm">IDM</SelectItem></SelectContent></Select><FormMessage /></FormItem>)} />
                    </CardContent>
                  </Card>
                )}

                {currentStep === "inspiration" && (
                  <Card>
                    <CardHeader><CardTitle>2. Lyrical Inspiration</CardTitle><CardDescription>What is the story behind your music? (Optional)</CardDescription></CardHeader>
                    <CardContent>
                      <FormField name="lyrics" control={form.control} render={({ field }) => (<FormItem><FormLabel>Lyrics</FormLabel><FormControl><Textarea placeholder="Paste your song lyrics here to inspire the AI..." {...field} rows={10} /></FormControl><FormDescription>The AI will use the lyrical themes to create a more meaningful cover.</FormDescription><FormMessage /></FormItem>)} />
                    </CardContent>
                  </Card>
                )}

                {currentStep === "style" && (
                  <Card>
                    <CardHeader><CardTitle>3. Artistic Style</CardTitle><CardDescription>Fine-tune the AI's creative direction. (Optional)</CardDescription></CardHeader>
                    <CardContent className="space-y-4">
                      <FormField control={form.control} name="style" render={({ field }) => (<FormItem><FormLabel>Artistic Style</FormLabel><Select onValueChange={field.onChange} defaultValue={field.value}><FormControl><SelectTrigger><SelectValue placeholder="Default" /></SelectTrigger></FormControl><SelectContent><SelectItem value="photographic">Photographic</SelectItem><SelectItem value="illustration">Illustration</SelectItem><SelectItem value="3d-render">3D Render</SelectItem><SelectItem value="abstract">Abstract</SelectItem><SelectItem value="pixel-art">Pixel Art</SelectItem><SelectItem value="minimalist">Minimalist</SelectItem></SelectContent></Select></FormItem>)} />
                      <FormField control={form.control} name="mood" render={({ field }) => (<FormItem><FormLabel>Mood</FormLabel><Select onValueChange={field.onChange} defaultValue={field.value}><FormControl><SelectTrigger><SelectValue placeholder="Default" /></SelectTrigger></FormControl><SelectContent><SelectItem value="dark-and-brooding">Dark & Brooding</SelectItem><SelectItem value="bright-and-cheerful">Bright & Cheerful</SelectItem><SelectItem value="epic-and-cinematic">Epic & Cinematic</SelectItem><SelectItem value="calm-and-serene">Calm & Serene</SelectItem><SelectItem value="energetic-and-vibrant">Energetic & Vibrant</SelectItem></SelectContent></Select></FormItem>)} />
                      <FormField control={form.control} name="colorPalette" render={({ field }) => (<FormItem><FormLabel>Color Palette</FormLabel><Select onValueChange={field.onChange} defaultValue={field.value}><FormControl><SelectTrigger><SelectValue placeholder="Default" /></SelectTrigger></FormControl><SelectContent><SelectItem value="warm-colors (reds, oranges, yellows)">Warm Colors</SelectItem><SelectItem value="cool-colors (blues, greens, purples)">Cool Colors</SelectItem><SelectItem value="monochrome (black and white)">Monochrome</SelectItem><SelectItem value="pastel-colors">Pastel</SelectItem><SelectItem value="neon-and-fluorescent">Neon / Fluorescent</SelectItem></SelectContent></Select></FormItem>)} />
                      <FormField name="negativePrompt" control={form.control} render={({ field }) => (<FormItem><FormLabel>Exclude Elements</FormLabel><FormControl><Textarea placeholder="e.g., text, people, blurry" {...field} /></FormControl><FormDescription>Tell the AI what you don't want to see.</FormDescription></FormItem>)} />
                    </CardContent>
                  </Card>
                )}

                {currentStep === "generate" && (
                   <Card>
                    <CardHeader><CardTitle>4. Ready to Generate?</CardTitle><CardDescription>You've provided the vision. Let the AI do its work.</CardDescription></CardHeader>
                    <CardContent className="text-center p-8">
                       <WandSparkles className="h-16 w-16 text-primary icon-glow mx-auto mb-4" />
                        <p className="text-muted-foreground">Click the button below to generate your unique album artwork.</p>
                    </CardContent>
                    <CardFooter>
                       <Button size="lg" type="submit" disabled={isArtworkLoading} className="w-full animated-gradient-bg text-primary-foreground text-lg py-6">
                          {isArtworkLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <WandSparkles className="mr-2 h-4 w-4" />}
                          Generate Artwork
                      </Button>
                    </CardFooter>
                  </Card>
                )}
              </motion.div>
            </AnimatePresence>

            <div className="flex gap-4 justify-between mt-8">
              <Button type="button" variant="outline" onClick={prevStep} disabled={stepIndex === 0}>
                <ArrowLeft className="mr-2" /> Previous
              </Button>
              <Button type="button" onClick={nextStep} disabled={stepIndex === steps.length - 1} className="animated-gradient-bg text-primary-foreground">
                Next <ArrowRight className="ml-2" />
              </Button>
            </div>
          </form>
        </Form>
      </div>
    </div>
  );
}
