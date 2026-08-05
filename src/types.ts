export type ReservationType = 'table' | 'gaming' | 'catering';

export type MenuCategory = 
  | 'hot-drinks' 
  | 'cold-drinks' 
  | 'coffee' 
  | 'chai' 
  | 'food' 
  | 'snacks' 
  | 'desserts' 
  | 'mocktails';

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory | string;
  price: string;
  description: string;
  image: string;
  tags: string[];
  isSignature?: boolean;
  calories?: string;
  spiceLevel?: string;
  ingredients?: string[];
  isVeg?: boolean;
}

export interface ExperienceItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  features: string[];
  badge?: string;
  ctaText: string;
  actionType: 'reserve' | 'menu' | 'story' | 'gaming' | 'catering';
}

export type GalleryCategory = 
  | 'All'
  | 'Coffee & Chai'
  | 'Food'
  | 'Interior'
  | 'Gaming'
  | 'Events'
  | 'Community';

export interface GalleryItem {
  id: string;
  title: string;
  category: GalleryCategory | string;
  image: string;
  caption: string;
  aspectRatio?: 'portrait' | 'landscape' | 'square';
}

export interface CateringPackage {
  id: string;
  name: string;
  tagline: string;
  guestRange: string;
  pricePerPerson: string;
  highlights: string[];
  image: string;
  idealFor: string[];
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  avatar: string;
  rating: number;
  badge: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface ReservationData {
  type: ReservationType;
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  specialRequests?: string;
  gamingStation?: 'PS5 Standard' | 'PS5 VIP Lounge' | 'Chess Nook' | 'Carrom / Board Game';
  cateringType?: 'Birthday Party' | 'Corporate Team Event' | 'Private Celebration' | 'Custom Gathering';
}
