import type { CookingClass } from "@/types";

const unsplash = (id: string): string =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1000&q=80`;

export const CLASSES: CookingClass[] = [
  {
    id: "party-jollof-grills",
    title: "Perfect Party Jollof & Grills",
    description:
      "Master the smoke, the base and the party-day timing behind an unforgettable pot of jollof, with suya-spiced grills on the side.",
    date: "Sat · Aug 15, 2026",
    duration: "3 hours",
    price: 45000,
    seats: 12,
    level: "All levels",
    image: unsplash("photo-1556910103-1c02745aae4d"),
  },
  {
    id: "art-of-small-chops",
    title: "The Art of Small Chops",
    description:
      "Spring rolls, samosas, puff-puff and gilded canapés — the technique and finishing that make trays disappear.",
    date: "Sat · Aug 29, 2026",
    duration: "2.5 hours",
    price: 38000,
    seats: 14,
    level: "Beginner friendly",
    image: unsplash("photo-1466637574441-749b8f19452f"),
  },
  {
    id: "pastry-fundamentals",
    title: "Pastry & Dessert Fundamentals",
    description:
      "Laminated doughs, custards and glazes taught slowly and properly — leave with a dessert table's worth of skills.",
    date: "Sat · Sep 12, 2026",
    duration: "4 hours",
    price: 55000,
    seats: 10,
    level: "Intermediate",
    image: unsplash("photo-1495521821757-a1efb6729352"),
  },
  {
    id: "dinner-party-masterclass",
    title: "Private Dinner Party Masterclass",
    description:
      "Plan, prep, cook and plate a full three-course dinner party menu, then sit down and eat it with your classmates.",
    date: "Sat · Sep 26, 2026",
    duration: "6 hours",
    price: 120000,
    seats: 8,
    level: "Intermediate",
    image: unsplash("photo-1556911220-bff31c812dba"),
  },
];
