import { motion, useScroll, useSpring } from "framer-motion";

/** Thin orange bar along the top of the viewport showing reading progress. */
export const ScrollProgressBar = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    mass: 0.3,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-50 h-1 origin-left bg-brand"
      style={{ scaleX }}
    />
  );
};
