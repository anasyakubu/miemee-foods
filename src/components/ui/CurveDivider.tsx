import { cn } from "@/utils/cn";

interface CurveDividerProps {
  /** Tailwind text-* class controlling the curve colour (fills with currentColor). */
  className?: string;
  flip?: boolean;
}

/** A soft asymmetric curve used as a creative divider between sections. */
export const CurveDivider = ({ className, flip = false }: CurveDividerProps) => (
  <div aria-hidden="true" className={cn("pointer-events-none leading-[0]", className)}>
    <svg
      viewBox="0 0 1440 64"
      preserveAspectRatio="none"
      className={cn("block h-10 w-full md:h-16", flip && "rotate-180")}
    >
      <path
        d="M0 64C240 10 480 0 720 12C960 24 1200 54 1440 30V64H0Z"
        fill="currentColor"
      />
    </svg>
  </div>
);
