"use client";

import React, { useState } from "react";
import Button from "../shared/Button";
import { useToast } from "@/src/context/ToastContext";
import { IoStar } from "react-icons/io5";

interface ReviewSystemProps {
  propertyId: string;
  bookingId?: string;
  onReviewSubmitted?: () => void;
}

const ReviewSystem: React.FC<ReviewSystemProps> = ({
  propertyId,
  bookingId,
  onReviewSubmitted,
}) => {
  const { showToast } = useToast();
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [comment, setComment] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (rating === 0) {
      showToast("Please select a rating", "error");
      return;
    }

    if (comment.trim().length < 10) {
      showToast(
        "Please write a more detailed review (minimum 10 characters)",
        "error",
      );
      return;
    }

    setIsSubmitting(true);
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500));

      showToast("Review submitted successfully!", "success");
      setRating(0);
      setComment("");
      onReviewSubmitted?.();
    } catch (error) {
      showToast("Failed to submit review", "error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 space-y-6">
      <h3 className="text-lg font-semibold">Write a Review</h3>

      {/* Rating Stars */}
      <div>
        <label className="block text-sm font-medium mb-2">Rating</label>
        <div className="flex gap-1">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              type="button"
              onClick={() => setRating(star)}
              onMouseEnter={() => setHoverRating(star)}
              onMouseLeave={() => setHoverRating(0)}
              className="p-1 hover:scale-110 transition-transform"
            >
              <IoStar
                size={32}
                className={`
                  ${
                    star <= (hoverRating || rating)
                      ? "text-yellow-400 fill-current"
                      : "text-gray-300"
                  }
                `}
              />
            </button>
          ))}
        </div>
        <p className="text-sm text-gray-500 mt-1">
          {rating === 1 && "Poor"}
          {rating === 2 && "Fair"}
          {rating === 3 && "Good"}
          {rating === 4 && "Very Good"}
          {rating === 5 && "Excellent"}
        </p>
      </div>

      {/* Review Comment */}
      <div>
        <label htmlFor="review" className="block text-sm font-medium mb-2">
          Your Review
        </label>
        <textarea
          id="review"
          rows={5}
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="Share your experience with this property..."
          className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-airbnb focus:border-transparent resize-none"
          maxLength={500}
        />
        <p className="text-xs text-gray-500 mt-1">
          {comment.length}/500 characters
        </p>
      </div>

      {/* Submit Button */}
      <Button
        onClick={handleSubmit}
        isLoading={isSubmitting}
        fullWidth
        disabled={rating === 0 || comment.trim().length < 10}
      >
        Submit Review
      </Button>

      {/* Review Guidelines */}
      <div className="text-xs text-gray-500 space-y-1">
        <p>✓ Be respectful and honest in your review</p>
        <p>✓ Focus on your experience and the property's amenities</p>
        <p>✗ Avoid personal information or offensive language</p>
      </div>
    </div>
  );
};

export default ReviewSystem;
