import { Compass, Target, UtensilsCrossed } from "lucide-react";
import { motion } from "framer-motion";
import { SectionTitle, Accent } from "@/components/ui/SectionTitle";
import { Reveal } from "@/components/ui/Reveal";
import { Counter } from "@/components/ui/Counter";
import { SITE } from "@/constants";

const ABOUT_IMAGE =
  "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=1000&q=80";

export const About = () => (
  <section id="about" className="section bg-white">
    <div className="container-x grid items-center gap-16 lg:grid-cols-2 lg:gap-20">
      {/* Image with overlapping floating cards */}
      <Reveal className="relative mx-auto w-full max-w-lg">
        <div
          className="absolute -left-5 -top-5 h-full w-full rounded-[2.5rem] border border-line bg-cream"
          aria-hidden="true"
        />
        <img
          src={ABOUT_IMAGE}
          alt="Chef Maryam finishing a plated dish"
          loading="lazy"
          className="relative aspect-[4/5] w-full rounded-[2.5rem] object-cover shadow-card"
        />

        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
          className="glass absolute -right-3 bottom-10 rounded-2xl p-5 shadow-card sm:-right-8"
        >
          <Counter
            end={480}
            className="font-display text-3xl font-semibold text-charcoal"
            suffixClassName="text-brand"
          />
          <p className="mt-1 text-xs font-medium uppercase tracking-[0.18em] text-mist">
            Events completed
          </p>
        </motion.div>

        <div className="absolute -left-3 top-8 rotate-3 rounded-2xl bg-brand px-5 py-3.5 text-white shadow-card sm:-left-9">
          <p className="text-[0.65rem] font-medium uppercase tracking-[0.22em] text-white/80">
            Established
          </p>
          <p className="font-display text-xl font-semibold">{SITE.founded}</p>
        </div>
      </Reveal>

      {/* Story */}
      <div>
        <SectionTitle
          align="left"
          eyebrow="About Maryam"
          title={
            <>
              A kitchen built on <Accent>heart</Accent> &amp; heritage
            </>
          }
          className="mb-8 md:mb-8"
        />

        <Reveal delay={0.1}>
          <p className="leading-relaxed text-mist">
            Maryam Y. Yusuf grew up between her grandmother's smoke-perfumed pots
            and a stack of borrowed French cookbooks — and never chose between
            them. After classical training and years on the pass in Lagos
            fine-dining kitchens, she founded Miemee Foods to cook the food she
            believes in: Nigerian at its soul, precise in its technique,
            generous on the plate.
          </p>
          <p className="mt-5 leading-relaxed text-mist">
            Today her team caters weddings, corporate events and private dinners
            across Nigeria, while the Miemee Studio Kitchen in Lekki hosts
            tastings, chef's-table evenings and hands-on masterclasses.
          </p>
        </Reveal>

        <Reveal delay={0.15} className="mt-9 grid gap-5 sm:grid-cols-2">
          <div className="rounded-3xl border border-line bg-cream p-6">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand text-white">
              <Target size={20} strokeWidth={1.8} aria-hidden="true" />
            </span>
            <h3 className="mt-4 font-display text-lg text-charcoal">Mission</h3>
            <p className="mt-2 text-sm leading-relaxed text-mist">
              To make every gathering unforgettable through food that honours
              its ingredients and the people it feeds.
            </p>
          </div>
          <div className="rounded-3xl border border-line bg-cream p-6">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-charcoal text-cream">
              <Compass size={20} strokeWidth={1.8} aria-hidden="true" />
            </span>
            <h3 className="mt-4 font-display text-lg text-charcoal">Vision</h3>
            <p className="mt-2 text-sm leading-relaxed text-mist">
              A West African culinary brand recognised worldwide for elegance,
              warmth and uncompromising standards.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.2} className="mt-9 flex items-center gap-4">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-tint text-brand">
            <UtensilsCrossed size={20} strokeWidth={1.8} aria-hidden="true" />
          </span>
          <div>
            <p className="font-display text-lg italic text-charcoal">
              {SITE.chef}
            </p>
            <p className="text-xs uppercase tracking-[0.2em] text-mist">
              Founder &amp; Executive Chef
            </p>
          </div>
        </Reveal>
      </div>
    </div>
  </section>
);
