import { useState } from "react";
import type { FormEvent } from "react";
import { CheckCircle2, ChefHat, MapPin, Send } from "lucide-react";
import { FOOTER_LINKS, SOCIAL_LINKS } from "@/data/navigation";
import { SERVICES } from "@/data/services";
import { SITE } from "@/constants";

const EMAIL_PATTERN = /^\S+@\S+\.\S+$/;

export const Footer = () => {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [error, setError] = useState("");

  const handleSubscribe = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!EMAIL_PATTERN.test(email)) {
      setError("Enter a valid email address.");
      return;
    }
    setError("");
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="bg-charcoal text-cream/80">
      <div className="container-x grid gap-12 py-16 md:grid-cols-2 md:py-20 xl:grid-cols-[1.3fr_0.8fr_0.8fr_1.1fr]">
        {/* Brand */}
        <div>
          <a href="#home" className="flex items-center gap-2.5" aria-label="Miemee Foods — back to top">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand text-white">
              <ChefHat size={20} strokeWidth={1.8} aria-hidden="true" />
            </span>
            <span className="font-display text-2xl font-semibold text-cream">
              Miemee<span className="italic text-brand"> Foods</span>
            </span>
          </a>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-cream/60">
            {SITE.description}
          </p>
          <p className="mt-5 flex items-start gap-2 text-sm text-cream/60">
            <MapPin size={16} className="mt-0.5 shrink-0 text-brand" aria-hidden="true" />
            {SITE.address}
          </p>
          <div className="mt-6 flex gap-3">
            {SOCIAL_LINKS.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-cream/15 text-cream/70 transition-all hover:border-brand hover:bg-brand hover:text-white"
              >
                <social.icon size={16} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        {/* Quick links */}
        <nav aria-label="Quick links">
          <h3 className="font-display text-lg text-cream">Quick Links</h3>
          <ul className="mt-5 space-y-3">
            {FOOTER_LINKS.map((link) => (
              <li key={link.href + link.label}>
                <a
                  href={link.href}
                  className="text-sm text-cream/60 transition-colors hover:text-brand"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Services */}
        <nav aria-label="Services">
          <h3 className="font-display text-lg text-cream">Services</h3>
          <ul className="mt-5 space-y-3">
            {SERVICES.slice(0, 6).map((service) => (
              <li key={service.id}>
                <a
                  href="#services"
                  className="text-sm text-cream/60 transition-colors hover:text-brand"
                >
                  {service.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Newsletter */}
        <div>
          <h3 className="font-display text-lg text-cream">From Maryam's Kitchen</h3>
          <p className="mt-5 text-sm leading-relaxed text-cream/60">
            One thoughtful email a month — seasonal menus, class dates and a recipe
            worth cooking.
          </p>
          {subscribed ? (
            <p className="mt-5 flex items-center gap-2 rounded-2xl border border-brand/40 bg-brand/10 px-4 py-3 text-sm text-cream">
              <CheckCircle2 size={16} className="text-brand" aria-hidden="true" />
              You're on the list. Welcome to the table.
            </p>
          ) : (
            <form onSubmit={handleSubscribe} className="mt-5" noValidate>
              <div className="flex overflow-hidden rounded-full border border-cream/15 bg-white/5 focus-within:border-brand">
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="Your email address"
                  className="w-full bg-transparent px-5 py-3 text-sm text-cream placeholder:text-cream/40 focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Subscribe to the newsletter"
                  className="flex items-center justify-center bg-brand px-5 text-white transition-colors hover:bg-brand-dark"
                >
                  <Send size={16} aria-hidden="true" />
                </button>
              </div>
              {error && <p className="mt-2 text-xs text-brand">{error}</p>}
            </form>
          )}
        </div>
      </div>

      <div className="border-t border-cream/10">
        <div className="container-x flex flex-col items-center justify-between gap-3 py-6 text-xs text-cream/50 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {SITE.name}. All rights reserved.
          </p>
          <p>
            Crafted with care in Lagos by Chef {SITE.chef}.
          </p>
        </div>
      </div>
    </footer>
  );
};
