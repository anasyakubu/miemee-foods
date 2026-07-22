import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import { SectionTitle, Accent } from "@/components/ui/SectionTitle";
import { Reveal } from "@/components/ui/Reveal";
import { TestimonialCard } from "@/components/cards/TestimonialCard";
import { TESTIMONIALS } from "@/data/testimonials";

export const Testimonials = () => (
  <section id="testimonials" className="section bg-cream">
    <div className="container-x">
      <SectionTitle
        eyebrow="Testimonials"
        title={
          <>
            Words from a <Accent>well-fed</Accent> crowd
          </>
        }
        description="Brides, birthday celebrants, planners and students — the people who trust Miemee Foods with their biggest days."
      />

      <Reveal>
        <Swiper
          modules={[Autoplay, Pagination]}
          className="testimonial-swiper"
          spaceBetween={28}
          slidesPerView={1}
          breakpoints={{
            768: { slidesPerView: 2 },
            1280: { slidesPerView: 3 },
          }}
          autoplay={{ delay: 4500, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          loop
        >
          {TESTIMONIALS.map((testimonial) => (
            <SwiperSlide key={testimonial.id} className="!h-auto">
              <TestimonialCard testimonial={testimonial} />
            </SwiperSlide>
          ))}
        </Swiper>
      </Reveal>
    </div>
  </section>
);
