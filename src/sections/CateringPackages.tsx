import { motion } from "framer-motion";
import { SectionTitle, Accent } from "@/components/ui/SectionTitle";
import { PricingCard } from "@/components/cards/PricingCard";
import { PACKAGES } from "@/data/packages";
import { fadeUp, stagger, viewport } from "@/utils/motion";

export const CateringPackages = () => (
  <section id="packages" className="section bg-cream">
    <div className="container-x">
      <SectionTitle
        eyebrow="Catering Packages"
        title={
          <>
            Three ways to set the <Accent>table</Accent>
          </>
        }
        description="Transparent, per-guest pricing with everything in writing. Every package can be tailored once we've talked through your event."
      />

      <motion.div
        variants={stagger(0.12)}
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        className="grid items-stretch gap-8 pt-4 lg:grid-cols-3"
      >
        {PACKAGES.map((pack) => (
          <motion.div key={pack.id} variants={fadeUp(0, 32)}>
            <PricingCard pack={pack} />
          </motion.div>
        ))}
      </motion.div>

      <p className="mt-10 text-center text-sm text-mist">
        Need something in between? Every quote is built around your guest list,
        venue and menu — <a href="#contact" className="font-semibold text-brand underline-offset-4 hover:underline">tell us about your event</a>.
      </p>
    </div>
  </section>
);
