"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

import { Property } from "../types";
// import { Property } from "@/types";
// import useLocalStorage from "@/hooks/useLocalStorage";
import useLocalStorage from "../hooks/useLocalStorage";

interface WishlistContextType {
  wishlist: Property[];
  addToWishlist: (property: Property) => void;
  removeFromWishlist: (propertyId: string) => void;
  isInWishlist: (propertyId: string) => boolean;
}

const WishlistContext = createContext<WishlistContextType | undefined>(
  undefined,
);

export function WishlistProvider({ children }: { children: React.ReactNode }) {
  const [storedWishlist, setStoredWishlist] = useLocalStorage<Property[]>(
    "wishlist",
    [],
  );
  const [wishlist, setWishlist] = useState<Property[]>(storedWishlist);

  useEffect(() => {
    setStoredWishlist(wishlist);
  }, [wishlist, setStoredWishlist]);

  const addToWishlist = (property: Property) => {
    setWishlist((prev) => [...prev, property]);
  };

  const removeFromWishlist = (propertyId: string) => {
    setWishlist((prev) => prev.filter((p) => p.id !== propertyId));
  };

  const isInWishlist = (propertyId: string) => {
    return wishlist.some((p) => p.id === propertyId);
  };

  return (
    <WishlistContext.Provider
      value={{ wishlist, addToWishlist, removeFromWishlist, isInWishlist }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const context = useContext(WishlistContext);
  if (context === undefined) {
    throw new Error("useWishlist must be used within a WishlistProvider");
  }
  return context;
}
