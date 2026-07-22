import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { SectionTitle, Accent } from "@/components/ui/SectionTitle";
import { Reveal } from "@/components/ui/Reveal";
import { GalleryCard } from "@/components/cards/GalleryCard";
import { GALLERY } from "@/data/gallery";
import { useLockBodyScroll } from "@/hooks/useLockBodyScroll";

export const Gallery = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  useLockBodyScroll(activeIndex !== null);

  const close = useCallback(() => setActiveIndex(null), []);

  const next = useCallback(
    () =>
      setActiveIndex((current) =>
        current === null ? current : (current + 1) % GALLERY.length
      ),
    []
  );

  const previous = useCallback(
    () =>
      setActiveIndex((current) =>
        current === null
          ? current
          : (current - 1 + GALLERY.length) % GALLERY.length
      ),
    []
  );

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowRight") next();
      if (event.key === "ArrowLeft") previous();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, close, next, previous]);

  const activeImage = activeIndex === null ? null : GALLERY[activeIndex];

  return (
    <section id="gallery" className="section bg-white">
      <div className="container-x">
        <SectionTitle
          eyebrow="Gallery"
          title={
            <>
              Moments from the <Accent>pass</Accent>
            </>
          }
          description="Tables we've set, plates we've sent and rooms we've fed — a glimpse of the Miemee portfolio."
        />

        <Reveal>
          <div className="columns-2 gap-5 lg:columns-3">
            {GALLERY.map((image, index) => (
              <GalleryCard
                key={image.id}
                image={image}
                onOpen={() => setActiveIndex(index)}
              />
            ))}
          </div>
        </Reveal>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {activeImage && (
          <motion.div
            key="lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={activeImage.caption}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-charcoal/90 p-4 backdrop-blur-sm md:p-10"
            onClick={close}
          >
            <button
              type="button"
              onClick={close}
              aria-label="Close preview"
              className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-brand"
            >
              <X size={20} aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                previous();
              }}
              aria-label="Previous image"
              className="absolute left-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-brand md:left-8"
            >
              <ChevronLeft size={20} aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                next();
              }}
              aria-label="Next image"
              className="absolute right-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-brand md:right-8"
            >
              <ChevronRight size={20} aria-hidden="true" />
            </button>

            <motion.figure
              key={activeImage.id}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="max-h-full max-w-4xl"
              onClick={(event) => event.stopPropagation()}
            >
              <img
                src={activeImage.src}
                alt={activeImage.alt}
                className="max-h-[78vh] w-auto rounded-3xl object-contain shadow-float"
              />
              <figcaption className="mt-4 text-center text-sm text-cream/80">
                {activeImage.caption}
              </figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
