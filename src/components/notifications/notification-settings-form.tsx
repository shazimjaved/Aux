'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useUser, useFirestore } from '@/firebase';
import { doc, setDoc } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';
import { useEffect } from 'react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel } from '@/components/ui/form';
import { Switch } from '@/components/ui/switch';
import { Loader2 } from 'lucide-react';

const notificationSettingsSchema = z.object({
  newBids: z.boolean().default(true),
  newSales: z.boolean().default(true),
  priceAlerts: z.boolean().default(true),
  newFollower: z.boolean().default(true),
  newReleases: z.boolean().default(true),
});

type NotificationSettingsFormValues = z.infer<typeof notificationSettingsSchema>;

export function NotificationSettingsForm() {
  const { user, profile, loading } = useUser();
  const firestore = useFirestore();
  const { toast } = useToast();

  const form = useForm<NotificationSettingsFormValues>({
    resolver: zodResolver(notificationSettingsSchema),
    defaultValues: {
      newBids: true,
      newSales: true,
      priceAlerts: true,
      newFollower: true,
      newReleases: true,
    },
  });

  useEffect(() => {
    if (profile?.notificationSettings) {
      form.reset(profile.notificationSettings);
    }
  }, [profile, form]);

  const onSubmit = async (data: NotificationSettingsFormValues) => {
    if (!user || !firestore) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'You must be logged in to save settings.',
      });
      return;
    }

    try {
      const userRef = doc(firestore, 'users', user.uid);
      await setDoc(userRef, { notificationSettings: data }, { merge: true });
      toast({
        title: 'Settings Saved',
        description: 'Your notification preferences have been updated.',
      });
    } catch (error) {
      console.error('Error saving notification settings:', error);
      toast({
        variant: 'destructive',
        title: 'Save Failed',
        description: 'Could not save your settings. Please try again.',
      });
    }
  };

  if (loading) {
    return <div className="flex items-center justify-center h-64"><Loader2 className="h-8 w-8 animate-spin" /></div>
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <Card className="animated-gradient-border">
          <CardHeader>
            <CardTitle>Email Notifications</CardTitle>
            <CardDescription>Manage how you receive notifications. These settings do not affect push notifications.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-8">
            <FormField
              control={form.control}
              name="newBids"
              render={({ field }) => (
                <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                  <div className="space-y-0.5">
                    <FormLabel className="text-base">New Bids</FormLabel>
                    <FormDescription>When someone places a bid on one of your listed assets.</FormDescription>
                  </div>
                  <FormControl>
                    <Switch checked={field.value} onCheckedChange={field.onChange} />
                  </FormControl>
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="newSales"
              render={({ field }) => (
                <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                  <div className="space-y-0.5">
                    <FormLabel className="text-base">Asset Sold</FormLabel>
                    <FormDescription>When one of your music assets is purchased.</FormDescription>
                  </div>
                  <FormControl>
                    <Switch checked={field.value} onCheckedChange={field.onChange} />
                  </FormControl>
                </FormItem>
              )}
            />
             <FormField
              control={form.control}
              name="priceAlerts"
              render={({ field }) => (
                <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                  <div className="space-y-0.5">
                    <FormLabel className="text-base">Price Alerts</FormLabel>
                    <FormDescription>When an asset on your watchlist has a significant price movement.</FormDescription>
                  </div>
                  <FormControl>
                    <Switch checked={field.value} onCheckedChange={field.onChange} />
                  </FormControl>
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="newFollower"
              render={({ field }) => (
                <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                  <div className="space-y-0.5">
                    <FormLabel className="text-base">New Followers</FormLabel>
                    <FormDescription>When a new user follows your artist profile.</FormDescription>
                  </div>
                  <FormControl>
                    <Switch checked={field.value} onCheckedChange={field.onChange} disabled={profile?.role !== 'artist'}/>
                  </FormControl>
                </FormItem>
              )}
            />
             <FormField
              control={form.control}
              name="newReleases"
              render={({ field }) => (
                <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                  <div className="space-y-0.5">
                    <FormLabel className="text-base">New Releases</FormLabel>
                    <FormDescription>When an artist you follow lists new music on AUDEX.</FormDescription>
                  </div>
                  <FormControl>
                    <Switch checked={field.value} onCheckedChange={field.onChange} />
                  </FormControl>
                </FormItem>
              )}
            />
          </CardContent>
        </Card>
        <div className="flex justify-start">
            <Button type="submit" disabled={form.formState.isSubmitting}>
                {form.formState.isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Save Preferences
            </Button>
        </div>
      </form>
    </Form>
  );
}
