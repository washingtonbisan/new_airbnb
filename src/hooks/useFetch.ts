"use client";

import { useState, useEffect, useCallback } from "react";

interface FetchState<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}

interface FetchOptions extends RequestInit {
  immediate?: boolean;
}

export function useFetch<T = any>(url: string, options: FetchOptions = {}) {
  const { immediate = true, ...fetchOptions } = options;

  const [state, setState] = useState<FetchState<T>>({
    data: null,
    loading: immediate,
    error: null,
  });

  const execute = useCallback(
    async (overrideUrl?: string, overrideOptions?: RequestInit) => {
      setState((prev) => ({ ...prev, loading: true, error: null }));

      try {
        const response = await fetch(overrideUrl || url, {
          ...fetchOptions,
          ...overrideOptions,
          headers: {
            "Content-Type": "application/json",
            ...fetchOptions.headers,
            ...overrideOptions?.headers,
          },
        });

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        setState({ data, loading: false, error: null });
        return data;
      } catch (error) {
        const errorMessage =
          error instanceof Error ? error.message : "An error occurred";
        setState({ data: null, loading: false, error: errorMessage });
        throw error;
      }
    },
    [url, fetchOptions],
  );

  useEffect(() => {
    if (immediate) {
      execute();
    }
  }, [execute, immediate]);

  return {
    ...state,
    execute,
    refetch: () => execute(),
  };
}

export default useFetch;
