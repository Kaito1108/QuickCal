import { useState, useEffect, useCallback } from 'react';
import {
  initGoogleApi,
  signIn as googleSignIn,
  signOut as googleSignOut,
  isConfigured,
  isReady,
} from '../lib/googleApi';

interface UseGoogleAuthReturn {
  isSignedIn: boolean;
  isLoading: boolean;
  isConfigured: boolean;
  error: string | null;
  signIn: () => Promise<void>;
  signOut: () => void;
}

export function useGoogleAuth(): UseGoogleAuthReturn {
  const [isSignedIn, setIsSignedIn] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [configured] = useState(isConfigured());

  useEffect(() => {
    if (!configured) {
      setIsLoading(false);
      return;
    }

    initGoogleApi()
      .then((wasSignedIn) => {
        setIsSignedIn(wasSignedIn);
        setIsLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setIsLoading(false);
      });
  }, [configured]);

  const signIn = useCallback(async () => {
    if (!isReady()) {
      setError('Google API not ready');
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      await googleSignIn();
      setIsSignedIn(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Sign in failed');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const signOut = useCallback(() => {
    googleSignOut();
    setIsSignedIn(false);
  }, []);

  return {
    isSignedIn,
    isLoading,
    isConfigured: configured,
    error,
    signIn,
    signOut,
  };
}
