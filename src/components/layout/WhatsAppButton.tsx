import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { WHATSAPP_URL } from "@/constants";

/** Floating WhatsApp chat button, always within thumb's reach. */
export const WhatsAppButton = () => (
  <motion.a
    href={WHATSAPP_URL}
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Chat with Miemee Foods on WhatsApp"
    initial={{ opacity: 0, scale: 0.6 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ delay: 2.2, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
    whileHover={{ scale: 1.08 }}
    whileTap={{ scale: 0.95 }}
    className="fixed bottom-6 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-float md:right-8"
  >
    <span
      className="absolute inset-0 animate-ping rounded-full bg-[#25D366]/40"
      aria-hidden="true"
    />
    <MessageCircle size={24} strokeWidth={2} aria-hidden="true" />
  </motion.a>
);
