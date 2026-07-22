import { ArrowRight, CalendarDays, Clock, Users } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { formatNaira } from "@/constants";
import type { CookingClass } from "@/types";

interface ClassCardProps {
  cookingClass: CookingClass;
}

export const ClassCard = ({ cookingClass }: ClassCardProps) => (
  <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-white shadow-soft transition-all duration-500 hover:-translate-y-1.5 hover:shadow-float">
    <div className="relative h-48 overflow-hidden">
      <img
        src={cookingClass.image}
        alt={cookingClass.title}
        loading="lazy"
        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <Badge tone="glass" className="absolute left-4 top-4">
        {cookingClass.level}
      </Badge>
    </div>
    <div className="flex flex-1 flex-col p-6">
      <h3 className="font-display text-xl text-charcoal">{cookingClass.title}</h3>
      <p className="mt-2.5 flex-1 text-sm leading-relaxed text-mist">
        {cookingClass.description}
      </p>
      <ul className="mt-5 space-y-2.5 text-xs font-medium text-ink">
        <li className="flex items-center gap-2">
          <CalendarDays size={14} className="text-brand" aria-hidden="true" />
          {cookingClass.date}
        </li>
        <li className="flex items-center gap-2">
          <Clock size={14} className="text-brand" aria-hidden="true" />
          {cookingClass.duration}
        </li>
        <li className="flex items-center gap-2">
          <Users size={14} className="text-brand" aria-hidden="true" />
          {cookingClass.seats} seats only
        </li>
      </ul>
      <div className="mt-6 flex items-center justify-between border-t border-line pt-5">
        <p className="font-display text-xl font-semibold text-charcoal">
          {formatNaira(cookingClass.price)}
        </p>
        <Button href="#contact" size="md" className="!px-5 !py-2.5 !text-xs">
          Enroll
          <ArrowRight size={14} aria-hidden="true" />
        </Button>
      </div>
    </div>
  </article>
);
