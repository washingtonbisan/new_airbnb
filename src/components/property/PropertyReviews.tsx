"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Review } from "@/src/types";
import { mockReviews } from "@/src/utils/mockData";
import Button from "../shared/Button";

import { IoStar } from "react-icons/io5";

interface PropertyReviewsProps {
  propertyId: string;
}

const PropertyReviews: React.FC<PropertyReviewsProps> = ({ propertyId }) => {
  const [showAll, setShowAll] = useState(false);
  const reviews = mockReviews.filter((r: any) => r.propertyId === propertyId);
  const displayedReviews = showAll ? reviews : reviews.slice(0, 6);

  const averageRating =
    reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length;

  const ratingCounts = reviews.reduce(
    (acc, r) => {
      acc[r.rating] = (acc[r.rating] || 0) + 1;
      return acc;
    },
    {} as Record<number, number>,
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <h2 className="text-xl font-semibold">Reviews</h2>
        <div className="flex items-center gap-1">
          <IoStar className="text-yellow-400" />
          <span className="font-medium">{averageRating.toFixed(2)}</span>
          <span className="text-gray-500">· {reviews.length} reviews</span>
        </div>
      </div>

      {/* Rating Breakdown */}
      <div className="space-y-2">
        {[5, 4, 3, 2, 1].map((rating) => (
          <div key={rating} className="flex items-center gap-3">
            <span className="text-sm w-8">{rating} stars</span>
            <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-airbnb"
                style={{
                  width: `${((ratingCounts[rating] || 0) / reviews.length) * 100}%`,
                }}
              />
            </div>
            <span className="text-sm text-gray-500 w-8">
              {ratingCounts[rating] || 0}
            </span>
          </div>
        ))}
      </div>

      {/* Reviews Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {displayedReviews.map((review) => (
          <div key={review.id} className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="relative w-10 h-10 rounded-full overflow-hidden">
                <Image
                  src={review.userAvatar}
                  alt={review.userName}
                  fill
                  className="object-cover"
                />
              </div>
              <div>
                <p className="font-medium">{review.userName}</p>
                <p className="text-sm text-gray-500">{review.date}</p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <IoStar
                  key={i}
                  className={
                    i < review.rating ? "text-yellow-400" : "text-gray-300"
                  }
                  size={16}
                />
              ))}
            </div>
            <p className="text-gray-600 dark:text-gray-300 line-clamp-3">
              {review.comment}
            </p>
          </div>
        ))}
      </div>

      {reviews.length > 6 && !showAll && (
        <Button
          variant="outline"
          onClick={() => setShowAll(true)}
          className="mt-4"
        >
          Show all {reviews.length} reviews
        </Button>
      )}
    </div>
  );
};

export default PropertyReviews;
