import { AnimatePresence, motion } from "framer-motion";
import { ChefHat } from "lucide-react";

interface LoadingScreenProps {
  visible: boolean;
}

/** Full-screen curtain shown while the site prepares, lifting away elegantly. */
export const LoadingScreen = ({ visible }: LoadingScreenProps) => (
  <AnimatePresence>
    {visible && (
      <motion.div
        key="loading-screen"
        role="status"
        aria-label="Loading Miemee Foods"
        className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-charcoal"
        exit={{ y: "-100%" }}
        transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
      >
        <motion.span
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="flex h-16 w-16 items-center justify-center rounded-2xl bg-brand text-white shadow-float"
        >
          <ChefHat size={30} strokeWidth={1.6} aria-hidden="true" />
        </motion.span>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 font-display text-3xl text-cream"
        >
          Miemee<span className="italic text-brand"> Foods</span>
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mt-2 text-xs uppercase tracking-[0.4em] text-cream/50"
        >
          Setting the table
        </motion.p>

        <div className="mt-8 h-px w-28 overflow-hidden bg-cream/15">
          <motion.div
            className="h-full w-full origin-left bg-brand"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.4, ease: "easeInOut" }}
          />
        </div>
      </motion.div>
    )}
  </AnimatePresence>
);
