
'use client';

import {
  getAuth,
  signInWithPopup,
  GoogleAuthProvider,
  UserCredential,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword
} from 'firebase/auth';
import { getFirestore, doc, setDoc, Firestore } from 'firebase/firestore';
import { FirebaseError } from 'firebase/app';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';


const googleProvider = new GoogleAuthProvider();

/**
 * Signs in a user with Google.
 * @returns A promise that resolves with the user's credential.
 */
export async function signInWithGoogle(): Promise<UserCredential> {
  const auth = getAuth();
  try {
    const result = await signInWithPopup(auth, googleProvider);
    return result;
  } catch (error) {
    if (error instanceof FirebaseError) {
      console.error('Google sign-in error:', error.code, error.message);
    }
    throw error;
  }
}

/**
 * Signs up a user with Google. This is functionally the same as sign-in.
 * @returns A promise that resolves with the user's credential.
 */
export async function signUpWithGoogle(): Promise<UserCredential> {
    return signInWithGoogle();
}


/**
 * Signs in a user with email and password.
 * @param email The user's email.
 * @param password The user's password.
 * @returns A promise that resolves with the user's credential.
 */
export async function signInWithEmail(email: string, password: string): Promise<UserCredential> {
    const auth = getAuth();
    try {
        const result = await signInWithEmailAndPassword(auth, email, password);
        return result;
    } catch (error) {
        if (error instanceof FirebaseError) {
            console.error('Email sign-in error:', error.code, error.message);
        }
        throw error;
    }
}

/**
 * Creates a user profile document in Firestore.
 * @param userId The UID of the user.
 * @param data The profile data to save.
 */
export async function createUserProfile(userId: string, data: any): Promise<void> {
    const firestore = getFirestore();
    const userRef = doc(firestore, 'users', userId);

    try {
        await setDoc(userRef, data, { merge: true });
    } catch (error) {
        const permissionError = new FirestorePermissionError({
            path: userRef.path,
            operation: 'create',
            requestResourceData: data,
        });

        // Emit the rich error for the global listener
        errorEmitter.emit('permission-error', permissionError);

        // Also throw the original error to be caught by the calling function
        throw error;
    }
}
