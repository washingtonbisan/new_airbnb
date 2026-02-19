"use client";

import React, { memo } from "react";
import Image from "next/image";
import Link from "next/link";
import { Property } from "@/src/types";
import { useWishlist } from "@/src/context/WishlistContext";
import Button from "../shared/Button";
import { IoHeart, IoHeartOutline, IoStar } from "react-icons/io5";

interface PropertyCardProps {
  property: Property;
}

const PropertyCard: React.FC<PropertyCardProps> = memo(({ property }) => {
  const { isInWishlist, addToWishlist, removeFromWishlist } = useWishlist();
  const isFavorited = isInWishlist(property.id);

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (isFavorited) {
      removeFromWishlist(property.id);
    } else {
      addToWishlist(property);
    }
  };

  return (
    <Link href={`/property/${property.id}`}>
      <div className="group cursor-pointer">
        <div className="relative aspect-square overflow-hidden rounded-xl">
          <Image
            src={property.images[0]}
            alt={property.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          <button
            onClick={handleWishlistToggle}
            className="absolute top-3 right-3 p-2 rounded-full bg-white/70 hover:bg-white transition-colors"
          >
            {isFavorited ? (
              <IoHeart className="text-airbnb" size={24} />
            ) : (
              <IoHeart className="text-gray-600" size={24} />
            )}
          </button>
        </div>

        <div className="mt-2">
          <div className="flex justify-between items-start">
            <h3 className="font-semibold text-gray-900 truncate">
              {property.location}
            </h3>
            <div className="flex items-center gap-1">
              <IoStar className="text-yellow-400" size={16} />
              <span className="text-sm font-medium">{property.rating}</span>
            </div>
          </div>
          <p className="text-sm text-gray-500">{property.title}</p>
          <p className="text-sm text-gray-500">
            Hosted by {property.host.name}
          </p>
          <p className="mt-1">
            <span className="font-semibold">${property.price}</span>
            <span className="text-gray-500"> night</span>
          </p>
        </div>
      </div>
    </Link>
  );
});

PropertyCard.displayName = "PropertyCard";

export default PropertyCard;
