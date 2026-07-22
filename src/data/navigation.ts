import { Facebook, Instagram, Twitter, Youtube } from "lucide-react";
import type { NavLink, SocialLink } from "@/types";

export const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Dishes", href: "#dishes" },
  { label: "Services", href: "#services" },
  { label: "Gallery", href: "#gallery" },
  { label: "Classes", href: "#classes" },
  { label: "Contact", href: "#contact" },
];

export const FOOTER_LINKS: NavLink[] = [
  { label: "About Maryam", href: "#about" },
  { label: "Signature Dishes", href: "#dishes" },
  { label: "Our Journey", href: "#journey" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Catering Packages", href: "#packages" },
  { label: "FAQs", href: "#faq" },
];

export const SOCIAL_LINKS: SocialLink[] = [
  { label: "Instagram", href: "https://instagram.com/miemeefoods", icon: Instagram },
  { label: "Facebook", href: "https://facebook.com/miemeefoods", icon: Facebook },
  { label: "Twitter", href: "https://twitter.com/miemeefoods", icon: Twitter },
  { label: "YouTube", href: "https://youtube.com/@miemeefoods", icon: Youtube },
];
