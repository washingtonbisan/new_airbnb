"use client";

import React, { useState } from "react";
import { IoAdd, IoRemove, IoPeople } from "react-icons/io5";

interface GuestSelectorProps {
  value: number;
  onChange: (guests: number) => void;
  maxGuests?: number;
}

const GuestSelector: React.FC<GuestSelectorProps> = ({
  value,
  onChange,
  maxGuests = 10,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const increment = () => {
    if (value < maxGuests) {
      onChange(value + 1);
    }
  };

  const decrement = () => {
    if (value > 1) {
      onChange(value - 1);
    }
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-3 border border-gray-300 dark:border-gray-600 rounded-lg hover:border-gray-400 transition-colors"
      >
        <div className="flex items-center gap-2">
          <IoPeople size={20} className="text-gray-500" />
          <span>
            {value} {value === 1 ? "Guest" : "Guests"}
          </span>
        </div>
        <span className="text-gray-400">▼</span>
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg p-4 z-10">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Guests</p>
              <p className="text-sm text-gray-500">Max {maxGuests}</p>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={decrement}
                disabled={value <= 1}
                className={`
                  p-1 rounded-full border
                  ${
                    value <= 1
                      ? "border-gray-200 text-gray-300 cursor-not-allowed"
                      : "border-gray-300 hover:border-gray-400 text-gray-700"
                  }
                `}
              >
                <IoRemove size={20} />
              </button>
              <span className="w-8 text-center font-medium">{value}</span>
              <button
                onClick={increment}
                disabled={value >= maxGuests}
                className={`
                  p-1 rounded-full border
                  ${
                    value >= maxGuests
                      ? "border-gray-200 text-gray-300 cursor-not-allowed"
                      : "border-gray-300 hover:border-gray-400 text-gray-700"
                  }
                `}
              >
                <IoAdd size={20} />
              </button>
            </div>
          </div>

          <button
            onClick={() => setIsOpen(false)}
            className="w-full mt-4 bg-airbnb text-white py-2 rounded-lg hover:bg-airbnb-dark transition-colors"
          >
            Apply
          </button>
        </div>
      )}
    </div>
  );
};

export default GuestSelector;
