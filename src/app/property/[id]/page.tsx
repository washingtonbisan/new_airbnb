"use client";

import React from "react";
import { useParams } from "next/navigation";

import { mockProperties } from "@/src/utils/mockData";
import PropertyGallery from "@/src/components/property/PropertyGallery";
import PropertyDetails from "@/src/components/property/PropertyDetails";
import PropertyReviews from "@/src/components/property/PropertyReviews";
import PropertyMap from "@/src/components/property/PropertyMap";
import BookingForm from "@/src/components/booking/BookingForm";
import Button from "@/src/components/shared/Button";
import { IoArrowBack } from "react-icons/io5";
import Link from "next/link";

export default function PropertyPage() {
  const params = useParams();
  const property = mockProperties.find((p) => p.id === params.id);

  if (!property) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Property not found</h1>
          <Link href="/">
            <Button variant="primary">Go back home</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      {/* Back Button */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900"
        >
          <IoArrowBack size={20} />
          Back to listings
        </Link>
      </div>

      {/* Gallery */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <PropertyGallery images={property.images} title={property.title} />
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Property Details */}
          <div className="lg:col-span-2 space-y-8">
            <PropertyDetails property={property} />
            <PropertyMap property={property} />
            <PropertyReviews propertyId={property.id} />
          </div>

          {/* Right Column - Booking Form (Sticky) */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <BookingForm property={property} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
