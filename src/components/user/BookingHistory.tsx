"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useBooking } from "@/src/context/BookingContext";
import { mockProperties } from "@/src/utils/mockData";
import { format } from "date-fns";
import Button from "../shared/Button";

import { IoStar, IoChevronDown } from "react-icons/io5";

type BookingStatus = "upcoming" | "completed" | "cancelled";

const BookingHistory: React.FC = () => {
  const { bookings } = useBooking();
  const [filter, setFilter] = useState<BookingStatus>("upcoming");
  const [expandedId, setExpandedId] = useState<string | null>(null);

  // Mock bookings if none exist
  const displayBookings =
    bookings.length > 0
      ? bookings
      : [
          {
            id: "b1",
            propertyId: "1",
            userId: "u1",
            checkIn: new Date("2024-03-15"),
            checkOut: new Date("2024-03-20"),
            guests: 2,
            totalPrice: 2250,
            status: "upcoming",
            createdAt: new Date("2024-01-10"),
          },
          {
            id: "b2",
            propertyId: "2",
            userId: "u1",
            checkIn: new Date("2024-02-01"),
            checkOut: new Date("2024-02-05"),
            guests: 1,
            totalPrice: 800,
            status: "completed",
            createdAt: new Date("2023-12-15"),
          },
        ];

  const filteredBookings = displayBookings.filter((b) => b.status === filter);

  const getPropertyDetails = (propertyId: string) => {
    return mockProperties.find((p) => p.id === propertyId) || mockProperties[0];
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">Your Bookings</h1>

      {/* Filter Tabs */}
      <div className="flex gap-2 mb-6 border-b border-gray-200 dark:border-gray-700">
        {(["upcoming", "completed", "cancelled"] as BookingStatus[]).map(
          (status) => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`
              px-4 py-2 font-medium capitalize transition-colors relative
              ${
                filter === status
                  ? "text-airbnb border-b-2 border-airbnb"
                  : "text-gray-500 hover:text-gray-700"
              }
            `}
            >
              {status}
            </button>
          ),
        )}
      </div>

      {/* Bookings List */}
      {filteredBookings.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500">No {filter} bookings found</p>
          {filter === "upcoming" && (
            <Link href="/" className="mt-4 inline-block">
              <Button variant="primary">Start Exploring</Button>
            </Link>
          )}
        </div>
      ) : (
        <div className="space-y-4">
          {filteredBookings.map((booking) => {
            const property = getPropertyDetails(booking.propertyId);

            return (
              <div
                key={booking.id}
                className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 overflow-hidden"
              >
                <div
                  className="p-4 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
                  onClick={() =>
                    setExpandedId(expandedId === booking.id ? null : booking.id)
                  }
                >
                  <div className="flex items-center gap-4">
                    <div className="relative w-20 h-20 rounded-lg overflow-hidden flex-shrink-0">
                      <Image
                        src={property.images[0]}
                        alt={property.title}
                        fill
                        className="object-cover"
                      />
                    </div>

                    <div className="flex-1 min-w-0">
                      <h3 className="font-medium truncate">{property.title}</h3>
                      <p className="text-sm text-gray-500">
                        {format(booking.checkIn, "MMM dd")} -{" "}
                        {format(booking.checkOut, "MMM dd, yyyy")}
                      </p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-sm">
                          ${booking.totalPrice} total
                        </span>
                        <span className="text-xs px-2 py-0.5 rounded-full bg-gray-100 dark:bg-gray-700 capitalize">
                          {booking.status}
                        </span>
                      </div>
                    </div>

                    <IoChevronDown
                      size={20}
                      className={`
                        text-gray-400 transition-transform flex-shrink-0
                        ${expandedId === booking.id ? "rotate-180" : ""}
                      `}
                    />
                  </div>
                </div>

                {/* Expanded Details */}
                {expandedId === booking.id && (
                  <div className="p-4 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/50">
                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <div>
                        <p className="text-sm text-gray-500">Check-in</p>
                        <p className="font-medium">
                          {format(booking.checkIn, "EEEE, MMMM dd, yyyy")}
                        </p>
                        <p className="text-sm text-gray-500">After 3:00 PM</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Check-out</p>
                        <p className="font-medium">
                          {format(booking.checkOut, "EEEE, MMMM dd, yyyy")}
                        </p>
                        <p className="text-sm text-gray-500">Before 11:00 AM</p>
                      </div>
                    </div>

                    <div className="mb-4">
                      <p className="text-sm text-gray-500">Guests</p>
                      <p>
                        {booking.guests}{" "}
                        {booking.guests === 1 ? "guest" : "guests"}
                      </p>
                    </div>

                    <div className="flex gap-3">
                      <Link href={`/property/${booking.propertyId}`}>
                        <Button variant="outline" size="sm">
                          View Property
                        </Button>
                      </Link>
                      {booking.status === "upcoming" && (
                        <>
                          <Button variant="outline" size="sm">
                            Message Host
                          </Button>
                          <Button variant="secondary" size="sm">
                            Cancel Booking
                          </Button>
                        </>
                      )}
                      {booking.status === "completed" && (
                        <Button variant="primary" size="sm">
                          <IoStar className="mr-1" />
                          Write a Review
                        </Button>
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default BookingHistory;
