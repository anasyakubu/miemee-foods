import type { ReactNode } from "react";
import { cn } from "@/utils/cn";

type Tone = "brand" | "cream" | "charcoal" | "glass";

interface BadgeProps {
  children: ReactNode;
  tone?: Tone;
  className?: string;
}

const tones: Record<Tone, string> = {
  brand: "bg-brand-tint text-brand",
  cream: "bg-cream text-ink border border-line",
  charcoal: "bg-charcoal text-cream",
  glass: "glass text-charcoal shadow-soft",
};

export const Badge = ({ children, tone = "brand", className }: BadgeProps) => (
  <span
    className={cn(
      "inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold tracking-wide",
      tones[tone],
      className
    )}
  >
    {children}
  </span>
);
