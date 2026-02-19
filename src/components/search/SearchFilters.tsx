"use client";

import React, { useState } from "react";

import { SearchFilters as Filters } from "@/src/types";
import Button from "../shared/Button";
import { IoClose } from "react-icons/io5";

interface SearchFiltersProps {
  filters: Filters;
  onApplyFilters: (filters: Filters) => void;
  onClose: () => void;
}

const SearchFilters: React.FC<SearchFiltersProps> = ({
  filters,
  onApplyFilters,
  onClose,
}) => {
  const [localFilters, setLocalFilters] = useState<
    Filters & { bedrooms?: number; beds?: number; guests?: number }
  >(filters);

  const propertyTypes = ["House", "Apartment", "Cabin", "Villa", "Condo"];
  const amenities = [
    "WiFi",
    "Kitchen",
    "Pool",
    "Parking",
    "AC",
    "Heating",
    "Washer",
    "Dryer",
  ];

  const handlePriceChange = (type: "min" | "max", value: number) => {
    setLocalFilters((prev) => ({
      ...prev,
      priceRange:
        type === "min"
          ? [value, prev.priceRange[1]]
          : [prev.priceRange[0], value],
    }));
  };

  const handleApply = () => {
    onApplyFilters(localFilters);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center">
      <div className="bg-white dark:bg-gray-800 rounded-xl w-full max-w-2xl max-h-[90vh] overflow-hidden">
        <div className="p-6 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center">
          <h2 className="text-xl font-semibold">Filters</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full"
          >
            <IoClose size={24} />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-6">
          {/* Price Range */}
          <div>
            <h3 className="font-medium mb-4">Price range</h3>
            <div className="flex items-center gap-4">
              <div>
                <label className="text-sm text-gray-500">Min</label>
                <input
                  type="number"
                  value={localFilters.priceRange[0]}
                  onChange={(e) =>
                    handlePriceChange("min", Number(e.target.value))
                  }
                  className="w-full p-2 border border-gray-300 rounded-lg mt-1"
                  min={0}
                />
              </div>
              <div>
                <label className="text-sm text-gray-500">Max</label>
                <input
                  type="number"
                  value={localFilters.priceRange[1]}
                  onChange={(e) =>
                    handlePriceChange("max", Number(e.target.value))
                  }
                  className="w-full p-2 border border-gray-300 rounded-lg mt-1"
                  min={localFilters.priceRange[0]}
                />
              </div>
            </div>
          </div>

          {/* Property Type */}
          <div>
            <h3 className="font-medium mb-4">Property type</h3>
            <div className="grid grid-cols-2 gap-2">
              {propertyTypes.map((type) => (
                <label key={type} className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={localFilters.propertyType?.includes(type) || false}
                    onChange={(e) => {
                      const newTypes = e.target.checked
                        ? [...(localFilters.propertyType || []), type]
                        : (localFilters.propertyType || []).filter(
                            (t) => t !== type,
                          );
                      setLocalFilters({
                        ...localFilters,
                        propertyType: newTypes,
                      });
                    }}
                    className="rounded text-airbnb"
                  />
                  {type}
                </label>
              ))}
            </div>
          </div>

          {/* Bedrooms & Beds */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <h3 className="font-medium mb-2">Bedrooms</h3>
              <input
                type="number"
                value={localFilters.bedrooms || ""}
                onChange={(e) =>
                  setLocalFilters({
                    ...localFilters,
                    bedrooms: Number(e.target.value) || undefined,
                  })
                }
                className="w-full p-2 border border-gray-300 rounded-lg"
                min={0}
                placeholder="Any"
              />
            </div>
            <div>
              <h3 className="font-medium mb-2">Beds</h3>
              <input
                type="number"
                value={localFilters.beds || ""}
                onChange={(e) =>
                  setLocalFilters({
                    ...localFilters,
                    beds: Number(e.target.value) || undefined,
                  })
                }
                className="w-full p-2 border border-gray-300 rounded-lg"
                min={0}
                placeholder="Any"
              />
            </div>
          </div>

          {/* Amenities */}
          <div>
            <h3 className="font-medium mb-4">Amenities</h3>
            <div className="grid grid-cols-2 gap-2">
              {amenities.map((amenity) => (
                <label key={amenity} className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={localFilters.amenities?.includes(amenity) || false}
                    onChange={(e) => {
                      const newAmenities = e.target.checked
                        ? [...(localFilters.amenities || []), amenity]
                        : (localFilters.amenities || []).filter(
                            (a) => a !== amenity,
                          );
                      setLocalFilters({
                        ...localFilters,
                        amenities: newAmenities,
                      });
                    }}
                    className="rounded text-airbnb"
                  />
                  {amenity}
                </label>
              ))}
            </div>
          </div>

          {/* Guests */}
          <div>
            <h3 className="font-medium mb-2">Guests</h3>
            <input
              type="number"
              value={localFilters.guests}
              onChange={(e) =>
                setLocalFilters({
                  ...localFilters,
                  guests: Number(e.target.value),
                })
              }
              className="w-full p-2 border border-gray-300 rounded-lg"
              min={1}
              max={16}
            />
          </div>
        </div>

        <div className="p-6 border-t border-gray-200 dark:border-gray-700 flex justify-end gap-3">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleApply}>Apply Filters</Button>
        </div>
      </div>
    </div>
  );
};

export default SearchFilters;
