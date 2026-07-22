import {
  BookOpen,
  Building2,
  CalendarDays,
  Camera,
  ChefHat,
  GraduationCap,
  HeartHandshake,
  PartyPopper,
} from "lucide-react";
import type { Service } from "@/types";

export const SERVICES: Service[] = [
  {
    id: "private-chef",
    title: "Private Chef",
    description:
      "Restaurant-calibre tasting menus cooked and plated in your own home, for two guests or twenty.",
    icon: ChefHat,
  },
  {
    id: "event-catering",
    title: "Event Catering",
    description:
      "Full-service catering for birthdays, launches and celebrations — menus designed around your moment.",
    icon: PartyPopper,
  },
  {
    id: "wedding-catering",
    title: "Wedding Catering",
    description:
      "From traditional engagements to white weddings, elegant food that feeds hundreds without losing soul.",
    icon: HeartHandshake,
  },
  {
    id: "corporate-events",
    title: "Corporate Events",
    description:
      "Boardroom lunches, retreats and end-of-year parties delivered with discretion and precision.",
    icon: Building2,
  },
  {
    id: "cooking-classes",
    title: "Cooking Classes",
    description:
      "Hands-on masterclasses at the Miemee studio kitchen, from knife skills to full dinner parties.",
    icon: GraduationCap,
  },
  {
    id: "meal-planning",
    title: "Meal Planning",
    description:
      "Weekly menus and prepared meals tailored to your household, goals and dietary needs.",
    icon: CalendarDays,
  },
  {
    id: "recipe-consultation",
    title: "Recipe Consultation",
    description:
      "Menu and recipe development for restaurants, food brands and ambitious home kitchens.",
    icon: BookOpen,
  },
  {
    id: "food-styling",
    title: "Food Styling",
    description:
      "Editorial styling and on-set direction for shoots, campaigns and cookbook photography.",
    icon: Camera,
  },
];
