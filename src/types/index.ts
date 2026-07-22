import type { LucideIcon } from "lucide-react";

export interface NavLink {
  label: string;
  href: string;
}

export interface SocialLink {
  label: string;
  href: string;
  icon: LucideIcon;
}

export interface Stat {
  id: string;
  label: string;
  value: number;
  suffix: string;
}

export interface Dish {
  id: string;
  name: string;
  description: string;
  category: string;
  prepStyle: string;
  image: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface TimelineEvent {
  year: string;
  title: string;
  description: string;
}

export interface AwardItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
  icon: LucideIcon;
}

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  caption: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  quote: string;
  rating: number;
  avatar: string;
}

export interface CookingClass {
  id: string;
  title: string;
  description: string;
  date: string;
  duration: string;
  price: number;
  seats: number;
  level: string;
  image: string;
}

export interface CateringPackage {
  id: string;
  name: string;
  tagline: string;
  pricePerGuest: number;
  minGuests: number;
  features: string[];
  highlighted?: boolean;
}

export interface Feature {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface BusinessHour {
  day: string;
  hours: string;
}
