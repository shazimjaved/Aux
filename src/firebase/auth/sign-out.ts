'use client';
import { getAuth, signOut as firebaseSignOut } from 'firebase/auth';
import { FirebaseError } from 'firebase/app';

/**
 * Signs out the current user.
 * @returns A promise that resolves when sign-out is complete.
 */
export async function signOut(): Promise<void> {
  try {
    const auth = getAuth();
    await firebaseSignOut(auth);
  } catch (error) {
    // It's generally safe to catch and log sign-out errors,
    // as they rarely impact the user experience.
    if (error instanceof FirebaseError) {
      console.error('Firebase sign-out error:', error.code, error.message);
    } else {
      console.error('An unexpected error occurred during sign-out:', error);
    }
  }
}
