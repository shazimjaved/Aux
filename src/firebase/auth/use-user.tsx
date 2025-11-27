
'use client';
import { useEffect, useState, useCallback } from 'react';
import { onAuthStateChanged, User } from 'firebase/auth';
import { doc, getDoc, DocumentData } from 'firebase/firestore';
import { useAuth, useFirestore } from '@/firebase/provider';
import type { UserProfile } from '@/firebase/types';

interface UserHookResult { 
  user: User | null;
  profile: UserProfile | null;
  loading: boolean;
}

export function useUser(): UserHookResult {
  const auth = useAuth();
  const firestore = useFirestore();
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchProfile = useCallback(async (userAuth: User) => {
    if (!firestore) {
      setLoading(false);
      return;
    }
    
    setLoading(true);

    if (userAuth.email === 'support@vndrmusic.com') {
      setProfile({ 
          role: 'super-admin', 
          firstName: 'AUDEX', 
          lastName: 'Support', 
          uid: userAuth.uid,
          email: userAuth.email,
          favoriteGenres: [], 
          notificationSettings: {} as any 
      });
      setLoading(false);
      return;
    }

    try {
        const profileRef = doc(firestore, 'users', userAuth.uid);
        const docSnap = await getDoc(profileRef);
        if (docSnap.exists()) {
            setProfile({ ...(docSnap.data() as UserProfile), uid: docSnap.id });
        } else {
            setProfile(null);
        }
    } catch (error) {
        console.error('Error fetching user profile:', error);
        setProfile(null);
    } finally {
        setLoading(false);
    }
  }, [firestore]);

  useEffect(() => {
    if (!auth) {
      setLoading(false);
      return;
    }

    const unsubscribeAuth = onAuthStateChanged(auth, (userAuth) => {
      setUser(userAuth);
      if (userAuth) {
        fetchProfile(userAuth);
      } else {
        setProfile(null);
        setLoading(false);
      }
    });

    return () => unsubscribeAuth();
  }, [auth, fetchProfile]);

  return { user, profile, loading };
}
