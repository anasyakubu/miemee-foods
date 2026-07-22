import { useState } from "react";
import { SectionTitle, Accent } from "@/components/ui/SectionTitle";
import { Reveal } from "@/components/ui/Reveal";
import { FAQItem } from "@/components/cards/FAQItem";
import { FAQS } from "@/data/faqs";

export const FAQ = () => {
  const [openId, setOpenId] = useState<string | null>(FAQS[0]?.id ?? null);

  return (
    <section id="faq" className="section bg-white">
      <div className="container-x">
        <SectionTitle
          eyebrow="Common Questions"
          title={
            <>
              Before you <Accent>ask</Accent>
            </>
          }
          description="The questions every host asks us — answered plainly. Anything else, we're one message away."
        />

        <Reveal className="mx-auto max-w-3xl space-y-4">
          {FAQS.map((item) => (
            <FAQItem
              key={item.id}
              item={item}
              open={openId === item.id}
              onToggle={() =>
                setOpenId((current) => (current === item.id ? null : item.id))
              }
            />
          ))}
        </Reveal>
      </div>
    </section>
  );
};
