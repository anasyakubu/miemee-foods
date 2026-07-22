import { SectionTitle, Accent } from "@/components/ui/SectionTitle";
import { TimelineItem } from "@/components/cards/TimelineItem";
import { TIMELINE } from "@/data/timeline";

export const ExperienceTimeline = () => (
  <section id="journey" className="section bg-white">
    <div className="container-x">
      <SectionTitle
        eyebrow="The Journey"
        title={
          <>
            From one gas burner to a <Accent>studio kitchen</Accent>
          </>
        }
        description="Twelve years of early mornings, late services and plates that had to be perfect. The milestones that shaped Miemee Foods."
      />

      <div className="relative mx-auto max-w-4xl">
        <div
          className="absolute left-4 top-1 h-full w-px bg-line md:left-1/2"
          aria-hidden="true"
        />
        {TIMELINE.map((event, index) => (
          <TimelineItem key={event.year} event={event} index={index} />
        ))}
      </div>
    </div>
  </section>
);
