export type DietType = 'veg' | 'non-veg' | 'mixed' | 'vegan';
export type FoodCategory = 'cooked-meal' | 'packaged' | 'bakery' | 'fruits-veg' | 'other';
export type Destination = 'homeless' | 'orphanage' | 'old-age-home' | 'any';
export type ListingStatus = 'active' | 'accepted' | 'picked-up' | 'delivered' | 'expired' | 'cancelled';
export type UserRole = 'donor' | 'volunteer' | 'both';

export interface Location {
  lat: number;
  lng: number;
  address: string;
  area: string;
  city: string;
}

export interface FoodListing {
  id: string;
  donorId: string;
  donorName: string;
  donorRating: number;
  foodName: string;
  description: string;
  servings: number;
  category: FoodCategory;
  dietType: DietType;
  destination: Destination;
  location: Location;
  status: ListingStatus;
  createdAt: Date;
  expiresAt: Date;
  acceptedBy?: string;
  acceptedAt?: Date;
  pickedUpAt?: Date;
  deliveredAt?: Date;
  isRebroadcast?: boolean;
  rebroadcastCount?: number;
  images?: string[];
}

export interface User {
  id: string;
  name: string;
  email?: string;
  phone?: string;
  role: UserRole;
  location?: Location;
  rating: number;
  ratingCount: number;
  totalListings?: number;
  successfulListings?: number;
  totalPickups?: number;
  totalMealsDelivered?: number;
  joinedAt: Date;
  isVerified: boolean;
  badges: string[];
}

export interface Notification {
  id: string;
  listingId: string;
  listing: FoodListing;
  sentAt: Date;
  isUrgent: boolean;
}
