// import { Property, Review, User } from '@/types';

import { Property, Review, User } from "../types";

export const mockProperties: Property[] = [
  {
    id: "1",
    title: "Luxury Beachfront Villa",
    description:
      "Experience paradise in this stunning beachfront villa with panoramic ocean views.",
    price: 450,
    rating: 4.95,
    reviews: 128,
    location: "Malibu, California",
    images: [
      "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=800",
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800",
    ],
    host: {
      id: "h1",
      name: "Sarah Johnson",
      avatar:
        "https://images.unsplash.com/photo-1494790108777-223d7e7b7a5d?w=200",
      isSuperhost: true,
    },
    amenities: ["Pool", "WiFi", "Kitchen", "Beach access", "Parking"],
    bedrooms: 3,
    beds: 4,
    bathrooms: 2,
    maxGuests: 8,
    lat: 34.0259,
    lng: -118.7798,
  },
  {
    id: "2",
    title: "Modern Downtown Loft",
    description:
      "Sleek and stylish loft in the heart of the city, steps from the best restaurants.",
    price: 200,
    rating: 4.88,
    reviews: 95,
    location: "New York, NY",
    images: [
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800",
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800",
      "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=800",
    ],
    host: {
      id: "h2",
      name: "Michael Chen",
      avatar:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200",
      isSuperhost: false,
    },
    amenities: ["WiFi", "Kitchen", "Gym", "Roof terrace"],
    bedrooms: 1,
    beds: 2,
    bathrooms: 1,
    maxGuests: 4,
    lat: 40.7128,
    lng: -74.006,
  },
  {
    id: "3",
    title: "Cozy Mountain Cabin",
    description:
      "Rustic cabin retreat with fireplace and stunning mountain views.",
    price: 175,
    rating: 4.92,
    reviews: 67,
    location: "Aspen, Colorado",
    images: [
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800",
      "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=800",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800",
    ],
    host: {
      id: "h3",
      name: "Emma Wilson",
      avatar:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200",
      isSuperhost: true,
    },
    amenities: ["Fireplace", "WiFi", "Hiking trails", "Parking"],
    bedrooms: 2,
    beds: 3,
    bathrooms: 1,
    maxGuests: 5,
    lat: 39.1911,
    lng: -106.8175,
  },
];

export const mockReviews: Review[] = [
  {
    id: "r1",
    userId: "u1",
    userName: "John Smith",
    userAvatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200",
    rating: 5,
    comment:
      "Amazing place! The view was incredible and the host was very accommodating.",
    date: "2024-01-15",
  },
  {
    id: "r2",
    userId: "u2",
    userName: "Lisa Anderson",
    userAvatar:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200",
    rating: 5,
    comment: "Perfect location, spotless clean, would definitely stay again!",
    date: "2024-01-10",
  },
];

export const mockUser: User = {
  id: "u1",
  name: "Alex Thompson",
  email: "alex@example.com",
  avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200",
  isHost: false,
};
