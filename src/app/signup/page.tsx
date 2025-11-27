
"use client";

import Link from "next/link"
import { useRouter } from "next/navigation";
import { useState } from "react";
import { signUpWithGoogle, createUserProfile } from "@/firebase";

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Checkbox } from "@/components/ui/checkbox"
import { User, Mic, Music, Disc } from "lucide-react"
import { useToast } from "@/hooks/use-toast";
import { Loader2 } from "lucide-react";

const genres = ["Synthwave", "Cyberpunk", "Lofi Hip-Hop", "Ambient", "Outrun", "Progressive House", "Downtempo", "IDM", "Rock", "Pop", "Jazz", "Classical"];

export default function SignupPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    role: 'collector',
    favoriteGenres: [] as string[],
    terms: false,
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value, type, checked } = e.target;
    if (type === 'checkbox' && id === 'terms') {
      setFormData(prev => ({...prev, terms: checked}));
    } else {
       setFormData(prev => ({...prev, [id]: value}));
    }
  }

  const handleRoleChange = (value: string) => {
    setFormData(prev => ({...prev, role: value}));
  };

  const handleGenreToggle = (genre: string) => {
    setFormData(prev => {
      const favoriteGenres = prev.favoriteGenres.includes(genre)
        ? prev.favoriteGenres.filter(g => g !== genre)
        : [...prev.favoriteGenres, genre];
      return {...prev, favoriteGenres};
    });
  }

  const handleGoogleSignUp = async () => {
     if (!formData.terms) {
      toast({
        variant: "destructive",
        title: "Agreement Required",
        description: "You must accept the terms and conditions to create an account.",
      });
      return;
    }
    
    setIsSubmitting(true);

    try {
      const userCred = await signUpWithGoogle();
      const user = userCred.user;
      
      const [firstName, lastName] = user.displayName?.split(' ') || [user.displayName || '', ''];

      const profileData = {
        firstName,
        lastName,
        email: user.email,
        role: formData.role,
        favoriteGenres: formData.favoriteGenres,
        monthlyListeners: Math.floor(Math.random() * 200000) + 50000,
        followers: Math.floor(Math.random() * 10000) + 1000,
        followedArtists: ["Cosmic Voyager", "Synthwave Rider"],
        wishlistedAssets: ["solar-flare", "quantum-drift"],
        favoriteTrack: "Velvet Static"
      };

      await createUserProfile(user.uid, profileData);
      
      toast({
        title: "Account Created!",
        description: "Welcome to AUDEX. Redirecting you...",
      });

      // The redirect is now handled by the dashboard page based on the auth state
      // No need for router.push() or cookie setting here.

    } catch (error: any) {
      console.error("Google sign up error:", error);
      toast({
        variant: "destructive",
        title: "Sign up failed",
        description: error.message || "An unexpected error occurred.",
      });
      setIsSubmitting(false);
    }
  };


  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-10rem)] py-12">
      <Card className="mx-auto max-w-2xl w-full animated-gradient-border">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-bold tracking-tighter">Join the Future of Music</CardTitle>
          <CardDescription className="text-lg text-muted-foreground">
            Create your AUDEX account to start collecting, trading, and supporting artists.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form className="grid gap-8" onSubmit={(e) => e.preventDefault()}>
            
            {/* Step 1: Basic Info */}
            <div className="grid gap-4">
                <h3 className="font-semibold text-xl flex items-center gap-2"><User className="h-5 w-5 icon-glow" /> Your Details</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="firstName">First name</Label>
                    <Input id="firstName" placeholder="Max" required value={formData.firstName} onChange={handleInputChange} disabled={isSubmitting}/>
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="lastName">Last name</Label>
                    <Input id="lastName" placeholder="Robinson" required value={formData.lastName} onChange={handleInputChange} disabled={isSubmitting}/>
                  </div>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" placeholder="m@example.com" required value={formData.email} onChange={handleInputChange} disabled={isSubmitting}/>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="password">Password</Label>
                  <Input id="password" type="password" required value={formData.password} onChange={handleInputChange} disabled={isSubmitting}/>
                </div>
            </div>

            <Separator />

            {/* Step 2: Role Selection */}
            <div className="grid gap-4">
                <h3 className="font-semibold text-xl flex items-center gap-2"><Mic className="h-5 w-5 icon-glow" /> Choose Your Role</h3>
                <RadioGroup defaultValue={formData.role} onValueChange={handleRoleChange} className="grid grid-cols-1 sm:grid-cols-3 gap-4" disabled={isSubmitting}>
                    <Label htmlFor="role-collector" className="flex flex-col items-center justify-center rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer">
                        <RadioGroupItem value="collector" id="role-collector" className="sr-only" />
                        <Disc className="mb-3 h-6 w-6" />
                        Collector / Investor
                    </Label>
                    <Label htmlFor="role-artist" className="flex flex-col items-center justify-center rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer">
                        <RadioGroupItem value="artist" id="role-artist" className="sr-only" />
                        <Music className="mb-3 h-6 w-6" />
                        Artist / Creator
                    </Label>
                    <Label htmlFor="role-fan" className="flex flex-col items-center justify-center rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer">
                        <RadioGroupItem value="fan" id="role-fan" className="sr-only" />
                        <User className="mb-3 h-6 w-6" />
                        Music Fan
                    </Label>
                </RadioGroup>
            </div>

            <Separator />

            {/* Step 3: Genre Preferences */}
             <div className="grid gap-4">
                <h3 className="font-semibold text-xl">What's Your Vibe?</h3>
                <p className="text-sm text-muted-foreground">Select your favorite genres to personalize your marketplace experience.</p>
                <div className="flex flex-wrap gap-2">
                    {genres.map(genre => {
                        const isChecked = formData.favoriteGenres.includes(genre);
                        return (
                            <Label key={genre} htmlFor={`genre-${genre}`} 
                                className={`rounded-full border px-3 py-1.5 text-sm hover:bg-accent hover:text-accent-foreground cursor-pointer transition-colors ${
                                    isChecked ? 'border-primary bg-primary text-primary-foreground' : ''
                                } ${isSubmitting ? 'cursor-not-allowed opacity-50' : ''}`}
                                onClick={() => !isSubmitting && handleGenreToggle(genre)}
                            >
                                <Checkbox id={`genre-${genre}`} checked={isChecked} className="sr-only" disabled={isSubmitting} />
                                {genre}
                            </Label>
                        )
                    })}
                </div>
            </div>

            <Separator />
            
            {/* Final Step: Agreement & Submit */}
            <div className="grid gap-6">
                 <div className="flex items-start space-x-3">
                    <Checkbox id="terms" checked={formData.terms} onCheckedChange={(checked) => !isSubmitting && setFormData(prev => ({...prev, terms: !!checked}))} disabled={isSubmitting} />
                    <div className="grid gap-1.5 leading-none">
                    <label
                        htmlFor="terms"
                        className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                    >
                        Accept terms and conditions
                    </label>
                    <p className="text-sm text-muted-foreground">
                        You agree to our <Link href="/terms-of-service" className="underline">Terms of Service</Link>, <Link href="/privacy-policy" className="underline">Privacy Policy</Link>, and acknowledge the risks outlined in our <Link href="/sec-compliance" className="underline">SEC Compliance</Link> statement.
                    </p>
                    </div>
                </div>

                <Button type="submit" size="lg" className="w-full animated-gradient-bg text-primary-foreground text-lg py-6" disabled={isSubmitting}>
                   {isSubmitting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : 'Create Account'}
                </Button>

                <Separator className="my-2 h-0.5" />

                <Button variant="outline" className="w-full" onClick={handleGoogleSignUp} type="button" disabled={isSubmitting}>
                  {isSubmitting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <svg className="mr-2 h-4 w-4" aria-hidden="true" focusable="false" data-prefix="fab" data-icon="google" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 488 512"><path fill="currentColor" d="M488 261.8C488 403.3 391.1 504 248 504 110.8 504 0 393.2 0 256S110.8 8 248 8c66.8 0 126 23.4 172.9 61.9l-76.3 64.5C308.6 102.3 280.9 92 248 92c-71 0-129.2 58.2-129.2 129.2s58.2 129.2 129.2 129.2c79.2 0 117.2-56.6 122.6-86.3H248v-85.3h236.1c2.3 12.7 3.9 26.9 3.9 41.4z"></path></svg>}
                  {isSubmitting ? 'Creating Account...' : 'Sign up with Google'}
                </Button>
            </div>

            <div className="mt-4 text-center text-sm">
              Already have an account?{" "}
              <Link href="/login" className="underline">
                Login
              </Link>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
