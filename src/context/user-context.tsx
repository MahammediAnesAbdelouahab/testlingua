'use client';

import { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import type { User as AuthUser } from 'firebase/auth';
import type { User as AppUser } from '@/lib/types';
import { useAuth as useFirebaseAuth, useUser as useFirebaseUser, useFirestore, useDoc, useMemoFirebase } from '@/firebase';
import { doc } from 'firebase/firestore';

interface UserContextType {
  user: AuthUser | null;
  userData: AppUser | null;
  isUserLoading: boolean;
  setUser: (user: AppUser) => void; 
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export function UserProvider({ children }: { children: ReactNode }) {
  const { user: authUser, isUserLoading: isAuthLoading } = useFirebaseUser();
  const firestore = useFirestore();
  
  const userDocRef = useMemoFirebase(() => 
    authUser ? doc(firestore, 'users', authUser.uid) : null
  , [firestore, authUser]);

  const { data: userDataFromHook, isLoading: isDataLoading } = useDoc<AppUser>(userDocRef);

  const [currentUserData, setCurrentUserData] = useState<AppUser | null>(null);

  useEffect(() => {
    if (userDataFromHook) {
      // Firebase Timestamps need to be converted to JS Dates
      const formattedData = {
          ...userDataFromHook,
          createdAt: userDataFromHook.createdAt?.toDate ? userDataFromHook.createdAt.toDate() : new Date(),
          lastActiveAt: userDataFromHook.lastActiveAt?.toDate ? userDataFromHook.lastActiveAt.toDate() : new Date(),
      };
      setCurrentUserData(formattedData as AppUser);
    } else {
        setCurrentUserData(null);
    }
  }, [userDataFromHook]);


  // This function is kept for compatibility but might need re-evaluation
  // on how it interacts with Firestore-backed data.
  const setUser = (appUser: AppUser) => {
    setCurrentUserData(appUser);
  };
  
  const isUserLoading = isAuthLoading || isDataLoading;

  return (
    <UserContext.Provider value={{ user: authUser, userData: currentUserData, isUserLoading, setUser }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
}

// Export the auth hook directly from here for convenience
export const useAuth = useFirebaseAuth;

    