"use client";

import React from "react";
// import { Property } from "@/types";
import { Property } from "@/src/types";

interface MapViewProps {
  properties: Property[];
  center?: { lat: number; lng: number };
  zoom?: number;
}

const MapView: React.FC<MapViewProps> = ({ properties, center, zoom = 10 }) => {
  // This is a simplified map placeholder
  // In a real app, you'd integrate with Google Maps or Mapbox

  const defaultCenter = { lat: 40.7128, lng: -74.006 };
  const mapCenter = center || defaultCenter;

  return (
    <div className="relative w-full h-full min-h-[500px] bg-gray-100 dark:bg-gray-800 rounded-xl overflow-hidden">
      {/* Map Placeholder with Grid */}
      <div className="absolute inset-0">
        <div className="relative w-full h-full">
          {/* Grid lines */}
          <div className="absolute inset-0 grid grid-cols-6 grid-rows-6">
            {[...Array(36)].map((_, i) => (
              <div key={i} className="border border-gray-300/30" />
            ))}
          </div>

          {/* Center marker */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
            <div className="w-6 h-6 bg-airbnb rounded-full border-4 border-white shadow-lg animate-pulse" />
          </div>

          {/* Property markers */}
          {properties.map((property) => (
            <div
              key={property.id}
              className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer group"
              style={{
                top: `${((property.lat || mapCenter.lat) - 35) * 100}%`,
                left: `${((property.lng || mapCenter.lng) + 100) * 50}%`,
              }}
            >
              <div className="relative">
                <div className="w-8 h-8 bg-white rounded-full border-2 border-airbnb shadow-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                  <span className="text-xs font-bold text-airbnb">
                    ${property.price}
                  </span>
                </div>

                {/* Tooltip on hover */}
                <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 hidden group-hover:block w-48 bg-white rounded-lg shadow-xl p-2 z-10">
                  <p className="font-medium text-sm truncate">
                    {property.title}
                  </p>
                  <p className="text-xs text-gray-500">{property.location}</p>
                  <div className="flex items-center gap-1 mt-1">
                    <span className="text-yellow-400">★</span>
                    <span className="text-xs">{property.rating}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}

          {/* Map info overlay */}
          <div className="absolute bottom-4 left-4 bg-white dark:bg-gray-800 rounded-lg shadow-lg p-3">
            <p className="text-sm font-medium">
              {properties.length} properties found
            </p>
            <p className="text-xs text-gray-500">
              Center: {mapCenter.lat.toFixed(4)}, {mapCenter.lng.toFixed(4)}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MapView;
