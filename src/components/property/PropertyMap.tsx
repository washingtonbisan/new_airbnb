"use client";

import React, { useEffect, useRef } from "react";
import { Property } from "@/src/types";

// import { Property } from "@/types";

interface PropertyMapProps {
  property: Property;
}

// Simple map placeholder since we don't want to include heavy map libraries
const PropertyMap: React.FC<PropertyMapProps> = ({ property }) => {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">Location</h2>
      <div className="bg-gray-200 dark:bg-gray-700 rounded-xl overflow-hidden aspect-video relative">
        {/* Map Placeholder */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <p className="text-gray-600 dark:text-gray-300 mb-2">
              📍 {property.location}
            </p>
            <p className="text-sm text-gray-500">
              {property.lat?.toFixed(4)}, {property.lng?.toFixed(4)}
            </p>
          </div>
        </div>

        {/* Decorative grid lines */}
        <div className="absolute inset-0 grid grid-cols-3 grid-rows-3">
          {[...Array(9)].map((_, i) => (
            <div key={i} className="border border-gray-300/30" />
          ))}
        </div>
      </div>
    </div>
  );
};

export default PropertyMap;
