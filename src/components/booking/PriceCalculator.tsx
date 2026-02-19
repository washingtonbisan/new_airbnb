"use client";

import React, { useMemo } from "react";
import { format, differenceInDays } from "date-fns";

interface PriceCalculatorProps {
  pricePerNight: number;
  checkIn: Date | null;
  checkOut: Date | null;
  guests: number;
  cleaningFee?: number;
  serviceFee?: number;
}

const PriceCalculator: React.FC<PriceCalculatorProps> = ({
  pricePerNight,
  checkIn,
  checkOut,
  guests,
  cleaningFee = 50,
  serviceFee = 0.1, // 10%
}) => {
  const nights = useMemo(() => {
    if (!checkIn || !checkOut) return 0;
    return differenceInDays(checkOut, checkIn);
  }, [checkIn, checkOut]);

  const subtotal = nights * pricePerNight;
  const serviceFeeAmount = subtotal * serviceFee;
  const total = subtotal + cleaningFee + serviceFeeAmount;

  if (!checkIn || !checkOut || nights === 0) {
    return (
      <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
        <p className="text-center text-gray-500">
          Select check-in and check-out dates to see pricing
        </p>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-6 space-y-4">
      <div className="flex justify-between items-center">
        <span className="text-lg font-semibold">
          ${pricePerNight} × {nights} {nights === 1 ? "night" : "nights"}
        </span>
        <span className="font-medium">${subtotal}</span>
      </div>

      <div className="flex justify-between items-center">
        <span className="text-gray-600 dark:text-gray-400">Cleaning fee</span>
        <span className="font-medium">${cleaningFee}</span>
      </div>

      <div className="flex justify-between items-center">
        <span className="text-gray-600 dark:text-gray-400">Service fee</span>
        <span className="font-medium">${serviceFeeAmount.toFixed(2)}</span>
      </div>

      <div className="border-t border-gray-300 dark:border-gray-600 pt-4 mt-2">
        <div className="flex justify-between items-center">
          <span className="font-semibold text-lg">Total</span>
          <span className="font-bold text-2xl text-airbnb">
            ${total.toFixed(2)}
          </span>
        </div>
        <p className="text-sm text-gray-500 mt-1">
          For {guests} {guests === 1 ? "guest" : "guests"}
        </p>
      </div>

      <div className="text-xs text-gray-500 mt-4">
        <p>Check-in: {checkIn ? format(checkIn, "MMM dd, yyyy") : "—"}</p>
        <p>Check-out: {checkOut ? format(checkOut, "MMM dd, yyyy") : "—"}</p>
      </div>
    </div>
  );
};

export default PriceCalculator;
