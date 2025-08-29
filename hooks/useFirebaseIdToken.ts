import { useState, useEffect, useCallback } from 'react';
import { User } from 'firebase/auth';
import { auth } from '@/firebase';
import { useAuthStore } from '@/stores/AuthStore';

interface UseFirebaseIdTokenReturn {
  idToken: string | null;
  loading: boolean;
  error: string | null;
  refreshToken: () => Promise<void>;
}

export function useFirebaseIdToken(): UseFirebaseIdTokenReturn {
  const [idToken, setIdToken] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const { user, isAuthenticated } = useAuthStore();

  const getIdToken = useCallback(async (currentUser: User | null, forceRefresh: boolean = false) => {
    if (!currentUser) {
      setIdToken(null);
      setLoading(false);
      setError(null);
      return;
    }

    try {
      setLoading(true);
      setError(null);

      const token = await currentUser.getIdToken(forceRefresh);
      setIdToken(token);

      console.log('[useFirebaseIdToken] ID token retrieved successfully');
    } catch (err: any) {
      console.error('[useFirebaseIdToken] Error getting ID token:', err);
      setError(err.message || 'Failed to get ID token');
      setIdToken(null);
    } finally {
      setLoading(false);
    }
  }, []);

  const refreshToken = useCallback(async () => {
    const currentUser = auth.currentUser;
    await getIdToken(currentUser, true);
  }, [getIdToken]);

  useEffect(() => {
    // Get initial token when user changes
    if (isAuthenticated && user) {
      const currentUser = auth.currentUser;
      getIdToken(currentUser);
    } else {
      setIdToken(null);
      setLoading(false);
      setError(null);
    }
  }, [user, isAuthenticated, getIdToken]);

  useEffect(() => {
    // Set up token refresh listener
    const unsubscribe = auth.onIdTokenChanged(async (currentUser) => {
      console.log('[useFirebaseIdToken] Token changed, refreshing...');
      await getIdToken(currentUser);
    });

    return () => unsubscribe();
  }, [getIdToken]);

  return {
    idToken,
    loading,
    error,
    refreshToken,
  };
}
