export interface Property {
  id: string;
  title: string;
  description: string;
  price: number;
  rating: number;
  reviews: number;
  location: string;
  images: string[];
  host: Host;
  amenities: string[];
  bedrooms: number;
  beds: number;
  bathrooms: number;
  maxGuests: number;
  lat?: number;
  lng?: number;
}

export interface Host {
  id: string;
  name: string;
  avatar: string;
  isSuperhost: boolean;
}

export interface Review {
  id: string;
  userId: string;
  userName: string;
  userAvatar: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Booking {
  id: string;
  propertyId: string;
  userId: string;
  checkIn: Date;
  checkOut: Date;
  guests: number;
  totalPrice: number;
  status: "pending" | "confirmed" | "cancelled";
}

export interface SearchFilters {
  location?: string;
  checkIn?: Date;
  checkOut?: Date;
  guests: number;
  priceRange: [number, number];
  propertyType?: string[];
  amenities?: string[];
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  isHost: boolean;
}
