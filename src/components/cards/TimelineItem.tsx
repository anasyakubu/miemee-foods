import { Badge } from "@/components/ui/Badge";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/utils/cn";
import type { TimelineEvent } from "@/types";

interface TimelineItemProps {
  event: TimelineEvent;
  index: number;
}

export const TimelineItem = ({ event, index }: TimelineItemProps) => {
  const isEven = index % 2 === 0;

  return (
    <div
      className={cn(
        "relative pb-12 pl-12 last:pb-0 md:w-1/2 md:pl-0",
        isEven ? "md:pr-14 md:text-right" : "md:ml-auto md:pl-14"
      )}
    >
      {/* Dot on the timeline */}
      <span
        className={cn(
          "absolute left-4 top-1.5 h-4 w-4 -translate-x-1/2 rounded-full border-4 border-white bg-brand shadow-card",
          isEven
            ? "md:left-auto md:right-0 md:translate-x-1/2"
            : "md:left-0"
        )}
        aria-hidden="true"
      />
      <Reveal>
        <Badge>{event.year}</Badge>
        <h3 className="mt-3 font-display text-xl text-charcoal md:text-2xl">
          {event.title}
        </h3>
        <p
          className={cn(
            "mt-2.5 max-w-md text-sm leading-relaxed text-mist",
            isEven && "md:ml-auto"
          )}
        >
          {event.description}
        </p>
      </Reveal>
    </div>
  );
};
