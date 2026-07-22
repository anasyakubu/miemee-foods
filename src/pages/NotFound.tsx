import { Link } from "react-router-dom";
import { ChefHat, Home } from "lucide-react";
import { SEO } from "@/components/layout/SEO";
import { SITE } from "@/constants";

const NotFound = () => (
  <>
    <SEO
      title={`Page not found | ${SITE.name}`}
      description="The page you were looking for isn't on the menu."
      path="/404"
    />
    <section className="flex min-h-screen flex-col items-center justify-center bg-cream px-6 pt-24 text-center">
      <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-tint text-brand">
        <ChefHat size={30} strokeWidth={1.6} aria-hidden="true" />
      </span>
      <h1 className="mt-8 font-display text-7xl text-charcoal md:text-8xl">404</h1>
      <p className="mt-4 font-display text-2xl italic text-charcoal">
        This plate isn't on the menu.
      </p>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-mist">
        The page you were looking for has been cleared away. Head back to the
        table and we'll take care of the rest.
      </p>
      <Link
        to="/"
        className="mt-9 inline-flex items-center gap-2 rounded-full bg-brand px-7 py-3.5 text-sm font-semibold tracking-wide text-white shadow-card transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-dark hover:shadow-float focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
      >
        <Home size={16} aria-hidden="true" />
        Back to the table
      </Link>
    </section>
  </>
);

export default NotFound;
