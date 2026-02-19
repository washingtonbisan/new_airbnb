// API Endpoints
export const API_ENDPOINTS = {
  PROPERTIES: "/api/properties",
  SEARCH: "/api/search",
  BOOKINGS: "/api/bookings",
  USERS: "/api/users",
  REVIEWS: "/api/reviews",
} as const;

// App Routes
export const ROUTES = {
  HOME: "/",
  PROPERTY: (id: string) => `/property/${id}`,
  WISHLIST: "/wishlist",
  PROFILE: "/profile",
  BOOKINGS: "/bookings",
  LOGIN: "/login",
  SIGNUP: "/signup",
} as const;

// Property Types
export const PROPERTY_TYPES = [
  "House",
  "Apartment",
  "Cabin",
  "Villa",
  "Condo",
  "Townhouse",
  "Studio",
  "Loft",
] as const;

// Amenities
export const AMENITIES = [
  "WiFi",
  "Kitchen",
  "Pool",
  "Parking",
  "AC",
  "Heating",
  "Washer",
  "Dryer",
  "TV",
  "Gym",
  "Hot tub",
  "Fireplace",
  "Beach access",
  "Pet friendly",
  "Smoking allowed",
  "Events allowed",
] as const;

// Booking Status
export const BOOKING_STATUS = {
  PENDING: "pending",
  CONFIRMED: "confirmed",
  CANCELLED: "cancelled",
  COMPLETED: "completed",
} as const;

// Toast Types
export const TOAST_TYPES = {
  SUCCESS: "success",
  ERROR: "error",
  INFO: "info",
  WARNING: "warning",
} as const;

// Local Storage Keys
export const STORAGE_KEYS = {
  USER: "airbnb_user",
  WISHLIST: "airbnb_wishlist",
  THEME: "airbnb_theme",
  SEARCH_HISTORY: "airbnb_search_history",
  SAVED_SEARCHES: "airbnb_saved_searches",
} as const;

// Default Values
export const DEFAULTS = {
  GUESTS: 2,
  PRICE_RANGE: [0, 1000] as [number, number],
  CURRENCY: "USD",
  LANGUAGE: "en",
  DATE_FORMAT: "MMM dd, yyyy",
} as const;

// Error Messages
export const ERROR_MESSAGES = {
  GENERIC: "Something went wrong. Please try again.",
  NETWORK: "Network error. Please check your connection.",
  UNAUTHORIZED: "Please log in to continue.",
  NOT_FOUND: "The requested resource was not found.",
  VALIDATION: "Please check your input and try again.",
  BOOKING_FAILED: "Failed to complete booking. Please try again.",
  SEARCH_FAILED: "Failed to search properties. Please try again.",
} as const;

// Success Messages
export const SUCCESS_MESSAGES = {
  BOOKING_CONFIRMED: "Booking confirmed successfully!",
  WISHLIST_ADDED: "Added to wishlist!",
  WISHLIST_REMOVED: "Removed from wishlist!",
  PROFILE_UPDATED: "Profile updated successfully!",
  REVIEW_SUBMITTED: "Review submitted successfully!",
} as const;

// Price Ranges for Filter
export const PRICE_RANGES = [
  { label: "Any", min: 0, max: 10000 },
  { label: "Under $100", min: 0, max: 100 },
  { label: "$100 - $200", min: 100, max: 200 },
  { label: "$200 - $300", min: 200, max: 300 },
  { label: "$300 - $500", min: 300, max: 500 },
  { label: "$500+", min: 500, max: 10000 },
] as const;

// Sort Options
export const SORT_OPTIONS = [
  { label: "Recommended", value: "recommended" },
  { label: "Price: Low to High", value: "price_asc" },
  { label: "Price: High to Low", value: "price_desc" },
  { label: "Top Rated", value: "rating" },
  { label: "Most Reviewed", value: "reviews" },
] as const;

// Map Defaults
export const MAP_DEFAULTS = {
  CENTER: { lat: 40.7128, lng: -74.006 }, // NYC
  ZOOM: 10,
} as const;

// Animation Durations
export const ANIMATION = {
  FAST: 200,
  NORMAL: 300,
  SLOW: 500,
} as const;
