"use client";

import React, { useState, Suspense } from "react";

import { usePropertySearch } from "../hooks/usePropertySearch";
import SearchFilters from "../components/search/SearchFilters";
import SearchResults from "../components/search/SearchResults";
import SearchBar from "../components/Layout/SearchBar";
import Button from "../components/shared/Button";
import { IoOptions } from "react-icons/io5";
import LoadingSpinner from "../components/shared/LoadingSpinner";

// import { usePropertySearch } from '@/hooks/usePropertySearch';
// import SearchFilters from '@/components/search/SearchFilters';
// import SearchResults from '@/components/search/SearchResults';
// import SearchBar from '@/components/layout/SearchBar';
// import Button from '@/components/shared/Button';
// import { IoOptions } from 'react-icons/io5';
// import LoadingSpinner from '@/components/shared/LoadingSpinner';

export default function HomePage() {
  const [showFilters, setShowFilters] = useState(false);

  // Initialize with default values to prevent undefined
  //   const {
  //   filters,
  //   results,
  //   isLoading,
  //   stats: { totalResults = 0 } = {},
  //   updateFilters
  // } = usePropertySearch();pertySearch() || {};

  const {
    filters = { guests: 1, priceRange: [0, 1000] },
    results = [],
    isLoading = false,
    stats: { totalResults = 0 } = {},
    updateFilters,
  } = usePropertySearch() || {};

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Hero Section */}
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h1 className="text-4xl font-bold text-center mb-8">
            Find your perfect stay
          </h1>
          <Suspense fallback={<div>Loading search...</div>}>
            <SearchBar />
          </Suspense>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Filter Bar */}
        <div className="flex justify-between items-center mb-6">
          <Button
            variant="outline"
            onClick={() => setShowFilters(true)}
            className="flex items-center gap-2"
          >
            <IoOptions size={18} />
            Filters
          </Button>

          <div className="flex items-center gap-2">
            <select
              className="p-2 border border-gray-300 rounded-lg bg-white dark:bg-gray-800"
              onChange={(e) => {
                console.log("Sort by:", e.target.value);
              }}
            >
              <option value="recommended">Recommended</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>

        {/* Results */}
        {isLoading ? (
          <div className="flex justify-center items-center h-64">
            <LoadingSpinner size="lg" />
          </div>
        ) : (
          <SearchResults
            properties={results}
            isLoading={isLoading}
            totalCount={totalResults}
          />
        )}
      </div>

      {/* Filters Modal */}
      {showFilters && filters && updateFilters && (
        <SearchFilters
          filters={filters}
          onApplyFilters={updateFilters}
          onClose={() => setShowFilters(false)}
        />
      )}
    </div>
  );
}
