'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Slider } from '@/components/ui/slider';
import { Label } from '@/components/ui/label';
import { Check, User, Mic, Disc, Building, DollarSign, TrendingUp, BarChart, Sparkles, ShieldCheck } from 'lucide-react';

const fadeIn = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

export default function UseCasesPage() {

  const [streamCount, setStreamCount] = useState<number>(500000);
  const [followerGrowth, setFollowerGrowth] = useState<number>(25);

  const estimatedEarnings = (streamCount / 1000) * 4 + (followerGrowth * 10);
  const vsdLiteRewards = (streamCount / 10000) + (followerGrowth * 5);

  return (
    <div className="container mx-auto px-4 py-16">
      <header className="text-center mb-24">
        <motion.h1
          variants={fadeIn}
          initial="initial"
          animate="animate"
          className="text-5xl md:text-7xl font-bold tracking-tighter mb-6"
        >
          <span className="animated-gradient-text">The AUDEX Playbook</span>
        </motion.h1>
        <motion.p
          variants={fadeIn}
          initial="initial"
          animate="animate"
          className="text-lg md:text-xl text-muted-foreground max-w-4xl mx-auto"
        >
          AUDEX isn't just a platform; it's a suite of tools for a new music economy. Explore these real-world scenarios to see how artists, fans, collectors, and labels can leverage our ecosystem to unlock value and redefine success.
        </motion.p>
      </header>

      <motion.div variants={staggerContainer} initial="initial" animate="animate" className="space-y-20">

        {/* Use Case 1: The Aspiring Artist */}
        <motion.section variants={fadeIn} id="artist">
          <Card className="animated-gradient-border overflow-hidden">
            <CardHeader className="p-8 bg-primary/5">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-primary/10 rounded-full"><Mic className="h-8 w-8 text-primary icon-glow" /></div>
                <h2 className="text-3xl font-bold tracking-tighter">The Aspiring Artist: "Maya"</h2>
              </div>
              <CardDescription className="text-lg">Maya is a talented synthwave producer with a small but growing online following. She wants to monetize her music without signing away her rights to a traditional label.</CardDescription>
            </CardHeader>
            <CardContent className="p-8 grid md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h3 className="font-bold text-xl">The Scenario:</h3>
                <ol className="list-decimal list-inside space-y-3 text-muted-foreground">
                  <li><strong>List & Tokenize:</strong> Maya uploads her new single, "Neon Velocity," to AUDEX via the <Link href="/list-music" className="text-primary hover:underline">List Music</Link> page. Her track is tokenized into 100 digital shares.</li>
                  <li><strong>AI Enhancement:</strong> She uses the built-in AI tools to generate a professional, compelling description, relevant tags, and a stunning, unique album cover for her track, all in minutes.</li>
                  <li><strong>Verification:</strong> She submits the track for <Link href="/certified" className="text-primary hover:underline">AUDEX Certification</Link>. Muso.AI verifies its originality, giving it a mark of authenticity that boosts collector confidence.</li>
                  <li><strong>Initial Sale:</strong> Maya sets an initial price for her 100 asset tokens. Her dedicated fans quickly buy them up, providing her with immediate, direct funding—far more than she'd earn from streaming royalties alone.</li>
                  <li><strong>Radio Play & Charting:</strong> Her track gets picked up by ND Radio. As listeners vote for her song, it climbs the <Link href="/charts" className="text-primary hover:underline">AUDEX Charts</Link>, increasing its visibility and earning her VSD Lite rewards.</li>
                </ol>
              </div>
              <div className="space-y-4">
                <h3 className="font-bold text-xl">Key Benefits:</h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3"><Check className="h-5 w-5 text-green-400 flex-shrink-0 mt-1" /><p><strong className="text-foreground">Immediate Capital:</strong> Earns significant upfront revenue directly from her community.</p></li>
                  <li className="flex items-start gap-3"><Check className="h-5 w-5 text-green-400 flex-shrink-0 mt-1" /><p><strong className="text-foreground">Retain Ownership:</strong> She keeps 100% of her master rights and creative control.</p></li>
                  <li className="flex items-start gap-3"><Check className="h-5 w-5 text-green-400 flex-shrink-0 mt-1" /><p><strong className="text-foreground">Passive Income:</strong> She earns a royalty on every future trade of her asset tokens on the secondary market.</p></li>
                  <li className="flex items-start gap-3"><Check className="h-5 w-5 text-green-400 flex-shrink-0 mt-1" /><p><strong className="text-foreground">Community Engagement:</strong> Her fans become true stakeholders, incentivized to promote her music to increase their own asset's value.</p></li>
                </ul>
              </div>
            </CardContent>
             <CardContent className="p-8 pt-0">
                <Card className="bg-card/80">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2"><Sparkles />Simulated Earnings Calculator</CardTitle>
                        <CardDescription>Estimate potential AUDEX earnings compared to traditional streaming.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div>
                            <Label>Simulated Monthly Streams</Label>
                            <Slider value={[streamCount]} onValueChange={(val) => setStreamCount(val[0])} min={10000} max={5000000} step={10000} />
                            <p className="text-center font-mono font-bold text-lg mt-2">{streamCount.toLocaleString()}</p>
                        </div>
                        <div>
                            <Label>Simulated Follower Growth (%)</Label>
                             <Slider value={[followerGrowth]} onValueChange={(val) => setFollowerGrowth(val[0])} min={0} max={100} step={1} />
                            <p className="text-center font-mono font-bold text-lg mt-2">{followerGrowth}%</p>
                        </div>
                        <div className="grid grid-cols-2 gap-4 text-center">
                            <div className="bg-primary/10 p-4 rounded-lg">
                                <p className="text-sm text-muted-foreground">Est. AUDEX Earnings</p>
                                <p className="text-2xl font-bold text-primary">${estimatedEarnings.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</p>
                            </div>
                            <div className="bg-primary/10 p-4 rounded-lg">
                                <p className="text-sm text-muted-foreground">Est. VSD Lite Rewards</p>
                                <p className="text-2xl font-bold text-primary">{vsdLiteRewards.toLocaleString()} VSD</p>
                            </div>
                        </div>
                         <p className="text-xs text-muted-foreground text-center">Note: This is a simplified simulation for illustrative purposes only. Actual results will vary.</p>
                    </CardContent>
                </Card>
            </CardContent>
          </Card>
        </motion.section>

        {/* Use Case 2: The Collector */}
        <motion.section variants={fadeIn} id="collector">
          <Card className="animated-gradient-border overflow-hidden">
             <CardHeader className="p-8 bg-primary/5">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-primary/10 rounded-full"><Disc className="h-8 w-8 text-primary icon-glow" /></div>
                <h2 className="text-3xl font-bold tracking-tighter">The Fan & Collector: "Leo"</h2>
              </div>
              <CardDescription className="text-lg">Leo is a passionate music enthusiast who loves discovering underground artists. He wants to do more than just stream—he wants to support artists directly and own a piece of the culture.</CardDescription>
            </CardHeader>
             <CardContent className="p-8 grid md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h3 className="font-bold text-xl">The Scenario:</h3>
                <ol className="list-decimal list-inside space-y-3 text-muted-foreground">
                  <li><strong>Discovery via ND Radio:</strong> While listening to the ND Radio stream, Leo hears Maya's "Neon Velocity" for the first time and loves it.</li>
                  <li><strong>Market Research:</strong> On the <Link href="/nd-radio" className="text-primary hover:underline">ND Radio page</Link>, he sees the track is registered on AUDEX. He clicks through to the asset page, reviews the price chart, sees a positive Hype Meter score, and decides to invest.</li>
                  <li><strong>Building a Position:</strong> Leo buys 5 of the 100 available tokens. His purchase is recorded instantly on the public ledger. He now verifiably owns 5% of Maya's track.</li>
                  <li><strong>Community Action:</strong> As a stakeholder, Leo is motivated to see the asset succeed. He shares the track with friends and votes for it on the radio player, helping it climb the charts.</li>
                  <li><strong>Realizing Gains:</strong> Months later, Maya signs a sync deal for a major film. Demand for her music skyrockets. Leo sells 2 of his 5 tokens for a significant profit, while holding the other 3 as a long-term cultural investment.</li>
                </ol>
              </div>
              <div className="space-y-4">
                <h3 className="font-bold text-xl">Key Benefits:</h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3"><Check className="h-5 w-5 text-green-400 flex-shrink-0 mt-1" /><p><strong className="text-foreground">True Ownership:</strong> Owns a verifiable, tradable piece of music history, not just a license to stream.</p></li>
                  <li className="flex items-start gap-3"><Check className="h-5 w-5 text-green-400 flex-shrink-0 mt-1" /><p><strong className="text-foreground">Direct Support:</strong> His initial investment goes directly to the artist, funding their career.</p></li>
                  <li className="flex items-start gap-3"><Check className="h-5 w-5 text-green-400 flex-shrink-0 mt-1" /><p><strong className="text-foreground">Potential for Profit:</strong> Can benefit financially from his early belief in an artist's potential.</p></li>
                  <li className="flex items-start gap-3"><Check className="h-5 w-5 text-green-400 flex-shrink-0 mt-1" /><p><strong className="text-foreground">Deeper Connection:</strong> Transitions from a passive listener to an active participant in an artist's journey.</p></li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </motion.section>

        {/* Use Case 3: The Label */}
         <motion.section variants={fadeIn} id="label">
          <Card className="animated-gradient-border overflow-hidden">
             <CardHeader className="p-8 bg-primary/5">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-primary/10 rounded-full"><Building className="h-8 w-8 text-primary icon-glow" /></div>
                <h2 className="text-3xl font-bold tracking-tighter">The Indie Label: "Futurewave Records"</h2>
              </div>
              <CardDescription className="text-lg">Futurewave is an independent label looking for innovative ways to fund projects, gauge market interest, and manage their catalog more efficiently.</CardDescription>
            </CardHeader>
             <CardContent className="p-8 grid md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h3 className="font-bold text-xl">The Scenario:</h3>
                <ol className="list-decimal list-inside space-y-3 text-muted-foreground">
                  <li><strong>A&R with Data:</strong> Instead of relying solely on intuition, Futurewave scouts for talent on the <Link href="/trending" className="text-primary hover:underline">Trending</Link> page, identifying artists with high AUX Scores and strong market momentum.</li>
                  <li><strong>Project Funding:</strong> For a new compilation album, they tokenize the entire project. The initial sale of tokens to collectors and fans fully funds the album's production, marketing, and distribution costs.</li>
                  <li><strong>Catalog Management:</strong> The label tokenizes its back catalog, turning dormant assets into a new source of revenue and allowing for transparent tracking of ownership and royalties for legacy artists.</li>
                  <li><strong>Automated Royalties:</strong> The 7% transaction fee on all secondary market sales is automatically split and distributed via smart contract between the artist, the label, and other rights holders, eliminating accounting overhead.</li>
                </ol>
              </div>
              <div className="space-y-4">
                <h3 className="font-bold text-xl">Key Benefits:</h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3"><Check className="h-5 w-5 text-green-400 flex-shrink-0 mt-1" /><p><strong className="text-foreground">Data-Driven A&R:</strong> Make smarter signing decisions based on real market data and objective analytics from the AUX Score.</p></li>
                  <li className="flex items-start gap-3"><Check className="h-5 w-5 text-green-400 flex-shrink-0 mt-1" /><p><strong className="text-foreground">De-risked Funding:</strong> Finance new projects through community investment, reducing financial risk for the label.</p></li>
                  <li className="flex items-start gap-3"><Check className="h-5 w-5 text-green-400 flex-shrink-0 mt-1" /><p><strong className="text-foreground">Efficient Operations:</strong> Drastically reduce administrative costs with automated, transparent royalty distribution.</p></li>
                   <li className="flex items-start gap-3"><Check className="h-5 w-5 text-green-400 flex-shrink-0 mt-1" /><p><strong className="text-foreground">Liquidity for Assets:</strong> Create a liquid market for both new releases and back-catalog assets.</p></li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </motion.section>

      </motion.div>
    </div>
  );
}
