import { Award, BadgeCheck, GraduationCap, Medal, Sparkles, Trophy } from "lucide-react";
import type { AwardItem } from "@/types";

export const AWARDS: AwardItem[] = [
  {
    id: "culinary-excellence",
    title: "Culinary Excellence Award",
    issuer: "Lagos Food & Wine Festival",
    year: "2023",
    icon: Trophy,
  },
  {
    id: "best-boutique-caterer",
    title: "Best Boutique Caterer",
    issuer: "City Taste Awards",
    year: "2024",
    icon: Medal,
  },
  {
    id: "top-ten-chefs",
    title: "Top 10 Chefs to Watch",
    issuer: "West African Gourmet Guide",
    year: "2025",
    icon: Award,
  },
  {
    id: "haccp-certification",
    title: "HACCP Level 3 Food Safety",
    issuer: "Certified Food Safety Professional",
    year: "2018",
    icon: BadgeCheck,
  },
  {
    id: "culinary-diploma",
    title: "Diploma in Classical Culinary Arts",
    issuer: "Lagos Culinary Institute",
    year: "2013",
    icon: GraduationCap,
  },
  {
    id: "masterclass-mentor",
    title: "Guest Judge & Masterclass Mentor",
    issuer: "Young Chefs Development Programme",
    year: "2024",
    icon: Sparkles,
  },
];
