import { ArrowUpRight, Flame } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import type { Dish } from "@/types";

interface DishCardProps {
  dish: Dish;
}

export const DishCard = ({ dish }: DishCardProps) => (
  <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-white shadow-soft transition-all duration-500 hover:-translate-y-1.5 hover:shadow-float">
    <div className="relative h-64 overflow-hidden">
      <img
        src={dish.image}
        alt={dish.name}
        loading="lazy"
        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <Badge tone="glass" className="absolute left-4 top-4">
        {dish.category}
      </Badge>
    </div>
    <div className="flex flex-1 flex-col p-6 md:p-7">
      <h3 className="font-display text-2xl text-charcoal transition-colors group-hover:text-brand">
        {dish.name}
      </h3>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-mist">{dish.description}</p>
      <div className="mt-6 flex items-center justify-between border-t border-line pt-5">
        <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-ink">
          <Flame size={15} className="text-brand" aria-hidden="true" />
          {dish.prepStyle}
        </span>
        <span
          className="flex h-9 w-9 items-center justify-center rounded-full bg-cream text-charcoal transition-all duration-300 group-hover:bg-brand group-hover:text-white"
          aria-hidden="true"
        >
          <ArrowUpRight size={16} />
        </span>
      </div>
    </div>
  </article>
);
