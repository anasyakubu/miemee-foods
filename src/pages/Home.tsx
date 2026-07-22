import { useEffect } from "react";
import { SEO } from "@/components/layout/SEO";
import { SITE } from "@/constants";
import { Hero } from "@/sections/Hero";
import { About } from "@/sections/About";
import { SignatureDishes } from "@/sections/SignatureDishes";
import { Services } from "@/sections/Services";
import { ExperienceTimeline } from "@/sections/ExperienceTimeline";
import { Awards } from "@/sections/Awards";
import { Gallery } from "@/sections/Gallery";
import { Testimonials } from "@/sections/Testimonials";
import { CookingClasses } from "@/sections/CookingClasses";
import { CateringPackages } from "@/sections/CateringPackages";
import { WhyChoose } from "@/sections/WhyChoose";
import { Statistics } from "@/sections/Statistics";
import { FAQ } from "@/sections/FAQ";
import { Contact } from "@/sections/Contact";

const Home = () => {
  // Support deep links like /#packages arriving from other routes.
  useEffect(() => {
    if (!window.location.hash) return;
    const target = document.querySelector(window.location.hash);
    target?.scrollIntoView({ behavior: "smooth" });
  }, []);

  return (
    <>
      <SEO
        title={`${SITE.name} | Chef ${SITE.chef} — Private Chef & Catering, Lagos`}
        description={SITE.description}
      />
      <Hero />
      <About />
      <SignatureDishes />
      <Services />
      <ExperienceTimeline />
      <Awards />
      <Gallery />
      <Testimonials />
      <CookingClasses />
      <CateringPackages />
      <WhyChoose />
      <Statistics />
      <FAQ />
      <Contact />
    </>
  );
};

export default Home;
