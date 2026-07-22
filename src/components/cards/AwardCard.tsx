import type { AwardItem } from "@/types";

interface AwardCardProps {
  award: AwardItem;
}

export const AwardCard = ({ award }: AwardCardProps) => {
  const Icon = award.icon;

  return (
    <article className="group relative h-full overflow-hidden rounded-3xl border border-line bg-white p-7 shadow-soft transition-all duration-500 hover:-translate-y-1.5 hover:shadow-float">
      <span
        className="pointer-events-none absolute -top-1 right-5 font-display text-6xl font-semibold text-charcoal/5 transition-colors duration-500 group-hover:text-brand/10"
        aria-hidden="true"
      >
        {award.year}
      </span>
      <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-tint text-brand transition-all duration-300 group-hover:bg-brand group-hover:text-white">
        <Icon size={24} strokeWidth={1.8} aria-hidden="true" />
      </span>
      <h3 className="mt-6 font-display text-xl text-charcoal">{award.title}</h3>
      <p className="mt-2 text-sm text-mist">{award.issuer}</p>
      <p className="mt-4 text-xs font-semibold uppercase tracking-[0.25em] text-brand">
        {award.year}
      </p>
    </article>
  );
};
