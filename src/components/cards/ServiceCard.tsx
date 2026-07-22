import type { Service } from "@/types";

interface ServiceCardProps {
  service: Service;
}

export const ServiceCard = ({ service }: ServiceCardProps) => {
  const Icon = service.icon;

  return (
    <article className="group h-full rounded-3xl border border-line bg-white p-7 shadow-soft transition-all duration-500 hover:-translate-y-1.5 hover:border-brand/30 hover:shadow-float">
      <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-tint text-brand transition-all duration-300 group-hover:bg-brand group-hover:text-white">
        <Icon size={24} strokeWidth={1.8} aria-hidden="true" />
      </span>
      <h3 className="mt-6 font-display text-xl text-charcoal">{service.title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-mist">{service.description}</p>
    </article>
  );
};
