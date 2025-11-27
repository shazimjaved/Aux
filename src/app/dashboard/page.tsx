
"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useUser } from "@/firebase";
import { Loader2 } from "lucide-react";
import Cookies from 'js-cookie';

export default function Dashboard() {
  const { user, profile, loading } = useUser();
  const router = useRouter();

  useEffect(() => {
    if (loading) {
      return; // Wait until user and profile are loaded
    }

    if (!user) {
      router.push("/login"); // Not logged in, go to login
      return;
    }
    
    if (profile) {
      // Set cookies for middleware to use
      Cookies.set('auth-token', user.uid, { expires: 7 });
      Cookies.set('user-role', profile.role, { expires: 7 });

      // Redirect based on role
      if (profile.role === 'super-admin') {
          router.push('/admin');
          return;
      }
      
      switch (profile.role) {
        case "artist":
          router.push("/dashboard/artist");
          break;
        case "collector":
          router.push("/dashboard/collector");
          break;
        case "fan":
        default:
          router.push("/dashboard/fan");
          break;
      }
    } else if (!loading && user) {
        // Fallback for when profile might still be loading or doesn't exist for a regular user.
        // This can happen briefly between auth state change and profile fetch.
        // Defaulting to fan dashboard is a safe bet.
        router.push("/dashboard/fan");
    }

  }, [user, profile, loading, router]);

  // Show a loader while the logic determines where to go.
  return (
    <div className="flex h-[calc(100vh-10rem)] items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <Loader2 className="h-16 w-16 animate-spin text-primary" />
        <p className="text-muted-foreground">Directing you to your dashboard...</p>
      </div>
    </div>
  );
}
