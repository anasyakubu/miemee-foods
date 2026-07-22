import { motion } from "framer-motion";
import { SectionTitle, Accent } from "@/components/ui/SectionTitle";
import { ServiceCard } from "@/components/cards/ServiceCard";
import { SERVICES } from "@/data/services";
import { fadeUp, stagger, viewport } from "@/utils/motion";

export const Services = () => (
  <section id="services" className="section bg-cream">
    <div className="container-x">
      <SectionTitle
        eyebrow="Culinary Services"
        title={
          <>
            Everything a great table <Accent>needs</Accent>
          </>
        }
        description="One kitchen, eight crafts. Whether it's dinner for two or a wedding for five hundred, every service carries the same standard."
      />

      <motion.div
        variants={stagger(0.07)}
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4"
      >
        {SERVICES.map((service) => (
          <motion.div key={service.id} variants={fadeUp(0, 28)}>
            <ServiceCard service={service} />
          </motion.div>
        ))}
      </motion.div>
    </div>
  </section>
);
