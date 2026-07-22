import { Quote, Star } from "lucide-react";
import type { Testimonial } from "@/types";

interface TestimonialCardProps {
  testimonial: Testimonial;
}

export const TestimonialCard = ({ testimonial }: TestimonialCardProps) => (
  <figure className="flex h-full flex-col rounded-3xl border border-line bg-white p-7 shadow-soft transition-shadow duration-500 hover:shadow-card md:p-8">
    <div className="flex items-center justify-between">
      <div
        className="flex gap-1"
        role="img"
        aria-label={`Rated ${testimonial.rating} out of 5 stars`}
      >
        {Array.from({ length: testimonial.rating }).map((_, index) => (
          <Star
            key={index}
            size={15}
            className="fill-brand text-brand"
            aria-hidden="true"
          />
        ))}
      </div>
      <Quote size={26} className="text-brand-tint" fill="currentColor" aria-hidden="true" />
    </div>
    <blockquote className="mt-5 flex-1 text-sm leading-relaxed text-ink">
      “{testimonial.quote}”
    </blockquote>
    <figcaption className="mt-7 flex items-center gap-4 border-t border-line pt-5">
      <img
        src={testimonial.avatar}
        alt={testimonial.name}
        loading="lazy"
        className="h-11 w-11 rounded-full object-cover"
      />
      <div>
        <p className="text-sm font-semibold text-charcoal">{testimonial.name}</p>
        <p className="text-xs text-mist">{testimonial.role}</p>
      </div>
    </figcaption>
  </figure>
);
