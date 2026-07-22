import type { CateringPackage } from "@/types";

export const PACKAGES: CateringPackage[] = [
  {
    id: "starter",
    name: "Starter",
    tagline: "Beautiful food for intimate gatherings",
    pricePerGuest: 18500,
    minGuests: 30,
    features: [
      "Three-course buffet menu",
      "Choice of two proteins",
      "Elegant service setup & styling",
      "Professional service staff",
      "Menu consultation call",
    ],
  },
  {
    id: "premium",
    name: "Premium",
    tagline: "Our most requested celebration package",
    pricePerGuest: 32000,
    minGuests: 50,
    highlighted: true,
    features: [
      "Four-course curated menu",
      "Live grill & small chops station",
      "Signature dessert table",
      "Private tasting session for two",
      "Dedicated event coordinator",
      "Premium tableware & styling",
    ],
  },
  {
    id: "luxury",
    name: "Luxury",
    tagline: "A chef's-table experience at scale",
    pricePerGuest: 58000,
    minGuests: 20,
    features: [
      "Six-course plated fine dining",
      "Bespoke menu developed for your event",
      "Chef's table & live plating moments",
      "Drinks pairing consultation",
      "Full front-of-house staffing",
      "Tablescape & floral styling partners",
    ],
  },
];
