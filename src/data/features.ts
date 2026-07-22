import { BadgeCheck, ChefHat, Leaf, Lightbulb, Salad, Truck } from "lucide-react";
import type { Feature } from "@/types";

export const FEATURES: Feature[] = [
  {
    id: "fresh-ingredients",
    title: "Fresh Ingredients",
    description:
      "Produce sourced daily from trusted farms and markets — nothing tired ever reaches the pan.",
    icon: Leaf,
  },
  {
    id: "professional-service",
    title: "Professional Service",
    description:
      "Trained, uniformed staff and a kitchen that runs on checklists, timings and quiet confidence.",
    icon: BadgeCheck,
  },
  {
    id: "healthy-meals",
    title: "Healthy Meals",
    description:
      "Balanced menus and honest cooking, with thoughtful options for every dietary requirement.",
    icon: Salad,
  },
  {
    id: "fast-delivery",
    title: "Fast Delivery",
    description:
      "Insulated transport and precise logistics so food arrives across Lagos exactly as it left the kitchen.",
    icon: Truck,
  },
  {
    id: "creative-recipes",
    title: "Creative Recipes",
    description:
      "Familiar flavours reimagined with modern technique — menus your guests have not seen before.",
    icon: Lightbulb,
  },
  {
    id: "experienced-chef",
    title: "Experienced Chef",
    description:
      "Over a decade of professional kitchens, hundreds of events and one uncompromising standard.",
    icon: ChefHat,
  },
];
