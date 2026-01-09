// types.ts
// --- Newspaper / Paper Types ---
export interface PaperEdition {
  id: string;
  date: string;
  thumbnail: string;
  title: string;
  headline: string;
  issueNumber: string;
  price: string;
  isLatest: boolean;
  // New fields for search/filtering
  isPremium?: boolean;
  category?: string;
  description?: string; // Short excerpt for search results
}

// --- Subscription Types ---
export interface SubscriptionPlan {
  id: string;
  name: string;
  price: string;
  duration: string;
  isRecommended: boolean;
  features: string[];
  isCorporate?: boolean; // Added corporate flag for enterprise plans
}

// Add new type for corporate form data
export interface CorporateFormData {
  companyName: string;
  companyEmail: string;
  contactPerson: string;
  phoneNumber: string;
  estimatedReaders: number;
  companySize: string;
  additionalNotes: string;
}

export type ViewState =
  | 'landing'
  | 'new_landing'
  | 'reader'
  | 'sub_plans'
  | 'sub_email'
  | 'sub_payment'
  | 'sub_success'
  | 'signin'
  | 'signup'
  | 'search'
  | 'bus_tickets';

export type SubscriptionStep = 'plans' | 'email' | 'payment';

// --- Bus Booking Types ---
export interface BusTrip {
  id: string;
  name: string;
  time: string;
  fare: number;
}

export interface Passenger {
  id: number;
  title: string;
  fullName: string;
  dob: string;
  gender: string;
}

export interface Seat {
  id: string;
  status: 'available' | 'selected' | 'paid';
  type: 'window' | 'aisle';
}