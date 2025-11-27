
'use client';

import { useState } from 'react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Search, BookOpen, Mic, Disc, Bot, Database, Milestone, Users, FileText, HelpCircle, Code, Link as LinkIcon, Scale, Sparkles, GraduationCap, ChevronRight, Send, LifeBuoy } from 'lucide-react';
import Image from 'next/image';
import { Button } from '../ui/button';
import Link from 'next/link';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '../ui/form';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useToast } from '@/hooks/use-toast';
import { Separator } from '@/components/ui/separator';

const ticketSchema = z.object({
  name: z.string().min(2, "Name is too short."),
  email: z.string().email("Please enter a valid email."),
  subject: z.string().min(5, "Subject is too short."),
  description: z.string().min(20, "Please provide more detail."),
});

type TicketFormValues = z.infer<typeof ticketSchema>;

const categories = [
    { id: 'getting-started', title: 'Getting Started', icon: Milestone, description: "Learn the basics of AUDEX." },
    { id: 'for-collectors', title: 'For Collectors', icon: Disc, description: "Master the art of collecting." },
    { id: 'for-artists', title: 'For Artists', icon: Mic, description: "Monetize your music." },
    { id: 'miu', title: 'Music Industry University', icon: GraduationCap, description: "Free education for artists." },
    { id: 'tech-explained', title: 'Technology', icon: Bot, description: "Understand the tech." },
    { id: 'faq', title: 'FAQ', icon: HelpCircle, description: "Quick answers." },
];

const bannerItems = [
    { title: "What is an NFT?", description: "Learn about the digital certificates of ownership that power AUDEX assets.", link: "#tech-explained", image: "https://picsum.photos/seed/nft-banner/800/400", imageHint: "abstract crystal" },
    { title: "The AUX Score", description: "Discover how our AI algorithm provides objective, data-driven valuations for every track.", link: "#aux-score-deep-dive", image: "https://picsum.photos/seed/aux-banner/800/400", imageHint: "data visualization" },
    { title: "How to Trade", description: "A step-by-step guide to buying and selling your first music asset on the marketplace.", link: "#for-collectors", image: "https://picsum.photos/seed/trade-banner/800/400", imageHint: "stock chart" },
]

export function LearningCenter() {
  const [searchTerm, setSearchTerm] = useState('');
  const { toast } = useToast();

  const form = useForm<TicketFormValues>({
    resolver: zodResolver(ticketSchema),
    defaultValues: { name: "", email: "", subject: "", description: "" },
  });

  const onTicketSubmit = (values: TicketFormValues) => {
    console.log("Support Ticket Submitted:", values);
    toast({
        title: "Ticket Submitted!",
        description: "Our support team will get back to you shortly.",
    });
    form.reset();
  }

  return (
    <div className="container mx-auto max-w-7xl px-4 py-12">
        <header className="text-center mb-16">
            <h1 className="text-4xl md:text-6xl font-bold tracking-tighter mb-4 animated-gradient-text">
            Learning Center
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            Your comprehensive guide to the AUDEX platform, the new music economy, and the technology that powers it.
            </p>
        </header>

         <Carousel className="w-full mb-16" opts={{ loop: true }}>
            <CarouselContent>
                {bannerItems.map((item, index) => (
                    <CarouselItem key={index}>
                        <Link href={item.link}>
                            <Card className="overflow-hidden group">
                                <div className="aspect-video md:aspect-[2.5/1] relative">
                                    <Image src={item.image} alt={item.title} layout="fill" objectFit="cover" className="group-hover:scale-105 transition-transform duration-500" data-ai-hint={item.imageHint}/>
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent flex flex-col justify-end p-8">
                                        <h2 className="text-3xl font-bold text-white tracking-tighter">{item.title}</h2>
                                        <p className="text-lg text-white/80 max-w-2xl">{item.description}</p>
                                    </div>
                                </div>
                            </Card>
                        </Link>
                    </CarouselItem>
                ))}
            </CarouselContent>
            <CarouselPrevious className="left-4" />
            <CarouselNext className="right-4" />
        </Carousel>


        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {categories.map(category => (
                 <a href={`#${category.id}`} key={category.id}>
                    <Card className="h-full bg-card/50 hover:border-primary/50 transition-all hover:-translate-y-1 hover:shadow-lg animated-gradient-border">
                        <CardHeader className="flex flex-row items-center gap-4">
                            <div className="p-3 bg-primary/10 rounded-lg">
                                <category.icon className="h-6 w-6 text-primary icon-glow" />
                            </div>
                            <div>
                                <CardTitle>{category.title}</CardTitle>
                                <CardDescription>{category.description}</CardDescription>
                            </div>
                        </CardHeader>
                    </Card>
                </a>
            ))}
        </div>

        <div className="space-y-12">
            <Accordion type="single" collapsible defaultValue="getting-started-item" className="w-full space-y-4">
                <section id="getting-started">
                     <AccordionItem value="getting-started-item">
                        <AccordionTrigger className="text-3xl font-bold tracking-tighter flex items-center gap-3"><Milestone className="h-7 w-7" /> Getting Started</AccordionTrigger>
                        <AccordionContent className="prose prose-invert max-w-none pt-6 text-lg text-muted-foreground leading-relaxed">
                             <p>Welcome to AUDEX, the revolutionary marketplace that transforms music into tradable digital assets. We're creating a new economy where the value of music is transparent, artists are empowered, and fans can invest directly in the culture they help create. This guide will walk you through the core concepts that make our platform work.</p>
                             <h4>The Three Pillars of AUDEX</h4>
                             <p>Our ecosystem is built on three foundational ideas that work in harmony:</p>
                             <ul className="space-y-4">
                                 <li><strong>1. Music Tokenization:</strong> At its heart, AUDEX turns a song's master recording rights into a set of 100 divisible digital tokens. Think of these like shares in a company. When an artist lists a song, these tokens become available on our marketplace. This process, known as tokenization, creates liquidity for a previously illiquid asset—the music itself. It allows for fractional ownership, meaning more people can participate in the success of a song.</li>
                                 <li><strong>2. NFT Albums (The Complete Package):</strong> While single tracks are powerful, an album is a complete artistic statement. AUDEX allows artists to bundle their tokenized songs with exclusive, high-resolution artwork, digital liner notes, behind-the-scenes videos, and even future-access rights (like early concert tickets) into a single, verifiable Non-Fungible Token (NFT). This creates a premium digital collectible that offers far more value than a simple audio file, deepening the artist-fan connection.</li>
                                 <li><strong>3. Decentralized Publishing:</strong> Traditionally, music publishing is a complex web of intermediaries, making royalty tracking difficult and often unfair. AUDEX leverages a transparent public ledger to track the ownership and every transaction of a music asset. This provides an immutable "source of truth" for who owns what, allowing for automated and transparent royalty distribution. Artists are no longer reliant on opaque accounting; they have a clear view of their earnings and control over their digital publishing rights.</li>
                             </ul>
                        </AccordionContent>
                    </AccordionItem>
                </section>
                <section id="for-collectors">
                    {/* Content for collectors */}
                </section>
                {/* other sections */}
            </Accordion>
        </div>

        <Separator className="my-16" />
        
        <div id="support" className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
           <div>
                <h2 className="text-3xl font-bold tracking-tighter mb-4 flex items-center gap-3"><LifeBuoy /> Support Center</h2>
                <p className="text-muted-foreground text-lg mb-8">Have a question or need help with the platform? Our support team is here for you. Fill out the form and we'll get back to you as soon as possible.</p>
           </div>
           <Card className="animated-gradient-border">
                <CardHeader>
                    <CardTitle>Submit a Support Ticket</CardTitle>
                </CardHeader>
                <CardContent>
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(onTicketSubmit)} className="space-y-6">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <FormField name="name" control={form.control} render={({ field }) => (<FormItem><FormLabel>Name</FormLabel><FormControl><Input placeholder="Your Name" {...field} /></FormControl><FormMessage /></FormItem>)} />
                                <FormField name="email" control={form.control} render={({ field }) => (<FormItem><FormLabel>Email</FormLabel><FormControl><Input type="email" placeholder="you@email.com" {...field} /></FormControl><FormMessage /></FormItem>)} />
                            </div>
                            <FormField name="subject" control={form.control} render={({ field }) => (<FormItem><FormLabel>Subject</FormLabel><FormControl><Input placeholder="e.g., Issue with trade" {...field} /></FormControl><FormMessage /></FormItem>)} />
                            <FormField name="description" control={form.control} render={({ field }) => (<FormItem><FormLabel>Description</FormLabel><FormControl><Textarea placeholder="Please describe your issue in detail..." {...field} rows={6} /></FormControl><FormMessage /></FormItem>)} />
                            <Button type="submit" className="w-full animated-gradient-bg text-primary-foreground" disabled={form.formState.isSubmitting}>
                                {form.formState.isSubmitting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Send className="mr-2 h-4 w-4" />}
                                Submit Ticket
                            </Button>
                        </form>
                    </Form>
                </CardContent>
           </Card>
        </div>

    </div>
  );
}
