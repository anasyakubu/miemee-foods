import type { Feature } from "@/types";

interface FeatureCardProps {
  feature: Feature;
}

export const FeatureCard = ({ feature }: FeatureCardProps) => {
  const Icon = feature.icon;

  return (
    <article className="group flex h-full gap-5 rounded-3xl border border-line bg-white p-6 shadow-soft transition-all duration-500 hover:-translate-y-1 hover:shadow-card">
      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-tint text-brand transition-all duration-300 group-hover:bg-brand group-hover:text-white">
        <Icon size={22} strokeWidth={1.8} aria-hidden="true" />
      </span>
      <div>
        <h3 className="font-display text-lg text-charcoal">{feature.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-mist">{feature.description}</p>
      </div>
    </article>
  );
};
