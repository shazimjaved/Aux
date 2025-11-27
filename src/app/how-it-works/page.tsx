
'use client';

import { Dna, Globe, LineChart, TrendingUp, BarChart, Users, Library, Replace, Album, Scale, Sparkles, Handshake, ShoppingCart } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { SonicDnaChart } from '@/components/how-it-works/sonic-dna-chart';
import { CulturalResonanceChart } from '@/components/how-it-works/cultural-resonance-chart';
import { MarketMomentumChart } from '@/components/how-it-works/market-momentum-chart';
import Link from 'next/link';
import ReactPlayer from 'react-player';
import { useState, useEffect } from 'react';

export default function HowItWorksPage() {
  const [hasWindow, setHasWindow] = useState(false);
  useEffect(() => {
    if (typeof window !== "undefined") {
      setHasWindow(true);
    }
  }, []);

  return (
    <div className="container mx-auto px-4 py-16">
      <header className="text-center mb-16">
        <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6">
          <span className="animated-gradient-text">The New Music Economy</span>
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-4xl mx-auto">
          AUDEX is more than a marketplace; it's a new economic model for music. We provide artists with the tools to transform their art into manageable assets and give collectors a way to directly invest in music they love. This is where culture meets capital in a fair, transparent, and data-driven ecosystem.
        </p>
      </header>

      <section className="mb-24">
        <Card className="animated-gradient-border overflow-hidden">
          <div className="aspect-video w-full bg-black">
             {hasWindow && <ReactPlayer
                url='https://cdn.lindoai.com/Secured-60724036_Decentralized-Digital-Marketplace.mp4' // Placeholder video
                playing={true}
                loop={true}
                muted={true}
                width='100%'
                height='100%'
                className="react-player-fill"
            />}
          </div>
        </Card>
      </section>

      <section className="mb-24">
        <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 tracking-tighter">The AUDEX Ecosystem</h2>
            <p className="text-muted-foreground max-w-3xl mx-auto">
               Our platform is built on three foundational concepts that work together to create a fair and transparent market for music. These pillars ensure that value is recognized, ownership is clear, and creators are in control.
            </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
             <Card className="bg-card/50">
                <CardHeader className="text-center">
                    <Replace className="mx-auto h-12 w-12 text-primary icon-glow mb-4" />
                    <CardTitle className="text-2xl">Music Tokenization</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                    <p className="text-muted-foreground">Every song listed on AUDEX is converted into 100 digital tokens. These tokens represent a fractional share of the asset, allowing fans to buy, sell, and trade a piece of the music they love, creating a liquid market for cultural assets.</p>
                </CardContent>
            </Card>
             <Card className="bg-card/50">
                <CardHeader className="text-center">
                    <Album className="mx-auto h-12 w-12 text-primary icon-glow mb-4" />
                    <CardTitle className="text-2xl">NFT Albums</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                    <p className="text-muted-foreground">Artists can bundle their tokenized songs, exclusive artwork, liner notes, and other content into a single, comprehensive NFT album—a true digital collectible for the modern era, offering deeper value to super-fans.</p>
                </CardContent>
            </Card>
             <Card className="bg-card/50">
                <CardHeader className="text-center">
                    <Library className="mx-auto h-12 w-12 text-primary icon-glow mb-4" />
                    <CardTitle className="text-2xl">Decentralized Publishing</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                    <p className="text-muted-foreground">Our platform provides the infrastructure for artists to manage their own digital publishing. Track ownership, manage royalties, and control your creative legacy without intermediaries, all recorded on a transparent ledger.</p>
                </CardContent>
            </Card>
        </div>
      </section>

      <Separator className="my-24" />

       <section className="mb-24">
        <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 tracking-tighter">Trading on AUDEX</h2>
            <p className="text-muted-foreground max-w-3xl mx-auto">
              By turning music into tradable assets, we've created a dynamic marketplace. Here's how and why you would trade on the AUDEX platform.
            </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
             <Card className="bg-card/50">
                <CardHeader>
                    <ShoppingCart className="h-10 w-10 text-primary icon-glow mb-4" />
                    <CardTitle className="text-2xl">How to Trade</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <p className="text-muted-foreground">
                        Trading on AUDEX is designed to be intuitive, whether you're a seasoned trader or a passionate music fan.
                    </p>
                    <ol className="list-decimal list-inside space-y-2 text-muted-foreground">
                        <li><strong>Discover:</strong> Browse the <Link href="/marketplace" className="text-primary hover:underline">Marketplace</Link> to find artists and songs you believe in.</li>
                        <li><strong>Analyze:</strong> Dive into an asset's detail page. Review its price chart, order book, and AI-driven Hype Meter to make an informed decision.</li>
                        <li><strong>Trade:</strong> Use the trade form to place a 'Market' order (buy/sell at current price) or a 'Limit' order (set your desired price).</li>
                        <li><strong>Propose:</strong> For more direct trades, use the <Link href="/p2p" className="text-primary hover:underline">P2P Exchange</Link> to propose custom trades with other users.</li>
                    </ol>
                </CardContent>
            </Card>
            <Card className="bg-card/50">
                <CardHeader>
                    <Handshake className="h-10 w-10 text-primary icon-glow mb-4" />
                    <CardTitle className="text-2xl">Benefits of Trading</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <p className="text-muted-foreground">
                        Trading music assets offers unique advantages for everyone in the ecosystem.
                    </p>
                     <div className="space-y-3">
                       <div>
                           <h4 className="font-bold text-foreground">For Collectors:</h4>
                           <p className="text-sm text-muted-foreground">Directly support artists you love while owning a verifiable piece of their creative legacy. Your assets have the potential to appreciate in value as the artist's popularity grows.</p>
                       </div>
                        <div>
                           <h4 className="font-bold text-foreground">For Artists:</h4>
                           <p className="text-sm text-muted-foreground">Create a new, ongoing revenue stream. You earn from the initial sale and receive a royalty on every future trade, giving you a stake in your music's long-term success.</p>
                       </div>
                    </div>
                </CardContent>
            </Card>
        </div>
      </section>

      <Separator className="my-24" />

      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold mb-4 tracking-tighter">The AUX Score</h2>
        <p className="text-muted-foreground max-w-3xl mx-auto">
          The AUX Score is a composite metric derived from hundreds of data points, grouped into three core pillars. It's not a measure of whether a song is "good" or "bad" in the traditional sense, but a quantifiable assessment of its uniqueness, cultural impact, and market velocity. It's the new gold standard for music valuation.
        </p>
      </div>

       <section className="mb-24">
         <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 tracking-tighter">Why the AUX Score Matters</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <Card className="bg-card/50 animated-gradient-border">
                <CardHeader className="flex flex-row items-center gap-4">
                    <div className="p-3 bg-primary/10 rounded-full">
                        <Sparkles className="h-8 w-8 text-primary icon-glow" />
                    </div>
                    <div>
                        <CardTitle className="text-2xl">For Artists</CardTitle>
                        <p className="text-muted-foreground">Objective Feedback & Fair Valuation</p>
                    </div>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground">The AUX Score demystifies what makes a track unique and culturally relevant. It provides concrete, data-driven feedback, helping you understand your music's structural strengths and market position. This leads to fairer initial valuations and empowers you to create with more insight.</p>
                </CardContent>
            </Card>
            <Card className="bg-card/50 animated-gradient-border">
                <CardHeader className="flex flex-row items-center gap-4">
                     <div className="p-3 bg-primary/10 rounded-full">
                        <Scale className="h-8 w-8 text-primary icon-glow" />
                    </div>
                    <div>
                        <CardTitle className="text-2xl">For Collectors</CardTitle>
                        <p className="text-muted-foreground">Informed & Transparent Decisions</p>
                    </div>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground">The AUX Score gives you a powerful tool to look beyond hype. It provides a standardized, objective measure of an asset's foundational value and its momentum in the market. This transparency allows you to make more informed decisions, identify undervalued gems, and invest with greater confidence.</p>
                </CardContent>
            </Card>
        </div>
      </section>

      {/* The Three Pillars */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-24">
        {/* Pillar 1 */}
        <Card className="bg-card/50">
          <CardHeader className="text-center">
            <Dna className="mx-auto h-12 w-12 text-primary icon-glow mb-4" />
            <CardTitle className="text-2xl">Pillar I: Sonic DNA</CardTitle>
          </CardHeader>
          <CardContent className="text-center">
            <p className="text-muted-foreground">Quantifying the very essence of the audio file itself. We analyze its structure, complexity, and originality against a vast database of musical history.</p>
          </CardContent>
        </Card>
        {/* Pillar 2 */}
        <Card className="bg-card/50">
          <CardHeader className="text-center">
            <Globe className="mx-auto h-12 w-12 text-primary icon-glow mb-4" />
            <CardTitle className="text-2xl">Pillar II: Cultural Resonance</CardTitle>
          </CardHeader>
          <CardContent className="text-center">
            <p className="text-muted-foreground">Measuring a song's relevance in the world. We track genre trends, artist momentum, and a wide array of external signals to place the song in its cultural context.</p>
          </CardContent>
        </Card>
        {/* Pillar 3 */}
        <Card className="bg-card/50">
          <CardHeader className="text-center">
            <LineChart className="mx-auto h-12 w-12 text-primary icon-glow mb-4" />
            <CardTitle className="text-2xl">Pillar III: Market Momentum</CardTitle>
          </CardHeader>
          <CardContent className="text-center">
            <p className="text-muted-foreground">Analyzing the live trading data on the AUDEX platform. We measure trade volume, order book depth, and sentiment velocity to gauge market conviction.</p>
          </CardContent>
        </Card>
      </div>

      <Separator className="my-24" />

      {/* Pillar 1 Detailed Breakdown */}
      <section className="mb-24">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <span className="font-bold text-primary text-lg font-code tracking-widest">PILLAR I</span>
            <h3 className="text-4xl font-bold tracking-tighter mt-2 mb-6">Sonic DNA: The Music's Fingerprint</h3>
            <div className="space-y-6 text-muted-foreground">
              <p>Before a song is ever heard by the public, it has an intrinsic, structural identity. Our AUX Scoring algorithm is the first to map this "Sonic DNA." We deconstruct the raw audio waveform into its fundamental components and compare them against a corpus of over 100 million tracks spanning every genre and era.</p>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <BarChart className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-foreground">Harmonic & Melodic Complexity</h4>
                    <p className="text-sm">Measures the intricacy of chord progressions, the novelty of melodic contours, and the use of dissonance and resolution.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <TrendingUp className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-foreground">Rhythmic Innovation</h4>
                    <p className="text-sm">Analyzes syncopation, polyrhythms, and signature deviations from standard time signatures within its genre.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                    <Dna className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
                    <div>
                        <h4 className="font-semibold text-foreground">Timbral & Textural Uniqueness</h4>
                        <p className="text-sm">Identifies the novelty of the instrumentation and sound design (the "timbre") and the density of the sonic layers (the "texture").</p>
                    </div>
                </div>
              </div>
              <p>A high Sonic DNA score indicates a track that is structurally unique and pushes musical boundaries, making it foundationally rare and complex.</p>
            </div>
          </div>
          <div className="flex flex-col gap-4">
            <div className="h-[400px] rounded-lg p-4 flex items-center justify-center animated-gradient-border">
              <SonicDnaChart />
            </div>
             <div className="text-sm text-muted-foreground p-4 rounded-lg bg-card/50 border border-border">
                <h4 className="font-bold text-foreground mb-2">How to Read This Chart:</h4>
                This radar chart maps the six core components of a song's Sonic DNA. The further a point is from the center, the higher the score in that dimension. A larger, more expansive shape indicates a more unique and structurally complex piece of music, which often correlates with a higher foundational value.
            </div>
          </div>
        </div>
      </section>

      <Separator className="my-24" />

      {/* Pillar 2 Detailed Breakdown */}
      <section className="mb-24">
        <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="flex flex-col gap-4 order-last md:order-first">
                <div className="h-[400px] rounded-lg p-4 flex items-center justify-center animated-gradient-border">
                    <CulturalResonanceChart />
                </div>
                <div className="text-sm text-muted-foreground p-4 rounded-lg bg-card/50 border border-border">
                    <h4 className="font-bold text-foreground mb-2">How to Read This Chart:</h4>
                    This chart simulates how the AUX Scoring algorithm tracks the relative popularity (simulated listener engagement) of different genres over time. A high Cultural Resonance score is awarded to songs that either align with a rising genre trend or are so unique they create a new trend entirely.
                </div>
            </div>
          <div className="order-first md:order-last">
            <span className="font-bold text-primary text-lg font-code tracking-widest">PILLAR II</span>
            <h3 className="text-4xl font-bold tracking-tighter mt-2 mb-6">Cultural Resonance: The Song's Place in the World</h3>
            <div className="space-y-6 text-muted-foreground">
              <p>A song doesn't exist in a vacuum. Its value is deeply connected to its cultural context. This pillar measures how a song fits into—or defies—the current cultural landscape by analyzing millions of external data points in real-time.</p>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <Globe className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-foreground">Genre Trend Analysis</h4>
                    <p className="text-sm">Tracks the popularity and saturation of a song's primary and secondary genres across global listening platforms (simulated).</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Users className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-foreground">Artist Momentum Score</h4>
                    <p className="text-sm">Calculates an artist's trajectory based on their release frequency, social media engagement growth, and AUDEX follower velocity.</p>
                  </div>
                </div>
                 <div className="flex items-start gap-4">
                    <BarChart className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
                    <div>
                        <h4 className="font-semibold text-foreground">Predictive Virality Index</h4>
                        <p className="text-sm">Uses machine learning models to identify structural similarities to tracks that have historically achieved viral success.</p>
                    </div>
                </div>
              </div>
              <p>A high Cultural Resonance score means a track is well-positioned to capture public attention, either by riding a popular wave or by being so unique it creates its own.</p>
            </div>
          </div>
        </div>
      </section>
      
      <Separator className="my-24" />

      {/* Pillar 3 Detailed Breakdown */}
      <section className="mb-24">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <span className="font-bold text-primary text-lg font-code tracking-widest">PILLAR III</span>
            <h3 className="text-4xl font-bold tracking-tighter mt-2 mb-6">Market Momentum: The Voice of the Exchange</h3>
            <div className="space-y-6 text-muted-foreground">
              <p>The final pillar is the real-time voice of the AUDEX marketplace itself. This component measures the collective belief and conviction of traders in an asset. It's the most dynamic part of the AUX Score, reflecting live supply and demand.</p>
               <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <TrendingUp className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-foreground">Trade Velocity & Volume</h4>
                    <p className="text-sm">Measures the frequency and size of trades. High velocity indicates strong, active interest in the asset.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <LineChart className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-foreground">Order Book & Bid/Ask Spread</h4>
                    <p className="text-sm">Analyzes the depth of buy and sell orders. A deep order book and a tight spread suggest a stable, confident market.</p>
                  </div>
                </div>
                 <div className="flex items-start gap-4">
                    <Users className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
                    <div>
                        <h4 className="font-semibold text-foreground">Holder Distribution & HODL Factor</h4>
                        <p className="text-sm">Measures how many unique wallets hold the asset and the average length of time they hold it. A high HODL Factor indicates strong long-term belief.</p>
                    </div>
                </div>
              </div>
              <p>A high Market Momentum score signifies that the market has strong, positive conviction about the asset's future value.</p>
            </div>
          </div>
           <div className="flex flex-col gap-4">
                <div className="h-[400px] rounded-lg p-4 flex items-center justify-center animated-gradient-border">
                    <MarketMomentumChart />
                </div>
                <div className="text-sm text-muted-foreground p-4 rounded-lg bg-card/50 border border-border">
                    <h4 className="font-bold text-foreground mb-2">How to Read This Chart:</h4>
                    This line chart shows two key market indicators: Trade Velocity (the speed and frequency of trades) and AI-driven Sentiment. When both lines are trending upwards, it's a powerful signal of positive market momentum, indicating that trader conviction and interest are high and growing.
                </div>
           </div>
        </div>
      </section>

      <Separator className="my-16" />

      {/* Conclusion */}
      <div className="text-center">
        <h2 className="text-3xl md:text-4xl font-bold tracking-tighter mb-4">The Future is Objective.</h2>
        <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
          The combination of our tokenization model and the AUX Score creates a paradigm shift. It's our commitment to artists and collectors that value can be transparent, fair, and data-driven. We are moving beyond subjectivity to build a meritocracy of sound. Welcome to the future of music.
        </p>
      </div>

    </div>
  );
}
