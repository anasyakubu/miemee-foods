import type { Testimonial } from "@/types";

const avatar = (id: string): string =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=160&h=160&q=80`;

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "adaeze",
    name: "Adaeze Okafor",
    role: "Bride · Lekki",
    rating: 5,
    quote:
      "Maryam catered our 350-guest wedding and every course landed perfectly. Guests are still talking about the smoked jollof a year later.",
    avatar: avatar("photo-1494790108377-be9c29b29330"),
  },
  {
    id: "tunde",
    name: "Tunde Bakare",
    role: "Private dinner client",
    rating: 5,
    quote:
      "It felt like having a Michelin kitchen in our own dining room. Calm, precise, and the plating was genuinely beautiful.",
    avatar: avatar("photo-1507003211169-0a1dd7228f2d"),
  },
  {
    id: "chiamaka",
    name: "Chiamaka Nwosu",
    role: "People Lead · Fintech",
    rating: 5,
    quote:
      "Our retreat catering was flawless for three straight days. Dietary needs handled without a single reminder from us.",
    avatar: avatar("photo-1438761681033-6461ffad8d80"),
  },
  {
    id: "femi",
    name: "Femi Adeyemi",
    role: "Birthday celebrant",
    rating: 5,
    quote:
      "The luxury package was worth every naira. The chef's table experience turned my fiftieth into a proper event.",
    avatar: avatar("photo-1500648767791-00dcc994a43e"),
  },
  {
    id: "zainab",
    name: "Zainab Kareem",
    role: "Masterclass student",
    rating: 5,
    quote:
      "Her pastry fundamentals class changed how I bake at home. Patient teaching, professional technique, zero intimidation.",
    avatar: avatar("photo-1544005313-94ddf0286df2"),
  },
  {
    id: "david",
    name: "David Eze",
    role: "Event planner",
    rating: 5,
    quote:
      "I have planned events for a decade and Miemee Foods is the only caterer I book without a backup plan.",
    avatar: avatar("photo-1506794778202-cad84cf45f1d"),
  },
];
