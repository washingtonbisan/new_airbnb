"use client";

import React from "react";
import useLocalStorage from "@/src/hooks/useLocalStorage";
import Button from "../shared/Button";
import { IoHeart, IoTrash, IoSearch } from "react-icons/io5";

interface SavedSearch {
  id: string;
  name: string;
  filters: any;
  createdAt: string;
  resultCount?: number;
}

const SavedSearches: React.FC = () => {
  const [savedSearches, setSavedSearches] = useLocalStorage<SavedSearch[]>(
    "savedSearches",
    [],
  );

  const handleDelete = (id: string) => {
    setSavedSearches(savedSearches.filter((search) => search.id !== id));
  };

  const handleApply = (filters: any) => {
    // In a real app, this would trigger a search with the saved filters
    console.log("Applying filters:", filters);
  };

  if (savedSearches.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="inline-block p-4 bg-gray-100 dark:bg-gray-800 rounded-full mb-4">
          <IoHeart size={32} className="text-gray-400" />
        </div>
        <h3 className="text-lg font-medium mb-2">No saved searches yet</h3>
        <p className="text-gray-500 mb-4">
          Save your favorite searches to quickly find properties later
        </p>
        <Button variant="outline" onClick={() => window.history.back()}>
          Start Exploring
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">Saved Searches</h2>

      <div className="grid gap-4">
        {savedSearches.map((search) => (
          <div
            key={search.id}
            className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4 hover:shadow-md transition-shadow"
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h3 className="font-medium mb-1">{search.name}</h3>
                <div className="flex flex-wrap gap-2 mb-2">
                  {Object.entries(search.filters).map(([key, value]) => {
                    if (!value) return null;
                    return (
                      <span
                        key={key}
                        className="text-xs bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded"
                      >
                        {key}:{" "}
                        {typeof value === "object"
                          ? JSON.stringify(value)
                          : String(value)}
                      </span>
                    );
                  })}
                </div>
                <p className="text-xs text-gray-500">
                  Saved on {new Date(search.createdAt).toLocaleDateString()}
                  {search.resultCount && ` · ${search.resultCount} results`}
                </p>
              </div>

              <div className="flex items-center gap-2 ml-4">
                <button
                  onClick={() => handleApply(search.filters)}
                  className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full"
                  title="Apply search"
                >
                  <IoSearch size={18} className="text-gray-600" />
                </button>
                <button
                  onClick={() => handleDelete(search.id)}
                  className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full"
                  title="Delete search"
                >
                  <IoTrash size={18} className="text-red-500" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SavedSearches;
