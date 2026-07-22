import { Maximize2 } from "lucide-react";
import type { GalleryImage } from "@/types";

interface GalleryCardProps {
  image: GalleryImage;
  onOpen: () => void;
}

export const GalleryCard = ({ image, onOpen }: GalleryCardProps) => (
  <button
    type="button"
    onClick={onOpen}
    className="group relative mb-5 block w-full overflow-hidden rounded-3xl shadow-soft transition-shadow duration-500 hover:shadow-float focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
    aria-label={`View larger: ${image.alt}`}
  >
    <img
      src={image.src}
      alt={image.alt}
      loading="lazy"
      className="w-full object-cover transition-transform duration-700 group-hover:scale-105"
    />
    <span className="absolute inset-0 bg-charcoal/0 transition-colors duration-500 group-hover:bg-charcoal/40" />
    <span className="absolute inset-x-0 bottom-0 flex translate-y-3 items-center justify-between p-5 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
      <span className="text-left text-sm font-medium text-white">{image.caption}</span>
      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-charcoal">
        <Maximize2 size={15} aria-hidden="true" />
      </span>
    </span>
  </button>
);
