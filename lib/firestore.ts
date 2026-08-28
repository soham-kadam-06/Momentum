import { db } from "./firebase";
import { doc, getDoc, setDoc, updateDoc, serverTimestamp } from "firebase/firestore";

export interface Task {
  id: string;
  name: string;
  category: "daily" | "weekly" | "monthly";
  completed: boolean;
  description: string;
  progress: number;
}

export interface TimelineBlock {
  hour: string;
  productive: number;
  focused: number;
  unproductive: number;
}

export interface AIInsights {
  dailyInsight: string;
  weeklyInsight: string;
  motivationQuote: string;
}

export interface UserDocData {
  profile: {
    uid: string;
    displayName: string | null;
    email: string | null;
    photoURL: string | null;
    lastLoginAt?: any;
    createdAt?: any;
  };
  tasks: Task[];
  habits: Record<string, boolean>;
  timeline: TimelineBlock[];
  timeStats: {
    productiveTime: number;
    focusedTime: number;
    unproductiveTime: number;
  };
  aiInsights?: AIInsights | null;
}

// Default initial tasks for new users
const DEFAULT_TASKS: Task[] = [
  { id: "1", name: "Daily Tracking", category: "daily", completed: true, description: "Log daily logs and metrics", progress: 100 },
  { id: "2", name: "Daily Planner Setup", category: "daily", completed: false, description: "Schedule tasks and focus blocks", progress: 40 },
  { id: "3", name: "Daily Enhancement", category: "daily", completed: true, description: "Review and refine algorithms", progress: 100 },
  { id: "4", name: "Weekly Tasks Review", category: "weekly", completed: false, description: "Analyze weekly metrics and focus metrics", progress: 60 },
  { id: "5", name: "Weekly Content Layout", category: "weekly", completed: true, description: "Publish dev journals and content blocks", progress: 100 },
  { id: "6", name: "Weekly Reflection", category: "weekly", completed: false, description: "Reflect on accomplishments", progress: 20 },
  { id: "7", name: "Monthly Planning Session", category: "monthly", completed: true, description: "Align milestone targets and strategies", progress: 100 },
  { id: "8", name: "Monthly Training Plan", category: "monthly", completed: false, description: "Complete advanced system modules", progress: 50 },
];

// Default daily timeline
const DEFAULT_TIMELINE: TimelineBlock[] = [
  { hour: "08:00", productive: 40, focused: 10, unproductive: 5 },
  { hour: "09:00", productive: 15, focused: 40, unproductive: 0 },
  { hour: "10:00", productive: 30, focused: 20, unproductive: 10 },
  { hour: "11:00", productive: 10, focused: 45, unproductive: 0 },
  { hour: "12:00", productive: 50, focused: 0, unproductive: 5 },
  { hour: "13:00", productive: 20, focused: 20, unproductive: 15 },
  { hour: "14:00", productive: 45, focused: 10, unproductive: 0 },
  { hour: "15:00", productive: 10, focused: 50, unproductive: 0 },
  { hour: "16:00", productive: 35, focused: 15, unproductive: 5 },
  { hour: "17:00", productive: 30, focused: 25, unproductive: 0 },
];

/**
 * Fetch a user's document from the `users` collection in Firestore.
 */
export async function getUserData(uid: string): Promise<UserDocData | null> {
  if (!db) return null;
  try {
    const userRef = doc(db, "users", uid);
    const snap = await getDoc(userRef);
    if (snap.exists()) {
      return snap.data() as UserDocData;
    }
    return null;
  } catch (error) {
    console.error("Error fetching user data from Firestore:", error);
    return null;
  }
}

/**
 * Initialize a new user document or update profile metadata on login.
 */
export async function syncUserProfile(profile: {
  uid: string;
  displayName: string | null;
  email: string | null;
  photoURL: string | null;
}): Promise<UserDocData | null> {
  if (!db) return null;
  try {
    const userRef = doc(db, "users", profile.uid);
    const snap = await getDoc(userRef);

    if (!snap.exists()) {
      const initialData: UserDocData = {
        profile: {
          ...profile,
          createdAt: serverTimestamp(),
          lastLoginAt: serverTimestamp(),
        },
        tasks: DEFAULT_TASKS,
        habits: {},
        timeline: DEFAULT_TIMELINE,
        timeStats: {
          productiveTime: 465,
          focusedTime: 130,
          unproductiveTime: 30,
        },
        aiInsights: null,
      };
      await setDoc(userRef, initialData);
      return initialData;
    } else {
      // Update lastLoginAt and latest profile details
      await updateDoc(userRef, {
        "profile.displayName": profile.displayName,
        "profile.email": profile.email,
        "profile.photoURL": profile.photoURL,
        "profile.lastLoginAt": serverTimestamp(),
      });
      return snap.data() as UserDocData;
    }
  } catch (error) {
    console.error("Error syncing user profile with Firestore:", error);
    return null;
  }
}

/**
 * Update partial fields in the user's document.
 */
export async function updateUserFields(uid: string, fields: Partial<UserDocData>) {
  if (!db) return;
  try {
    const userRef = doc(db, "users", uid);
    await setDoc(userRef, fields, { merge: true });
  } catch (error) {
    console.error("Error updating user document in Firestore:", error);
  }
}
