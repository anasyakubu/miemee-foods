import type { BusinessHour } from "@/types";

export const SITE = {
  name: "Miemee Foods",
  chef: "Maryam Y. Yusuf",
  tagline: "Crafting Memorable Culinary Experiences",
  description:
    "Miemee Foods is the culinary studio of Chef Maryam Y. Yusuf — private dining, event catering and cooking classes shaped by modern technique and the warmth of Nigerian hospitality.",
  email: "hello@miemeefoods.com",
  phone: "+234 812 345 6789",
  whatsapp: "2348123456789",
  address: "The Miemee Studio Kitchen, 14 Admiralty Way, Lekki Phase 1, Lagos",
  city: "Lagos, Nigeria",
  founded: 2016,
  url: "https://miemeefoods.com",
} as const;

export const WHATSAPP_URL = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(
  "Hello Miemee Foods! I'd like to make an enquiry."
)}`;

export const BUSINESS_HOURS: BusinessHour[] = [
  { day: "Monday — Friday", hours: "9:00 AM — 6:00 PM" },
  { day: "Saturday", hours: "10:00 AM — 4:00 PM" },
  { day: "Sunday", hours: "Event service by booking" },
];

export const formatNaira = (amount: number): string =>
  `₦${amount.toLocaleString("en-NG")}`;
