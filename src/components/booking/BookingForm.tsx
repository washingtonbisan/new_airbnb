"use client";

import React, { useState } from "react";

import { useBooking } from "@/src/context/BookingContext";
import { useToast } from "@/src/context/ToastContext";
import DatePicker from "./DatePicker";
import GuestSelector from "./GuestSelector";
import PriceCalculator from "./PriceCalculator";
import Button from "../shared/Button";
import { Property } from "@/src/types";

interface BookingFormProps {
  property: Property;
}

const BookingForm: React.FC<BookingFormProps> = ({ property }) => {
  const { setCurrentBooking, addBooking } = useBooking();
  const { showToast } = useToast();
  const [checkIn, setCheckIn] = useState<Date | null>(null);
  const [checkOut, setCheckOut] = useState<Date | null>(null);
  const [guests, setGuests] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const reviewCount = (() => {
    const rc = (property as any).reviewCount;
    const reviews = (property as any).reviews;
    if (typeof rc === "number") return rc;
    if (Array.isArray(reviews)) return reviews.length;
    if (typeof reviews === "number") return reviews;
    return 0;
  })();

  const handleBooking = async () => {
    if (!checkIn || !checkOut) {
      showToast("Please select check-in and check-out dates", "error");
      return;
    }

    setIsSubmitting(true);
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500));

      const nights = Math.ceil(
        (checkOut.getTime() - checkIn.getTime()) / (1000 * 60 * 60 * 24),
      );
      const totalPrice = nights * property.price;

      const booking = {
        id: Math.random().toString(36).substr(2, 9),
        propertyId: property.id,
        userId: "current-user", // Would come from auth
        checkIn,
        checkOut,
        guests,
        totalPrice,
        status: "confirmed" as const,
        createdAt: new Date(),
      };

      addBooking(booking);
      setCurrentBooking(booking);
      showToast("Booking confirmed successfully!", "success");

      // Reset form
      setCheckIn(null);
      setCheckOut(null);
      setGuests(1);
    } catch (error) {
      showToast("Failed to complete booking", "error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <span className="text-2xl font-bold">${property.price}</span>
          <div className="flex items-center gap-1">
            <span className="text-yellow-400">★</span>
            <span className="font-medium">{property.rating}</span>
            <span className="text-gray-500">({reviewCount})</span>
          </div>
          <span className="text-gray-500">({reviewCount})</span>
        </div>
      </div>

      <div className="space-y-4">
        <DatePicker
          selectedStartDate={checkIn}
          selectedEndDate={checkOut}
          onSelectStartDate={setCheckIn}
          onSelectEndDate={setCheckOut}
        />

        <GuestSelector
          value={guests}
          onChange={setGuests}
          maxGuests={property.maxGuests}
        />
      </div>

      <PriceCalculator
        pricePerNight={property.price}
        checkIn={checkIn}
        checkOut={checkOut}
        guests={guests}
      />

      <Button
        onClick={handleBooking}
        isLoading={isSubmitting}
        fullWidth
        size="lg"
        disabled={!checkIn || !checkOut}
      >
        {!checkIn || !checkOut ? "Select dates" : "Reserve"}
      </Button>

      <p className="text-xs text-center text-gray-500">
        You won't be charged yet
      </p>
    </div>
  );
};

export default BookingForm;
