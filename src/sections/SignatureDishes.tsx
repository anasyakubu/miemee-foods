import { motion } from "framer-motion";
import { SectionTitle, Accent } from "@/components/ui/SectionTitle";
import { DishCard } from "@/components/cards/DishCard";
import { DISHES } from "@/data/dishes";
import { fadeUp, stagger, viewport } from "@/utils/motion";

export const SignatureDishes = () => (
  <section id="dishes" className="section bg-white">
    <div className="container-x">
      <SectionTitle
        eyebrow="Featured Menu"
        title={
          <>
            Signature dishes, plated with <Accent>intention</Accent>
          </>
        }
        description="A taste of the Miemee table — familiar flavours from home, refined with modern technique and served like they matter. Because they do."
      />

      <motion.div
        variants={stagger(0.1)}
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        className="grid gap-7 md:grid-cols-2 xl:grid-cols-3"
      >
        {DISHES.map((dish) => (
          <motion.div key={dish.id} variants={fadeUp(0, 32)}>
            <DishCard dish={dish} />
          </motion.div>
        ))}
      </motion.div>
    </div>
  </section>
);
