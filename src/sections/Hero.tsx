import { motion } from "framer-motion";
import { ArrowRight, ChefHat, Images, Star } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Accent } from "@/components/ui/SectionTitle";
import { Counter } from "@/components/ui/Counter";
import { CurveDivider } from "@/components/ui/CurveDivider";
import { fadeUp, stagger } from "@/utils/motion";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=1100&q=80";

const REVIEW_AVATARS = [
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&h=120&q=80",
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&h=120&q=80",
  "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=120&h=120&q=80",
];

const HERO_STATS = [
  { id: "years", value: 12, suffix: "+", label: "Years Experience" },
  { id: "events", value: 480, suffix: "+", label: "Events Catered" },
  { id: "recipes", value: 200, suffix: "+", label: "Signature Recipes" },
];

export const Hero = () => (
  <section id="home" className="relative overflow-hidden bg-cream pb-10 pt-32 md:pt-40 lg:pb-0">
    {/* Quiet decorative shapes — solid tints only, no gradients */}
    <div
      className="absolute -right-40 -top-40 h-[28rem] w-[28rem] rounded-full bg-beige/80"
      aria-hidden="true"
    />
    <div
      className="absolute -left-24 bottom-24 h-64 w-64 rounded-full bg-brand-tint/70"
      aria-hidden="true"
    />

    <div className="container-x relative grid items-center gap-16 pb-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:pb-28">
      {/* Copy */}
      <motion.div variants={stagger(0.12)} initial="hidden" animate="visible">
        <motion.span variants={fadeUp(0, 20)} className="eyebrow">
          <span className="h-px w-8 bg-brand" aria-hidden="true" />
          Chef · Caterer · Educator
        </motion.span>

        <motion.h1
          variants={fadeUp(0, 28)}
          className="mt-6 font-display text-[2.75rem] leading-[1.08] text-charcoal sm:text-6xl xl:text-7xl"
        >
          Crafting <Accent>Memorable</Accent>
          <br />
          Culinary Experiences
        </motion.h1>

        <motion.p
          variants={fadeUp(0, 28)}
          className="mt-7 max-w-xl text-base leading-relaxed text-mist md:text-lg"
        >
          From intimate private dinners to five-hundred-guest celebrations, Chef
          Maryam Y. Yusuf brings modern technique and the warmth of Nigerian
          hospitality to every plate.
        </motion.p>

        <motion.div variants={fadeUp(0, 28)} className="mt-9 flex flex-wrap gap-4">
          <Button href="#contact" size="lg">
            Book Catering
            <ArrowRight size={17} aria-hidden="true" />
          </Button>
          <Button href="#gallery" variant="outline" size="lg">
            <Images size={17} aria-hidden="true" />
            View Portfolio
          </Button>
        </motion.div>

        <motion.dl
          variants={fadeUp(0, 28)}
          className="mt-12 flex flex-wrap gap-x-10 gap-y-6"
        >
          {HERO_STATS.map((stat) => (
            <div key={stat.id}>
              <dt className="sr-only">{stat.label}</dt>
              <dd>
                <Counter
                  end={stat.value}
                  suffix={stat.suffix}
                  className="font-display text-3xl font-semibold text-charcoal md:text-4xl"
                  suffixClassName="text-brand"
                />
                <p className="mt-1 text-xs font-medium uppercase tracking-[0.2em] text-mist">
                  {stat.label}
                </p>
              </dd>
            </div>
          ))}
        </motion.dl>
      </motion.div>

      {/* Portrait */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className="relative mx-auto w-full max-w-md lg:max-w-lg"
      >
        {/* Arch backdrop */}
        <div
          className="absolute inset-x-8 bottom-0 top-12 rounded-t-full bg-beige"
          aria-hidden="true"
        />

        <img
          src={HERO_IMAGE}
          alt="Chef Maryam Y. Yusuf at work in the Miemee studio kitchen"
          className="relative z-10 aspect-[4/5] w-full rounded-b-[2.5rem] rounded-t-full object-cover shadow-float"
        />

        {/* Rotating award seal */}
        <div className="absolute -top-6 right-2 z-20 sm:-right-4" aria-hidden="true">
          <div className="relative flex h-28 w-28 items-center justify-center">
            <motion.svg
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              viewBox="0 0 120 120"
              className="absolute inset-0 h-full w-full"
            >
              <defs>
                <path
                  id="miemee-seal-path"
                  d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0"
                />
              </defs>
              <circle cx="60" cy="60" r="58" className="fill-white" />
              <text
                className="fill-charcoal"
                style={{ fontSize: "10.5px", letterSpacing: "0.14em" }}
              >
                <textPath href="#miemee-seal-path">
                  MIEMEE FOODS · AWARD-WINNING CHEF ·
                </textPath>
              </text>
            </motion.svg>
            <span className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full bg-brand text-white shadow-card">
              <ChefHat size={22} strokeWidth={1.8} />
            </span>
          </div>
        </div>

        {/* Years-of-craft badge */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.7, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="absolute left-0 top-14 z-20 -rotate-3 rounded-2xl bg-charcoal px-5 py-4 text-cream shadow-card sm:-left-6"
        >
          <p className="font-display text-2xl font-semibold text-brand">12+</p>
          <p className="mt-0.5 text-[0.65rem] font-medium uppercase tracking-[0.2em] text-cream/70">
            Years of craft
          </p>
        </motion.div>

        {/* Floating review card */}
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="glass absolute -bottom-6 left-1/2 z-20 w-[86%] -translate-x-1/2 rounded-2xl p-4 shadow-card sm:left-0 sm:w-auto sm:-translate-x-6"
        >
          <div className="flex items-center gap-4">
            <div className="flex -space-x-2.5">
              {REVIEW_AVATARS.map((src, index) => (
                <img
                  key={src}
                  src={src}
                  alt=""
                  aria-hidden="true"
                  className="h-9 w-9 rounded-full border-2 border-white object-cover"
                  style={{ zIndex: REVIEW_AVATARS.length - index }}
                />
              ))}
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <div className="flex gap-0.5" aria-hidden="true">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star key={index} size={12} className="fill-brand text-brand" />
                  ))}
                </div>
                <span className="text-sm font-semibold text-charcoal">4.9/5</span>
              </div>
              <p className="mt-0.5 text-xs text-mist">Trusted by 1,500+ happy clients</p>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>

    {/* Creative divider into the next (white) section */}
    <CurveDivider className="relative z-10 text-white" />
  </section>
);
