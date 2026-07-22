import CountUp from "react-countup";
import { cn } from "@/utils/cn";

interface CounterProps {
  end: number;
  suffix?: string;
  duration?: number;
  className?: string;
  suffixClassName?: string;
}

/** Animated counter that starts when scrolled into view. */
export const Counter = ({
  end,
  suffix = "+",
  duration = 2.4,
  className,
  suffixClassName,
}: CounterProps) => (
  <span className={cn("tabular-nums", className)}>
    <CountUp end={end} duration={duration} separator="," enableScrollSpy scrollSpyOnce />
    <span className={suffixClassName}>{suffix}</span>
  </span>
);
