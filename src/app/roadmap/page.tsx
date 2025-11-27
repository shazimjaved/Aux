
'use client';

import { CheckCircle, CircleDashed, Users, Gem, BrainCircuit, Mic, Shield, GitBranch, Handshake, Sparkles, Wand2, Gamepad2, ShoppingCart, Layers, Milestone, Dna, Eye, Radio, Scale, Bot } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { VortexVisualizer } from '@/components/vortex/visualizer';
import type { AudexAsset } from '@/lib/types';


const phases = [
  {
    phase: 1,
    title: 'Foundation: The Genesis of a New Economy',
    status: 'Complete',
    icon: Milestone,
    description: 'Laying the groundwork for a transparent and equitable music marketplace.',
    features: [
      { icon: ShoppingCart, title: 'AUDEX Marketplace Launch', description: 'A live platform for buying and selling tokenized music assets.' },
      { icon: Dna, title: 'AUX Score v1.0', description: 'Initial release of our proprietary, data-driven asset valuation algorithm.' },
      { icon: Radio, title: 'ND Radio Integration', description: 'Live radio engagement data begins to power the AUDEX charts.' },
    ],
  },
  {
    phase: 2,
    title: 'Ecosystem Expansion & Utility',
    status: 'In Progress',
    icon: Layers,
    description: 'Introducing core utility and expanding the ways users can interact with the platform and each other.',
    features: [
      { icon: Handshake, title: 'P2P Exchange Launch', description: 'Enable direct, peer-to-peer trading of assets with custom order proposals.' },
      { icon: Sparkles, title: 'VSD Lite Rewards System', description: 'Implement on-platform rewards for community-beneficial actions like chart voting.' },
      { icon: Eye, title: 'VORTEX Visualizer', description: 'Launch the AI-powered, audio-reactive visualizer for every asset on the platform.' },
    ],
  },
  {
    phase: 3,
    title: 'Decentralization & Advanced Creator Tools',
    status: 'Planned',
    icon: GitBranch,
    description: 'Empowering creators and beginning the shift towards true community ownership.',
    features: [
      { icon: Users, title: 'Artist DAOs (Decentralized Autonomous Orgs)', description: 'Allow artists to create their own governance structures, giving token holders voting rights.' },
      { icon: Gem, title: 'NFT Album Minting', description: 'Enable artists to bundle multiple assets, artwork, and exclusive content into a single NFT.' },
      { icon: Shield, title: 'VSD Mainnet Staking', description: 'Allow holders of the VSD governance token to stake their assets and earn a share of platform revenue.' },
    ],
  },
   {
    phase: 4,
    title: 'AI-Powered Creation & Discovery',
    status: 'Research',
    icon: BrainCircuit,
    description: 'Moving beyond curation to AI-assisted creation, making AUDEX an active partner in the artistic process.',
    features: [
      { icon: Wand2, title: 'AI Track Fusion', description: 'A tool for asset owners to create unique, AI-generated mashups and remixes of tracks they own.' },
      { icon: Gamepad2, title: 'Gamified Bounties & Remix Contests', description: 'Artists can create and fund smart contracts that reward the community for remixes and creative submissions.' },
      { icon: Dna, title: 'Sonic DNA Discovery Engine', description: 'An AI search tool that allows users to find new assets with a similar "sonic fingerprint" to music they love.' },
    ],
  },
  {
    phase: 5,
    title: 'Bridging Digital & Physical Worlds',
    status: 'Vision',
    icon: Bot,
    description: 'Extending the AUDEX ecosystem beyond the screen into tangible experiences and collectibles.',
    features: [
      { icon: Scale, title: 'AR Asset Showcase', description: 'A mobile app feature to view and interact with owned music assets in Augmented Reality.' },
      { icon: Gem, title: 'The AUDEX Vault: Physical Collectibles', description: 'Launch of premium, physical cold-storage cards for high-value music assets.' },
      { icon: Mic, title: 'Real-World Event Integration', description: 'Connect asset ownership to real-world perks like concert tickets, meet-and-greets, and exclusive events.' },
    ],
  },
];

const getStatusIcon = (status: string) => {
  switch (status) {
    case 'Complete':
      return <CheckCircle className="h-5 w-5 text-green-400" />;
    case 'In Progress':
      return <Sparkles className="h-5 w-5 text-yellow-400 animate-pulse" />;
    case 'Planned':
    case 'Research':
    case 'Vision':
    default:
      return <CircleDashed className="h-5 w-5 text-muted-foreground" />;
  }
};

const phaseVariants = {
    initial: { opacity: 0, y: 50 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
};

const featureVariants = {
    initial: { opacity: 0, x: -20 },
    animate: { opacity: 1, x: 0, transition: { duration: 0.5, ease: 'easeOut' } }
}

const placeholderAsset: AudexAsset = {
  id: 'roadmap-visualizer',
  slug: 'roadmap-visualizer',
  title: 'AUDEX',
  artist: 'The Future of Music',
  genre: 'Ambient',
  description: 'An ambient soundscape for the roadmap of innovation.',
  tags: [],
  imageUrl: '',
  imageHint: '',
  marketData: { price: 0, change24h: 0, volume24h: 0, marketCap: 0 }
};

export default function RoadmapPage() {
  return (
    <div className="relative overflow-hidden">
        <div className="fixed inset-0 z-0 opacity-20">
            <VortexVisualizer asset={placeholderAsset} showControls={false} />
        </div>
        <div className="relative z-10 container mx-auto px-4 py-16">
            <header className="text-center mb-24">
                <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="text-5xl md:text-7xl font-bold tracking-tighter mb-6"
                >
                <span className="animated-gradient-text">The Future of Music</span>
                </motion.h1>
                <motion.p 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="text-lg md:text-xl text-muted-foreground max-w-4xl mx-auto"
                >
                Our roadmap is not just a plan; it's a declaration. We are building the definitive ecosystem for music's next economy—a world that is transparent, creator-owned, and powered by intelligent technology. This is our blueprint for a revolution.
                </motion.p>
            </header>

            <div className="max-w-3xl mx-auto">
                <div className="relative">
                {/* Vertical timeline line */}
                <motion.div 
                    initial={{ height: 0 }}
                    animate={{ height: '100%' }}
                    transition={{ duration: 4, delay: 0.5, ease: 'linear' }}
                    className="absolute left-1/2 -translate-x-1/2 w-0.5 bg-border/50"
                />
                
                <div className="space-y-20">
                    {phases.map((phase) => (
                    <motion.div 
                        key={phase.phase} 
                        className="relative"
                        variants={phaseVariants}
                        initial="initial"
                        whileInView="animate"
                        viewport={{ once: true, amount: 0.3 }}
                    >
                        <motion.div 
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ duration: 0.5, delay: 0.5, type: 'spring', stiffness: 150 }}
                            className="absolute left-1/2 -translate-x-1/2 bg-background p-2 rounded-full border-2 border-primary mt-1 z-10"
                        >
                        <phase.icon className="h-8 w-8 text-primary icon-glow" />
                        </motion.div>
                        
                        <div className="pt-20 text-center">
                            <div className="flex items-center justify-center gap-3 mb-2">
                                {getStatusIcon(phase.status)}
                                <p className="font-bold text-sm text-muted-foreground">{phase.status}</p>
                            </div>
                            <p className="font-code text-primary tracking-widest">PHASE {phase.phase}</p>
                            <h2 className="text-3xl font-bold tracking-tighter mb-2">{phase.title}</h2>
                            <p className="text-muted-foreground max-w-2xl mx-auto mb-8">{phase.description}</p>
                            
                            <motion.div 
                                className="space-y-4 max-w-xl mx-auto"
                                variants={{
                                    animate: { transition: { staggerChildren: 0.15, delayChildren: 0.2 } }
                                }}
                                initial="initial"
                                whileInView="animate"
                                viewport={{ once: true, amount: 0.2 }}
                            >
                            {phase.features.map((feature, fIndex) => (
                                <motion.div key={fIndex} variants={featureVariants}>
                                    <Card className="bg-card/50 text-left hover:border-primary/30 transition-colors duration-300">
                                        <CardHeader className="flex flex-row items-center gap-4 space-y-0 p-4">
                                            <div className="p-2 bg-primary/10 rounded-md">
                                                <feature.icon className="h-6 w-6 text-primary" />
                                            </div>
                                            <div>
                                                <CardTitle className="text-base">{feature.title}</CardTitle>
                                                <CardDescription className="text-xs">{feature.description}</CardDescription>
                                            </div>
                                        </CardHeader>
                                    </Card>
                                </motion.div>
                            ))}
                            </motion.div>
                        </div>
                    </motion.div>
                    ))}
                </div>
                </div>
            </div>
            <motion.div 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 1, delay: 0.5 }}
                viewport={{ once: true }}
                className="text-center mt-24"
            >
                <h3 className="text-2xl font-bold mb-4">Join The Revolution</h3>
                <p className="text-muted-foreground max-w-xl mx-auto mb-6">Be a part of the movement that's giving music back to its creators and fans. Explore the marketplace today.</p>
                <Button asChild size="lg" className="animated-gradient-bg text-primary-foreground">
                    <Link href="/marketplace">Explore the Marketplace</Link>
                </Button>
            </motion.div>
        </div>
    </div>
  );
}
