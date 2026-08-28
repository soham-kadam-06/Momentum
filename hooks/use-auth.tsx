"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { auth, isFirebaseConfigured } from "@/lib/firebase";
import { 
  GoogleAuthProvider, 
  signInWithPopup, 
  signOut as firebaseSignOut, 
  onAuthStateChanged,
  User as FirebaseUser
} from "firebase/auth";
import { useRouter } from "next/navigation";

// Define our Auth User properties
interface AuthUser {
  uid: string;
  displayName: string | null;
  email: string | null;
  photoURL: string | null;
}

interface AuthContextType {
  user: AuthUser | null;
  loading: boolean;
  isFirebaseSetup: boolean;
  loginWithGoogle: () => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    // If Firebase Auth is setup, use real auth state listener
    if (isFirebaseConfigured && auth) {
      const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
        if (firebaseUser) {
          setUser({
            uid: firebaseUser.uid,
            displayName: firebaseUser.displayName,
            email: firebaseUser.email,
            photoURL: firebaseUser.photoURL,
          });
        } else {
          setUser(null);
        }
        setLoading(false);
      });
      return () => unsubscribe();
    } else {
      // Fallback: Read mock session from localStorage
      const mockSession = localStorage.getItem("momentum_mock_user");
      if (mockSession) {
        setUser(JSON.parse(mockSession));
      }
      setLoading(false);
    }
  }, []);

  const loginWithGoogle = async () => {
    setLoading(true);
    if (isFirebaseConfigured && auth) {
      try {
        const provider = new GoogleAuthProvider();
        const result = await signInWithPopup(auth, provider);
        if (result.user) {
          setUser({
            uid: result.user.uid,
            displayName: result.user.displayName,
            email: result.user.email,
            photoURL: result.user.photoURL,
          });
          router.push("/dashboard");
        }
      } catch (error) {
        console.error("Google sign-in failed:", error);
      } finally {
        setLoading(false);
      }
    } else {
      // Mock log in simulation
      setTimeout(() => {
        const mockUser: AuthUser = {
          uid: "mock_user_123",
          displayName: "Developer Guest",
          email: "guest@momentum.io",
          photoURL: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=256&h=256",
        };
        setUser(mockUser);
        localStorage.setItem("momentum_mock_user", JSON.stringify(mockUser));
        setLoading(false);
        router.push("/dashboard");
      }, 800);
    }
  };

  const logout = async () => {
    setLoading(true);
    if (isFirebaseConfigured && auth) {
      try {
        await firebaseSignOut(auth);
        setUser(null);
        router.push("/login");
      } catch (error) {
        console.error("Logout failed:", error);
      } finally {
        setLoading(false);
      }
    } else {
      // Clear mock session
      setUser(null);
      localStorage.removeItem("momentum_mock_user");
      setLoading(false);
      router.push("/login");
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, isFirebaseSetup: isFirebaseConfigured, loginWithGoogle, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
