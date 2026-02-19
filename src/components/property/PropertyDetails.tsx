"use client";

import React from "react";
import Image from "next/image";
import { Property } from "@/src/types";
// import { Property } from "@/types";
import { IoStar, IoBed, IoPeople, IoBoat, IoHome } from "react-icons/io5";

interface PropertyDetailsProps {
  property: Property;
}

const PropertyDetails: React.FC<PropertyDetailsProps> = ({ property }) => {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">
          {property.title}
        </h1>
        <div className="flex items-center gap-4 mt-2 text-sm">
          <div className="flex items-center gap-1">
            <IoStar className="text-yellow-400" />
            <span className="font-medium">{property.rating}</span>
          </div>
          <span className="text-gray-400">·</span>
          <span className="text-gray-600 dark:text-gray-300">
            {property.location}
          </span>
        </div>
      </div>

      {/* Host Info */}
      <div className="flex items-center gap-4 py-6 border-y border-gray-200 dark:border-gray-700">
        <div className="relative w-12 h-12 rounded-full overflow-hidden">
          <Image
            src={property.host.avatar}
            alt={property.host.name}
            fill
            className="object-cover"
          />
        </div>
        <div>
          <p className="font-medium">Hosted by {property.host.name}</p>
          <div className="flex items-center gap-2 text-sm text-gray-500">
            {(property.host as any).joinDate ? (
              <span>Joined {(property.host as any).joinDate}</span>
            ) : null}
            {property.host.isSuperhost && (
              <>
                <span>·</span>
                <span className="text-airbnb font-medium">Superhost</span>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Property Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="flex items-center gap-2">
          <IoPeople className="text-gray-600 dark:text-gray-400" size={20} />
          <div>
            <p className="text-sm text-gray-500">Guests</p>
            <p className="font-medium">{property.maxGuests}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <IoBed className="text-gray-600 dark:text-gray-400" size={20} />
          <div>
            <p className="text-sm text-gray-500">Bedrooms</p>
            <p className="font-medium">{property.bedrooms}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <IoBoat className="text-gray-600 dark:text-gray-400" size={20} />
          <div>
            <p className="text-sm text-gray-500">Bathrooms</p>
            <p className="font-medium">{property.bathrooms}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <IoHome className="text-gray-600 dark:text-gray-400" size={20} />
          <div>
            <p className="text-sm text-gray-500">Property type</p>
            <p className="font-medium">
              {(property as any).propertyType ?? (property as any).type ?? "—"}
            </p>
          </div>
        </div>
      </div>

      {/* Description */}
      <div>
        <h2 className="text-xl font-semibold mb-4">About this place</h2>
        <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
          {property.description}
        </p>
      </div>

      {/* Amenities */}
      <div>
        <h2 className="text-xl font-semibold mb-4">Amenities</h2>
        <div className="grid grid-cols-2 gap-3">
          {property.amenities.map((amenity) => (
            <div key={amenity} className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-airbnb" />
              <span className="text-gray-700 dark:text-gray-300">
                {amenity}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PropertyDetails;
