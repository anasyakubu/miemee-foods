import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChefHat, Menu, Phone, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { NAV_LINKS, SOCIAL_LINKS } from "@/data/navigation";
import { SITE } from "@/constants";
import { useScrolled } from "@/hooks/useScrolled";
import { useLockBodyScroll } from "@/hooks/useLockBodyScroll";
import { fadeUp, stagger } from "@/utils/motion";
import { cn } from "@/utils/cn";

const Logo = ({ onClick }: { onClick?: () => void }) => (
  <a
    href="#home"
    onClick={onClick}
    className="flex items-center gap-2.5"
    aria-label="Miemee Foods — back to top"
  >
    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand text-white shadow-card">
      <ChefHat size={20} strokeWidth={1.8} aria-hidden="true" />
    </span>
    <span className="font-display text-2xl font-semibold text-charcoal">
      Miemee<span className="italic text-brand"> Foods</span>
    </span>
  </a>
);

export const Navbar = () => {
  const scrolled = useScrolled(32);
  const [open, setOpen] = useState(false);
  useLockBodyScroll(open);

  const close = () => setOpen(false);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-40 transition-all duration-300",
          scrolled
            ? "bg-white/85 py-3 shadow-soft backdrop-blur-md"
            : "bg-transparent py-5"
        )}
      >
        <div className="container-x flex items-center justify-between">
          <Logo />

          <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="group relative text-sm font-medium text-ink transition-colors hover:text-brand"
              >
                {link.label}
                <span
                  className="absolute -bottom-1 left-0 h-0.5 w-0 rounded-full bg-brand transition-all duration-300 group-hover:w-full"
                  aria-hidden="true"
                />
              </a>
            ))}
          </nav>

          <div className="hidden lg:block">
            <Button href="#contact">
              Book Catering
              <ArrowRight size={16} aria-hidden="true" />
            </Button>
          </div>

          <button
            type="button"
            onClick={() => setOpen(true)}
            className="rounded-xl border border-line bg-white/70 p-2.5 text-charcoal backdrop-blur transition-colors hover:border-brand hover:text-brand lg:hidden"
            aria-label="Open menu"
            aria-expanded={open}
          >
            <Menu size={20} aria-hidden="true" />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              key="backdrop"
              className="fixed inset-0 z-40 bg-charcoal/50 backdrop-blur-sm lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={close}
            />
            <motion.aside
              key="drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Menu"
              className="fixed inset-y-0 right-0 z-50 flex w-[86%] max-w-sm flex-col overflow-y-auto bg-white p-6 shadow-float lg:hidden"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="flex items-center justify-between">
                <Logo onClick={close} />
                <button
                  type="button"
                  onClick={close}
                  className="rounded-xl border border-line p-2.5 text-charcoal transition-colors hover:border-brand hover:text-brand"
                  aria-label="Close menu"
                >
                  <X size={20} aria-hidden="true" />
                </button>
              </div>

              <motion.nav
                variants={stagger(0.06, 0.1)}
                initial="hidden"
                animate="visible"
                className="mt-10 flex flex-col gap-1"
                aria-label="Mobile"
              >
                {NAV_LINKS.map((link) => (
                  <motion.a
                    key={link.href}
                    variants={fadeUp(0, 16)}
                    href={link.href}
                    onClick={close}
                    className="rounded-xl px-4 py-3 font-display text-2xl text-charcoal transition-colors hover:bg-cream hover:text-brand"
                  >
                    {link.label}
                  </motion.a>
                ))}
              </motion.nav>

              <div className="mt-auto space-y-5 pt-10">
                <Button href="#contact" onClick={close} className="w-full" size="lg">
                  Book Catering
                  <ArrowRight size={16} aria-hidden="true" />
                </Button>
                <a
                  href={`tel:${SITE.phone.replace(/\s/g, "")}`}
                  className="flex items-center justify-center gap-2 text-sm font-medium text-mist transition-colors hover:text-brand"
                >
                  <Phone size={15} aria-hidden="true" />
                  {SITE.phone}
                </a>
                <div className="flex items-center justify-center gap-3">
                  {SOCIAL_LINKS.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink transition-all hover:border-brand hover:bg-brand hover:text-white"
                    >
                      <social.icon size={16} aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
};
