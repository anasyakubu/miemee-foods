import { motion } from "framer-motion";
import { SectionTitle, Accent } from "@/components/ui/SectionTitle";
import { FeatureCard } from "@/components/cards/FeatureCard";
import { FEATURES } from "@/data/features";
import { fadeUp, stagger, viewport } from "@/utils/motion";

export const WhyChoose = () => (
  <section id="why" className="section bg-white">
    <div className="container-x">
      <SectionTitle
        eyebrow="Why Miemee Foods"
        title={
          <>
            The standard behind every <Accent>plate</Accent>
          </>
        }
        description="Six promises we keep at every event, every class and every delivery — no exceptions, no shortcuts."
      />

      <motion.div
        variants={stagger(0.07)}
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        className="grid gap-6 md:grid-cols-2 xl:grid-cols-3"
      >
        {FEATURES.map((feature) => (
          <motion.div key={feature.id} variants={fadeUp(0, 24)}>
            <FeatureCard feature={feature} />
          </motion.div>
        ))}
      </motion.div>
    </div>
  </section>
);
