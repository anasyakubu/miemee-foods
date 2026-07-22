import { ChefHat } from "lucide-react";
import { Counter } from "@/components/ui/Counter";
import { Reveal } from "@/components/ui/Reveal";
import { STATS } from "@/data/stats";

export const Statistics = () => (
  <section className="relative overflow-hidden bg-charcoal py-20 md:py-24">
    <ChefHat
      className="absolute -right-10 -top-10 h-64 w-64 text-white/[0.03]"
      strokeWidth={1}
      aria-hidden="true"
    />
    <ChefHat
      className="absolute -bottom-14 -left-10 h-64 w-64 rotate-12 text-white/[0.03]"
      strokeWidth={1}
      aria-hidden="true"
    />

    <div className="container-x relative">
      <Reveal>
        <dl className="grid grid-cols-2 gap-x-6 gap-y-12 text-center lg:grid-cols-4">
          {STATS.map((stat) => (
            <div key={stat.id}>
              <dd>
                <Counter
                  end={stat.value}
                  suffix={stat.suffix}
                  className="font-display text-5xl font-semibold text-cream md:text-6xl"
                  suffixClassName="text-brand"
                />
              </dd>
              <dt className="mt-3 text-xs font-medium uppercase tracking-[0.25em] text-cream/50">
                {stat.label}
              </dt>
            </div>
          ))}
        </dl>
      </Reveal>
    </div>
  </section>
);
