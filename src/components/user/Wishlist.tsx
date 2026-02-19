"use client";

import React from "react";
import Link from "next/link";
import { useWishlist } from "@/src/context/WishlistContext";
import PropertyCard from "../property/PropertyCard";
import Button from "../shared/Button";

import { IoHeart } from "react-icons/io5";

const Wishlist: React.FC = () => {
  const { wishlist } = useWishlist();

  if (wishlist.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="inline-block p-4 bg-gray-100 dark:bg-gray-800 rounded-full mb-4">
          <IoHeart size={32} className="text-gray-400" />
        </div>
        <h2 className="text-2xl font-bold mb-2">Your wishlist is empty</h2>
        <p className="text-gray-500 mb-6">
          Save your favorite properties to easily find them later
        </p>
        <Link href="/">
          <Button variant="primary">Start Exploring</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold">Your Wishlist</h1>
          <p className="text-gray-500">{wishlist.length} saved properties</p>
        </div>
        {/* <Button variant="outline" onClick={clearWishlist}>
          Clear All
        </Button> */}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {wishlist.map((property) => (
          <PropertyCard key={property.id} property={property} />
        ))}
      </div>
    </div>
  );
};

export default Wishlist;
