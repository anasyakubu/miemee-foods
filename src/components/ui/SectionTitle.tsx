import type { ReactNode } from "react";
import { cn } from "@/utils/cn";
import { Reveal } from "@/components/ui/Reveal";

interface SectionTitleProps {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
  className?: string;
}

/** Italic accent word with the Miemee signature brush-stroke underline. */
export const Accent = ({ children }: { children: ReactNode }) => (
  <span className="relative inline-block whitespace-nowrap font-display italic text-brand">
    {children}
    <svg
      className="absolute -bottom-1.5 left-0 w-full text-brand md:-bottom-2.5"
      viewBox="0 0 220 12"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d="M4 9C60 2.5 160 2.5 216 8"
        stroke="currentColor"
        strokeWidth="5"
        strokeLinecap="round"
      />
    </svg>
  </span>
);

export const SectionTitle = ({
  eyebrow,
  title,
  description,
  align = "center",
  tone = "light",
  className,
}: SectionTitleProps) => (
  <Reveal
    className={cn(
      "mb-12 max-w-2xl md:mb-16",
      align === "center" ? "mx-auto text-center" : "text-left",
      className
    )}
  >
    <span className={cn("eyebrow", align === "center" && "justify-center")}>
      <span className="h-px w-8 bg-brand" aria-hidden="true" />
      {eyebrow}
      {align === "center" && <span className="h-px w-8 bg-brand" aria-hidden="true" />}
    </span>
    <h2
      className={cn(
        "mt-4 font-display text-3xl leading-[1.15] sm:text-4xl lg:text-5xl",
        tone === "light" ? "text-charcoal" : "text-cream"
      )}
    >
      {title}
    </h2>
    {description && (
      <p
        className={cn(
          "mt-5 text-base leading-relaxed",
          tone === "light" ? "text-mist" : "text-cream/70"
        )}
      >
        {description}
      </p>
    )}
  </Reveal>
);
