import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { cn } from "@/utils/cn";
import type { FaqItem as FaqItemType } from "@/types";

interface FAQItemProps {
  item: FaqItemType;
  open: boolean;
  onToggle: () => void;
}

export const FAQItem = ({ item, open, onToggle }: FAQItemProps) => (
  <div
    className={cn(
      "overflow-hidden rounded-3xl border bg-white transition-all duration-300",
      open ? "border-brand/30 shadow-card" : "border-line shadow-soft"
    )}
  >
    <button
      type="button"
      onClick={onToggle}
      aria-expanded={open}
      aria-controls={`faq-panel-${item.id}`}
      className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left md:px-8"
    >
      <span className="font-display text-lg text-charcoal">{item.question}</span>
      <span
        className={cn(
          "flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all duration-300",
          open ? "rotate-180 bg-brand text-white" : "bg-cream text-charcoal"
        )}
        aria-hidden="true"
      >
        <ChevronDown size={16} />
      </span>
    </button>
    <AnimatePresence initial={false}>
      {open && (
        <motion.div
          id={`faq-panel-${item.id}`}
          key="content"
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="overflow-hidden"
        >
          <p className="px-6 pb-6 text-sm leading-relaxed text-mist md:px-8">
            {item.answer}
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  </div>
);
