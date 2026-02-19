"use client";

import React from "react";
import { Property } from "@/src/types";
import PropertyCard from "../property/PropertyCard";
import LoadingSpinner from "../shared/LoadingSpinner";


interface SearchResultsProps {
  properties: Property[];
  isLoading: boolean;
  totalCount: number;
}

const SearchResults: React.FC<SearchResultsProps> = ({
  properties,
  isLoading,
  totalCount,
}) => {
  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (properties.length === 0) {
    return (
      <div className="text-center py-12">
        <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
          No properties found
        </h3>
        <p className="text-gray-500">
          Try adjusting your search filters to find more places.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <p className="text-sm text-gray-500">
        {totalCount} {totalCount === 1 ? "property" : "properties"} found
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {properties.map((property) => (
          <PropertyCard key={property.id} property={property} />
        ))}
      </div>
    </div>
  );
};

export default SearchResults;
