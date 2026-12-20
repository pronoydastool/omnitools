import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import {
  auth,
  db,
  googleProvider,
  signInWithPopup,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  sendPasswordResetEmail,
  updateProfile,
  onAuthStateChanged,
  doc,
  getDoc,
  setDoc,
  updateDoc,
  serverTimestamp,
  type User
} from '../lib/firebase';

export interface UserProfile {
  id: string;
  email: string | null;
  displayName: string | null;
  photoURL: string | null;
  createdAt?: string;
  lastLoginAt?: string;
  updatedAt?: string;
  themePreference?: string;
  unitPreference?: string;
}

interface AuthContextType {
  user: User | null;
  profile: UserProfile | null;
  loading: boolean;
  authActionLoading: boolean;
  error: string | null;
  clearError: () => void;
  signInWithEmail: (email: string, password: string) => Promise<void>;
  signUpWithEmail: (email: string, password: string, displayName: string) => Promise<void>;
  signInWithGoogle: () => Promise<void>;
  sendPasswordReset: (email: string) => Promise<void>;
  updateUserProfileData: (displayName: string, photoURL?: string) => Promise<void>;
  signOutUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

function mapAuthErrorMessage(errorCode: string, defaultMessage?: string): string {
  switch (errorCode) {
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
      return 'Incorrect email or password. Please check your credentials and try again.';
    case 'auth/email-already-in-use':
      return 'An account with this email address already exists. Please sign in instead.';
    case 'auth/weak-password':
      return 'Password should be at least 6 characters long.';
    case 'auth/invalid-email':
      return 'Please enter a valid email address.';
    case 'auth/popup-closed-by-user':
      return 'Google sign-in was cancelled.';
    case 'auth/popup-blocked':
      return 'Google sign-in popup was blocked by your browser. Please allow popups and try again.';
    case 'auth/too-many-requests':
      return 'Too many failed attempts. Please try again in a few minutes or reset your password.';
    case 'auth/network-request-failed':
      return 'Network error. Please check your internet connection.';
    case 'auth/user-disabled':
      return 'This account has been disabled. Please contact support.';
    default:
      return defaultMessage || 'An unexpected authentication error occurred. Please try again.';
  }
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [authActionLoading, setAuthActionLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const clearError = useCallback(() => setError(null), []);

  // Sync profile document in Firestore
  const syncUserProfile = useCallback(async (firebaseUser: User, isNewUser = false) => {
    try {
      const userRef = doc(db, 'users', firebaseUser.uid);
      const userSnap = await getDoc(userRef);

      const now = new Date().toISOString();

      if (userSnap.exists()) {
        const data = userSnap.data() as UserProfile;
        // Update last login
        try {
          await updateDoc(userRef, {
            lastLoginAt: now,
            email: firebaseUser.email,
            displayName: firebaseUser.displayName || data.displayName,
            photoURL: firebaseUser.photoURL || data.photoURL
          });
        } catch {
          // ignore transient update issue
        }
        setProfile({
          ...data,
          lastLoginAt: now,
          email: firebaseUser.email,
          displayName: firebaseUser.displayName || data.displayName,
          photoURL: firebaseUser.photoURL || data.photoURL
        });
      } else {
        const newProfile: UserProfile = {
          id: firebaseUser.uid,
          email: firebaseUser.email,
          displayName: firebaseUser.displayName || (firebaseUser.email ? firebaseUser.email.split('@')[0] : 'User'),
          photoURL: firebaseUser.photoURL || null,
          createdAt: now,
          lastLoginAt: now,
          updatedAt: now
        };
        await setDoc(userRef, {
          ...newProfile,
          serverCreated: serverTimestamp()
        });
        setProfile(newProfile);
      }
    } catch (err) {
      console.warn('Firestore profile sync warning:', err);
      // Fallback local profile if offline or rule limitation
      setProfile({
        id: firebaseUser.uid,
        email: firebaseUser.email,
        displayName: firebaseUser.displayName || (firebaseUser.email ? firebaseUser.email.split('@')[0] : 'User'),
        photoURL: firebaseUser.photoURL || null
      });
    }
  }, []);

  // Listen to Auth State
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        await syncUserProfile(currentUser);
      } else {
        setProfile(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, [syncUserProfile]);

  // Sign In with Email & Password
  const signInWithEmail = useCallback(async (email: string, password: string) => {
    setError(null);
    setAuthActionLoading(true);
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email.trim(), password);
      await syncUserProfile(userCredential.user);
    } catch (err: any) {
      const msg = mapAuthErrorMessage(err?.code, err?.message);
      setError(msg);
      throw new Error(msg);
    } finally {
      setAuthActionLoading(false);
    }
  }, [syncUserProfile]);

  // Sign Up with Email & Password
  const signUpWithEmail = useCallback(async (email: string, password: string, displayName: string) => {
    setError(null);
    setAuthActionLoading(true);
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email.trim(), password);
      
      if (displayName.trim()) {
        await updateProfile(userCredential.user, {
          displayName: displayName.trim()
        });
      }
      
      await syncUserProfile(userCredential.user, true);
    } catch (err: any) {
      const msg = mapAuthErrorMessage(err?.code, err?.message);
      setError(msg);
      throw new Error(msg);
    } finally {
      setAuthActionLoading(false);
    }
  }, [syncUserProfile]);

  // Sign In with Google
  const signInWithGoogle = useCallback(async () => {
    setError(null);
    setAuthActionLoading(true);
    try {
      const result = await signInWithPopup(auth, googleProvider);
      await syncUserProfile(result.user);
    } catch (err: any) {
      const msg = mapAuthErrorMessage(err?.code, err?.message);
      setError(msg);
      throw new Error(msg);
    } finally {
      setAuthActionLoading(false);
    }
  }, [syncUserProfile]);

  // Password Reset Email
  const sendPasswordReset = useCallback(async (email: string) => {
    setError(null);
    setAuthActionLoading(true);
    try {
      await sendPasswordResetEmail(auth, email.trim());
    } catch (err: any) {
      const msg = mapAuthErrorMessage(err?.code, err?.message);
      setError(msg);
      throw new Error(msg);
    } finally {
      setAuthActionLoading(false);
    }
  }, []);

  // Update Profile Name / Avatar
  const updateUserProfileData = useCallback(async (displayName: string, photoURL?: string) => {
    if (!auth.currentUser) throw new Error('Not authenticated');
    setError(null);
    setAuthActionLoading(true);
    try {
      await updateProfile(auth.currentUser, {
        displayName: displayName.trim(),
        photoURL: photoURL || auth.currentUser.photoURL
      });
      
      const userRef = doc(db, 'users', auth.currentUser.uid);
      const now = new Date().toISOString();
      await updateDoc(userRef, {
        displayName: displayName.trim(),
        ...(photoURL ? { photoURL } : {}),
        updatedAt: now
      });

      setProfile(prev => prev ? {
        ...prev,
        displayName: displayName.trim(),
        ...(photoURL ? { photoURL } : {}),
        updatedAt: now
      } : null);
    } catch (err: any) {
      const msg = err?.message || 'Failed to update profile';
      setError(msg);
      throw new Error(msg);
    } finally {
      setAuthActionLoading(false);
    }
  }, []);

  // Sign Out
  const signOutUser = useCallback(async () => {
    setError(null);
    setAuthActionLoading(true);
    try {
      await signOut(auth);
      setProfile(null);
    } catch (err: any) {
      const msg = mapAuthErrorMessage(err?.code, err?.message);
      setError(msg);
      throw new Error(msg);
    } finally {
      setAuthActionLoading(false);
    }
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        profile,
        loading,
        authActionLoading,
        error,
        clearError,
        signInWithEmail,
        signUpWithEmail,
        signInWithGoogle,
        sendPasswordReset,
        updateUserProfileData,
        signOutUser
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
