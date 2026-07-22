import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { fadeUp, viewport } from "@/utils/motion";

interface RevealProps {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}

/** Wraps content in a scroll-triggered fade-up reveal. */
export const Reveal = ({ children, delay = 0, y = 32, className }: RevealProps) => (
  <motion.div
    className={className}
    variants={fadeUp(delay, y)}
    initial="hidden"
    whileInView="visible"
    viewport={viewport}
  >
    {children}
  </motion.div>
);
