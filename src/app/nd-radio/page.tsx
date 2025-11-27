
'use client';

import { NowPlayingCard } from '@/components/nd-radio/now-playing-card';
import { RadioCharts } from '@/components/nd-radio/radio-charts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Radio, BarChart3, ListMusic, Info, ExternalLink } from 'lucide-react';
import Link from 'next/link';
import { RecentlyPlayedList } from '@/components/nd-radio/recently-played-list';
import { NDRadioLogo } from '@/components/nd-radio-logo';

export default function NDRadioPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <header className="text-center mb-16">
        <div className="inline-block">
            <NDRadioLogo className="h-24 w-auto" />
        </div>
        <h1 className="text-4xl md:text-6xl font-bold tracking-tighter mb-4">
          <span className="animated-gradient-text">The AUDEX Music Engine</span>
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-4xl mx-auto">
          ND Radio is more than a radio station—it's the data source for the entire AUDEX marketplace. Every stream, every listen, and every moment of engagement is analyzed to determine a track's performance and its position on the charts.
        </p>
      </header>
      {/* Onboarding Section */}
      <Card className="mb-12 animated-gradient-border">
          <CardHeader>
              <CardTitle className="flex items-center gap-3">
                  <Radio className="h-6 w-6 icon-glow" />
                  Welcome to the Feed
              </CardTitle>
              <CardDescription>
                  This is your live dashboard for ND Radio. While the audio stream plays on its own site, this page gives you the data behind the music. See what's playing, discover new artists, and track their performance on the AUDEX marketplace.
              </CardDescription>
          </CardHeader>
          <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Link
              href="https://indieradio.live"
              target="_blank"
              rel="noopener noreferrer"
              className="block p-4 rounded-lg bg-primary/10 hover:bg-primary/20 transition-colors"
            >
                <h4 className="font-bold flex items-center gap-2">Tune In Live <ExternalLink className="h-4 w-4" /></h4>
                <p className="text-sm text-muted-foreground">Listen to the 24/7 stream and directly influence the market.</p>
            </Link>
             <Link
               href="/how-it-works"
               className="block p-4 rounded-lg bg-primary/10 hover:bg-primary/20 transition-colors"
             >
                <h4 className="font-bold flex items-center gap-2"><Info className="h-4 w-4" /> The AUX Score</h4>
                <p className="text-sm text-muted-foreground">Learn how our algorithm objectively values every track.</p>
            </Link>
             <Link
               href="/list-music"
               className="block p-4 rounded-lg bg-primary/10 hover:bg-primary/20 transition-colors"
             >
                <h4 className="font-bold flex items-center gap-2"><ListMusic className="h-4 w-4" /> Artists: Get Featured</h4>
                <p className="text-sm text-muted-foreground">List your music on AUDEX for a chance to get radio play and earn token rewards.</p>
            </Link>
          </CardContent>
      </Card>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Main Column */}
        <div className="lg:col-span-2 space-y-12">
          <NowPlayingCard />
          <RadioCharts />
        </div>

        {/* Right Sidebar */}
        <div className="space-y-8">
          <RecentlyPlayedList />
        </div>
      </div>
    </div>
  );
}
