import { motion } from "framer-motion";
import { SectionTitle, Accent } from "@/components/ui/SectionTitle";
import { ClassCard } from "@/components/cards/ClassCard";
import { CLASSES } from "@/data/classes";
import { fadeUp, stagger, viewport } from "@/utils/motion";

export const CookingClasses = () => (
  <section id="classes" className="section bg-white">
    <div className="container-x">
      <SectionTitle
        eyebrow="Cooking Classes"
        title={
          <>
            Learn to cook like you <Accent>mean it</Accent>
          </>
        }
        description="Small groups, real technique and everything tasted at the end. Upcoming sessions at the Miemee Studio Kitchen, Lekki."
      />

      <motion.div
        variants={stagger(0.09)}
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4"
      >
        {CLASSES.map((cookingClass) => (
          <motion.div key={cookingClass.id} variants={fadeUp(0, 28)}>
            <ClassCard cookingClass={cookingClass} />
          </motion.div>
        ))}
      </motion.div>
    </div>
  </section>
);
