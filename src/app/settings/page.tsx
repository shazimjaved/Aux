
'use client';

import { useSettings } from '@/context/settings-provider';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Loader2, Monitor, Clapperboard, Zap, Radio, Waves } from 'lucide-react';

export default function SettingsPage() {
  const { settings, setSetting, isReady } = useSettings();

  if (!isReady) {
    return (
      <div className="flex h-[calc(100vh-10rem)] items-center justify-center">
        <Loader2 className="h-16 w-16 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="container mx-auto max-w-2xl px-4 py-12">
      <header className="mb-12">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tighter mb-2">
          Interface Settings
        </h1>
        <p className="text-lg text-muted-foreground">
          Customize your AUDEX visual and audio experience.
        </p>
      </header>

      <div className="space-y-8">
        <Card className="animated-gradient-border">
          <CardHeader>
            <CardTitle>Visual Effects</CardTitle>
            <CardDescription>
              Manage animations and other effects to tailor performance and visual flair to your liking.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex flex-row items-center justify-between rounded-lg border p-4">
              <div className="space-y-0.5">
                <Label htmlFor="global-visualizer" className="text-base flex items-center gap-2">
                  <Waves className="h-5 w-5" />
                  Global Background Visualizer
                </Label>
                <p className="text-sm text-muted-foreground">
                  Enable the audio-reactive background across the site.
                </p>
              </div>
              <Switch
                id="global-visualizer"
                checked={settings.enableGlobalVisualizer}
                onCheckedChange={(checked) => setSetting('enableGlobalVisualizer', checked)}
                aria-label="Toggle global background visualizer"
              />
            </div>
            <div className="flex flex-row items-center justify-between rounded-lg border p-4">
              <div className="space-y-0.5">
                <Label htmlFor="page-transitions" className="text-base flex items-center gap-2">
                  <Monitor className="h-5 w-5" />
                  Page Transitions
                </Label>
                <p className="text-sm text-muted-foreground">
                  Enable the animated transitions between pages.
                </p>
              </div>
              <Switch
                id="page-transitions"
                checked={settings.enablePageTransitions}
                onCheckedChange={(checked) => setSetting('enablePageTransitions', checked)}
                aria-label="Toggle page transitions"
              />
            </div>
            <div className="flex flex-row items-center justify-between rounded-lg border p-4">
              <div className="space-y-0.5">
                <Label htmlFor="video-backgrounds" className="text-base flex items-center gap-2">
                  <Clapperboard className="h-5 w-5" />
                  Video Backgrounds
                </Label>
                <p className="text-sm text-muted-foreground">
                  Enable video backgrounds in menus and modals.
                </p>
              </div>
              <Switch
                id="video-backgrounds"
                checked={settings.enableVideoBackgrounds}
                onCheckedChange={(checked) => setSetting('enableVideoBackgrounds', checked)}
                aria-label="Toggle video backgrounds"
              />
            </div>
            <div className="flex flex-row items-center justify-between rounded-lg border p-4">
              <div className="space-y-0.5">
                <Label htmlFor="promotional-popups" className="text-base flex items-center gap-2">
                  <Zap className="h-5 w-5" />
                  Promotional Pop-ups
                </Label>
                <p className="text-sm text-muted-foreground">
                  Allow occasional pop-ups about features and rewards.
                </p>
              </div>
              <Switch
                id="promotional-popups"
                checked={settings.enablePromotionalPopups}
                onCheckedChange={(checked) => setSetting('enablePromotionalPopups', checked)}
                aria-label="Toggle promotional pop-ups"
              />
            </div>
          </CardContent>
        </Card>

        <Card className="animated-gradient-border">
          <CardHeader>
            <CardTitle>Player Settings</CardTitle>
            <CardDescription>
              Manage the persistent radio player.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-row items-center justify-between rounded-lg border p-4">
              <div className="space-y-0.5">
                <Label htmlFor="show-radio-player" className="text-base flex items-center gap-2">
                  <Radio className="h-5 w-5" />
                  Show Radio Player
                </Label>
                <p className="text-sm text-muted-foreground">
                  Display the ND Radio player at the bottom of the screen.
                </p>
              </div>
              <Switch
                id="show-radio-player"
                checked={settings.showRadioPlayer}
                onCheckedChange={(checked) => setSetting('showRadioPlayer', checked)}
                aria-label="Toggle radio player"
              />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
