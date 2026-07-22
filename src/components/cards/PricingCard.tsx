import { ArrowRight, Check } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { formatNaira } from "@/constants";
import { cn } from "@/utils/cn";
import type { CateringPackage } from "@/types";

interface PricingCardProps {
  pack: CateringPackage;
}

export const PricingCard = ({ pack }: PricingCardProps) => {
  const highlighted = Boolean(pack.highlighted);

  return (
    <article
      className={cn(
        "relative flex h-full flex-col rounded-3xl border p-8 shadow-soft transition-all duration-500 hover:shadow-float",
        highlighted
          ? "border-brand/40 bg-charcoal text-cream lg:-translate-y-4"
          : "border-line bg-white hover:-translate-y-1.5"
      )}
    >
      {highlighted && (
        <Badge className="absolute -top-4 left-1/2 -translate-x-1/2 whitespace-nowrap bg-brand text-white shadow-card">
          Most Requested
        </Badge>
      )}
      <h3
        className={cn(
          "font-display text-2xl",
          highlighted ? "text-cream" : "text-charcoal"
        )}
      >
        {pack.name}
      </h3>
      <p className={cn("mt-2 text-sm", highlighted ? "text-cream/60" : "text-mist")}>
        {pack.tagline}
      </p>
      <p className="mt-6 flex items-baseline gap-1.5">
        <span
          className={cn(
            "font-display text-4xl font-semibold",
            highlighted ? "text-brand" : "text-charcoal"
          )}
        >
          {formatNaira(pack.pricePerGuest)}
        </span>
        <span className={cn("text-sm", highlighted ? "text-cream/60" : "text-mist")}>
          / guest
        </span>
      </p>
      <p
        className={cn(
          "mt-1 text-xs uppercase tracking-wider",
          highlighted ? "text-cream/50" : "text-mist"
        )}
      >
        Minimum {pack.minGuests} guests
      </p>
      <ul className="mt-7 flex-1 space-y-3.5">
        {pack.features.map((feature) => (
          <li key={feature} className="flex items-start gap-3 text-sm">
            <span
              className={cn(
                "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full",
                highlighted ? "bg-brand/20 text-brand" : "bg-brand-tint text-brand"
              )}
            >
              <Check size={12} strokeWidth={3} aria-hidden="true" />
            </span>
            <span className={highlighted ? "text-cream/85" : "text-ink"}>{feature}</span>
          </li>
        ))}
      </ul>
      <Button
        href="#contact"
        variant={highlighted ? "primary" : "dark"}
        className="mt-8 w-full"
      >
        Request This Package
        <ArrowRight size={16} aria-hidden="true" />
      </Button>
    </article>
  );
};
