import type { GalleryImage } from "@/types";

const unsplash = (id: string, w: number, h: number): string =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&h=${h}&q=80`;

export const GALLERY: GalleryImage[] = [
  {
    id: "private-dinner",
    src: unsplash("photo-1414235077428-338989a2e8c0", 900, 1150),
    alt: "Candlelit fine-dining table set for a private dinner",
    caption: "Private dinner · Ikoyi",
  },
  {
    id: "tasting-course",
    src: unsplash("photo-1551218808-94e220e084d2", 900, 700),
    alt: "Elegantly plated tasting-menu course",
    caption: "Tasting menu · Course four",
  },
  {
    id: "seasonal-bowl",
    src: unsplash("photo-1546069901-ba9599a7e63c", 900, 950),
    alt: "Colourful seasonal bowl with fresh vegetables",
    caption: "Seasonal lunch menu",
  },
  {
    id: "live-station",
    src: unsplash("photo-1555244162-803834f70033", 900, 720),
    alt: "Live cooking station with wide pans of food",
    caption: "Live grill station",
  },
  {
    id: "garden-wedding",
    src: unsplash("photo-1519225421980-715cb0215aed", 900, 1100),
    alt: "Long banquet table styled for a garden wedding",
    caption: "Garden wedding · Lekki",
  },
  {
    id: "poke-plate",
    src: unsplash("photo-1540189549336-e6e99c3679fe", 900, 760),
    alt: "Vibrant plated dish with salmon and greens",
    caption: "Chef's table special",
  },
  {
    id: "soup-course",
    src: unsplash("photo-1547592180-85f173990554", 900, 1000),
    alt: "Silky soup course garnished with herbs",
    caption: "Velvet pepper soup course",
  },
  {
    id: "panna-cotta",
    src: unsplash("photo-1488477181946-6428a0291777", 900, 720),
    alt: "Vanilla panna cotta dessert with berries",
    caption: "Dessert table · Panna cotta",
  },
  {
    id: "brunch-stack",
    src: unsplash("photo-1567620905732-2d1ec7ab7445", 900, 950),
    alt: "Golden pancake stack from a brunch service",
    caption: "Weekend brunch service",
  },
];
