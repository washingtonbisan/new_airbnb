"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { IoSearch } from "react-icons/io5";

const SearchBar: React.FC = () => {
  const router = useRouter();
  const [location, setLocation] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("2");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();

    const params = new URLSearchParams();
    if (location) params.set("location", location);
    if (checkIn) params.set("checkIn", checkIn);
    if (checkOut) params.set("checkOut", checkOut);
    if (guests) params.set("guests", guests);

    router.push(`/?${params.toString()}`);
  };

  return (
    <form onSubmit={handleSearch} className="w-full max-w-4xl mx-auto">
      <div className="flex flex-col md:flex-row items-stretch bg-white dark:bg-gray-800 rounded-full shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
        <div className="flex-1 p-2">
          <label className="block text-xs font-semibold text-gray-500 mb-1">
            LOCATION
          </label>
          <input
            type="text"
            placeholder="Where are you going?"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="w-full bg-transparent focus:outline-none"
          />
        </div>

        <div className="flex-1 p-2 border-l border-gray-200 dark:border-gray-700">
          <label className="block text-xs font-semibold text-gray-500 mb-1">
            CHECK IN
          </label>
          <input
            type="date"
            value={checkIn}
            onChange={(e) => setCheckIn(e.target.value)}
            className="w-full bg-transparent focus:outline-none"
          />
        </div>

        <div className="flex-1 p-2 border-l border-gray-200 dark:border-gray-700">
          <label className="block text-xs font-semibold text-gray-500 mb-1">
            CHECK OUT
          </label>
          <input
            type="date"
            value={checkOut}
            onChange={(e) => setCheckOut(e.target.value)}
            className="w-full bg-transparent focus:outline-none"
          />
        </div>

        <div className="flex-1 p-2 border-l border-gray-200 dark:border-gray-700">
          <label className="block text-xs font-semibold text-gray-500 mb-1">
            GUESTS
          </label>
          <input
            type="number"
            min="1"
            value={guests}
            onChange={(e) => setGuests(e.target.value)}
            className="w-full bg-transparent focus:outline-none"
          />
        </div>

        <button
          type="submit"
          className="md:w-auto px-8 py-4 bg-airbnb hover:bg-airbnb-dark text-white font-medium transition-colors flex items-center justify-center gap-2"
        >
          <IoSearch size={20} />
          <span className="md:hidden">Search</span>
        </button>
      </div>
    </form>
  );
};

export default SearchBar;
