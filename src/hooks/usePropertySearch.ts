import { useState, useEffect, useCallback, useMemo } from "react";

import { Property, SearchFilters } from "../types";
import { mockProperties } from "../utils/mockData";
import useDebounce from "./useDebounce";

export function usePropertySearch(initialFilters?: Partial<SearchFilters>) {
  const [filters, setFilters] = useState<SearchFilters>({
    guests: 1,
    priceRange: [0, 1000],
    ...initialFilters,
  });

  const [results, setResults] = useState<Property[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const debouncedFilters = useDebounce(filters, 300);

  const searchProperties = useCallback(async (searchFilters: SearchFilters) => {
    setIsLoading(true);
    setError(null);

    try {
      // Simulate API call with filtering
      await new Promise((resolve) => setTimeout(resolve, 500));

      let filtered = [...mockProperties];

      // Filter by guests
      if (searchFilters.guests) {
        filtered = filtered.filter((p) => p.maxGuests >= searchFilters.guests);
      }

      // Filter by price range
      if (searchFilters.priceRange) {
        const [min, max] = searchFilters.priceRange;
        filtered = filtered.filter((p) => p.price >= min && p.price <= max);
      }

      // Filter by location (simple string match for demo)
      if (searchFilters.location) {
        const locationLower = searchFilters.location.toLowerCase();
        filtered = filtered.filter((p) =>
          p.location.toLowerCase().includes(locationLower),
        );
      }

      setResults(filtered);
    } catch (err) {
      setError("Failed to search properties");
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    searchProperties(debouncedFilters);
  }, [debouncedFilters, searchProperties]);

  const updateFilters = useCallback((newFilters: Partial<SearchFilters>) => {
    setFilters((prev) => ({ ...prev, ...newFilters }));
  }, []);

  const clearFilters = useCallback(() => {
    setFilters({
      guests: 1,
      priceRange: [0, 1000],
    });
  }, []);

  const stats = useMemo(() => {
    return {
      totalResults: results.length,
      avgPrice:
        results.reduce((acc, p) => acc + p.price, 0) / results.length || 0,
      minPrice: Math.min(...results.map((p) => p.price), 0),
      maxPrice: Math.max(...results.map((p) => p.price), 0),
    };
  }, [results]);

  return {
    filters,
    results,
    isLoading,
    error,
    updateFilters,
    clearFilters,
    stats,
  };
}
