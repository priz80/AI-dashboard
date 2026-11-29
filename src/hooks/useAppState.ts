import { useState, useCallback } from "react";

export function useAppState() {
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  const startLoading = useCallback(() => {
    setIsLoading(true);
    setLoadError(null);
  }, []);

  const stopLoading = useCallback(() => {
    setIsLoading(false);
  }, []);

  const setError = useCallback((error: string | null) => {
    setLoadError(error);
    setIsLoading(false);
  }, []);

  const clearError = useCallback(() => {
    setLoadError(null);
  }, []);

  return {
    isLoading,
    loadError,
    startLoading,
    stopLoading,
    setError,
    clearError,
  };
}