# Miemee Foods — Premium Culinary Portfolio

A premium, mobile-first culinary portfolio website for **Miemee Foods**, the
studio of **Chef Maryam Y. Yusuf** — private chef, event caterer and culinary
educator in Lagos, Nigeria.

Built to feel like a Michelin-calibre brand: editorial typography (Playfair
Display + Poppins), a warm-orange-on-white palette, soft shadows, glass
accents and subtle Framer Motion animation throughout.

## Tech stack

- React 19 + TypeScript
- Vite
- Tailwind CSS (no gradients, custom design tokens)
- React Router
- Framer Motion
- Lucide React icons
- React CountUp (animated statistics)
- SwiperJS (testimonial slider)
- React Hook Form (validated contact form)
- React Helmet (SEO)
- clsx

## Getting started

```bash
npm install
npm run dev
```

The site runs at `http://localhost:5173`.

Other scripts:

```bash
npm run build     # type-check and build for production
npm run preview   # preview the production build
```

## Highlights

- Loading screen, scroll progress bar, sticky glass navbar, back-to-top and
  floating WhatsApp buttons
- Hero with arched portrait, rotating award seal, floating review card and
  animated statistics
- Signature dishes, services, awards and "why choose us" card grids
- Animated vertical experience timeline
- Masonry gallery with keyboard-accessible lightbox
- Autoplaying testimonial slider with custom pagination
- Cooking class cards and three-tier catering pricing
- FAQ accordion with smooth height animation
- Contact form (React Hook Form validation) that opens a pre-filled WhatsApp
  enquiry — no backend required
- Fully responsive from 320px up, `prefers-reduced-motion` respected,
  lazy-loaded routes and images

## Project structure

```
src/
  components/
    cards/       # Dish, Service, Testimonial, Pricing, FAQ, Timeline, Gallery…
    layout/      # Navbar, Footer, LoadingScreen, ScrollProgressBar, SEO…
    ui/          # Button, Badge, SectionTitle, Counter, Reveal, CurveDivider
  constants/     # Site identity, contact details, business hours
  data/          # All content as typed, reusable arrays
  hooks/         # useScrolled, useLockBodyScroll
  pages/         # Home, NotFound
  sections/      # One component per page section
  styles/        # Tailwind entry + global styles
  types/         # Shared TypeScript interfaces
  utils/         # cn (clsx) and Framer Motion variant helpers
```

## Customisation

- **Identity & contact** — edit `src/constants/index.ts` (name, email, phone,
  WhatsApp number, address, hours). Replace the sample phone/WhatsApp number
  with the real one before launch.
- **Content** — every dish, service, class, package, testimonial, award, FAQ
  and gallery image lives in `src/data/`.
- **Design tokens** — colours, fonts and shadows are defined in
  `tailwind.config.ts`.

## Imagery

Photography is loaded from [Unsplash](https://unsplash.com) under the Unsplash
license. Swap the URLs in `src/data/` and `src/sections/Hero.tsx` /
`src/sections/About.tsx` for the client's own photography before launch.
