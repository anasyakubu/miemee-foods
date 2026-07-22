import { motion } from "framer-motion";
import { SectionTitle, Accent } from "@/components/ui/SectionTitle";
import { AwardCard } from "@/components/cards/AwardCard";
import { AWARDS } from "@/data/awards";
import { fadeUp, stagger, viewport } from "@/utils/motion";

export const Awards = () => (
  <section id="awards" className="section bg-cream">
    <div className="container-x">
      <SectionTitle
        eyebrow="Awards & Recognition"
        title={
          <>
            Quietly <Accent>decorated</Accent>, loudly recommended
          </>
        }
        description="Certifications that keep the kitchen honest, and recognition earned one event at a time."
      />

      <motion.div
        variants={stagger(0.08)}
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        className="grid gap-6 md:grid-cols-2 xl:grid-cols-3"
      >
        {AWARDS.map((award) => (
          <motion.div key={award.id} variants={fadeUp(0, 28)}>
            <AwardCard award={award} />
          </motion.div>
        ))}
      </motion.div>
    </div>
  </section>
);
