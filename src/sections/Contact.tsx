import { useState } from "react";
import { useForm } from "react-hook-form";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { SectionTitle, Accent } from "@/components/ui/SectionTitle";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { SOCIAL_LINKS } from "@/data/navigation";
import { BUSINESS_HOURS, SITE } from "@/constants";
import { cn } from "@/utils/cn";

interface ContactFormValues {
  name: string;
  email: string;
  phone: string;
  eventDate: string;
  message: string;
}

const inputClasses = (hasError: boolean) =>
  cn(
    "w-full rounded-xl border bg-cream/60 px-4 py-3 text-sm text-charcoal outline-none transition-all placeholder:text-mist/70",
    hasError
      ? "border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-200"
      : "border-line focus:border-brand focus:ring-2 focus:ring-brand/20"
  );

const FieldError = ({ message }: { message?: string }) =>
  message ? <p className="mt-1.5 text-xs text-red-500">{message}</p> : null;

export const Contact = () => {
  const [sent, setSent] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>();

  const onSubmit = (values: ContactFormValues) => {
    const text = [
      `Hello Miemee Foods! My name is ${values.name}.`,
      `I'd like to enquire about an event on ${values.eventDate}.`,
      values.message,
      `You can reach me on ${values.phone} or ${values.email}.`,
    ].join("\n\n");

    window.open(
      `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer"
    );
    setSent(true);
    reset();
  };

  return (
    <section id="contact" className="section bg-cream">
      <div className="container-x">
        <SectionTitle
          eyebrow="Get In Touch"
          title={
            <>
              Let's plan something <Accent>delicious</Accent>
            </>
          }
          description="Share a few details about your event and we'll reply within one business day with availability and a first-draft menu direction."
        />

        <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          {/* Form */}
          <Reveal>
            <div className="h-full rounded-3xl border border-line bg-white p-6 shadow-soft md:p-10">
              {sent ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="flex h-full flex-col items-center justify-center py-16 text-center"
                >
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-brand-tint text-brand">
                    <CheckCircle2 size={30} aria-hidden="true" />
                  </span>
                  <h3 className="mt-6 font-display text-2xl text-charcoal">
                    Enquiry on its way
                  </h3>
                  <p className="mt-3 max-w-sm text-sm leading-relaxed text-mist">
                    Your message opened in WhatsApp — press send there and we'll
                    take it from the top of the queue.
                  </p>
                  <Button
                    variant="outline"
                    className="mt-8"
                    onClick={() => setSent(false)}
                  >
                    Send another enquiry
                  </Button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} noValidate>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-2 block text-xs font-semibold uppercase tracking-wider text-ink"
                      >
                        Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        placeholder="Your full name"
                        autoComplete="name"
                        aria-invalid={Boolean(errors.name)}
                        className={inputClasses(Boolean(errors.name))}
                        {...register("name", {
                          required: "Please tell us your name.",
                          minLength: {
                            value: 2,
                            message: "Names need at least 2 characters.",
                          },
                        })}
                      />
                      <FieldError message={errors.name?.message} />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-2 block text-xs font-semibold uppercase tracking-wider text-ink"
                      >
                        Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        placeholder="you@example.com"
                        autoComplete="email"
                        aria-invalid={Boolean(errors.email)}
                        className={inputClasses(Boolean(errors.email))}
                        {...register("email", {
                          required: "An email address helps us reply.",
                          pattern: {
                            value: /^\S+@\S+\.\S+$/,
                            message: "That email doesn't look right.",
                          },
                        })}
                      />
                      <FieldError message={errors.email?.message} />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="mb-2 block text-xs font-semibold uppercase tracking-wider text-ink"
                      >
                        Phone
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        placeholder="+234 800 000 0000"
                        autoComplete="tel"
                        aria-invalid={Boolean(errors.phone)}
                        className={inputClasses(Boolean(errors.phone))}
                        {...register("phone", {
                          required: "Add a number we can call.",
                          minLength: {
                            value: 7,
                            message: "That number looks too short.",
                          },
                        })}
                      />
                      <FieldError message={errors.phone?.message} />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-date"
                        className="mb-2 block text-xs font-semibold uppercase tracking-wider text-ink"
                      >
                        Event date
                      </label>
                      <input
                        id="contact-date"
                        type="date"
                        aria-invalid={Boolean(errors.eventDate)}
                        className={inputClasses(Boolean(errors.eventDate))}
                        {...register("eventDate", {
                          required: "Pick a date — even a rough one.",
                        })}
                      />
                      <FieldError message={errors.eventDate?.message} />
                    </div>

                    <div className="sm:col-span-2">
                      <label
                        htmlFor="contact-message"
                        className="mb-2 block text-xs font-semibold uppercase tracking-wider text-ink"
                      >
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        rows={5}
                        placeholder="Tell us about the occasion, guest count, venue and any menu ideas…"
                        aria-invalid={Boolean(errors.message)}
                        className={cn(
                          inputClasses(Boolean(errors.message)),
                          "resize-none"
                        )}
                        {...register("message", {
                          required: "A few details help us prepare.",
                          minLength: {
                            value: 10,
                            message: "Give us a little more to work with.",
                          },
                        })}
                      />
                      <FieldError message={errors.message?.message} />
                    </div>
                  </div>

                  <Button type="submit" size="lg" className="mt-7 w-full sm:w-auto">
                    Send Enquiry
                    <Send size={16} aria-hidden="true" />
                  </Button>
                  <p className="mt-4 text-xs text-mist">
                    Sending opens WhatsApp with your details pre-filled — nothing
                    is stored on this site.
                  </p>
                </form>
              )}
            </div>
          </Reveal>

          {/* Details */}
          <div className="flex flex-col gap-8">
            <Reveal delay={0.1}>
              <div className="rounded-3xl bg-charcoal p-7 text-cream shadow-soft md:p-8">
                <h3 className="font-display text-xl">Reach the kitchen</h3>
                <ul className="mt-6 space-y-5 text-sm">
                  <li className="flex items-start gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand text-white">
                      <Phone size={17} aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs uppercase tracking-wider text-cream/50">
                        Phone / WhatsApp
                      </p>
                      <a
                        href={`tel:${SITE.phone.replace(/\s/g, "")}`}
                        className="mt-1 block transition-colors hover:text-brand"
                      >
                        {SITE.phone}
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand text-white">
                      <Mail size={17} aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs uppercase tracking-wider text-cream/50">
                        Email
                      </p>
                      <a
                        href={`mailto:${SITE.email}`}
                        className="mt-1 block transition-colors hover:text-brand"
                      >
                        {SITE.email}
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand text-white">
                      <MapPin size={17} aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs uppercase tracking-wider text-cream/50">
                        Studio kitchen
                      </p>
                      <p className="mt-1 leading-relaxed text-cream/85">
                        {SITE.address}
                      </p>
                    </div>
                  </li>
                </ul>
                <div className="mt-7 flex gap-3 border-t border-cream/10 pt-6">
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
            </Reveal>

            <Reveal delay={0.15}>
              <div className="rounded-3xl border border-line bg-white p-7 shadow-soft md:p-8">
                <h3 className="flex items-center gap-2.5 font-display text-xl text-charcoal">
                  <Clock size={19} className="text-brand" aria-hidden="true" />
                  Business hours
                </h3>
                <ul className="mt-5 divide-y divide-line text-sm">
                  {BUSINESS_HOURS.map((slot) => (
                    <li
                      key={slot.day}
                      className="flex items-center justify-between py-3"
                    >
                      <span className="text-ink">{slot.day}</span>
                      <span className="font-medium text-charcoal">{slot.hours}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="overflow-hidden rounded-3xl border border-line shadow-soft">
                <iframe
                  title="Map showing the Miemee Studio Kitchen in Lekki Phase 1, Lagos"
                  src="https://www.openstreetmap.org/export/embed.html?bbox=3.4200%2C6.4200%2C3.5200%2C6.4750&layer=mapnik&marker=6.4478%2C3.4723"
                  className="h-60 w-full border-0"
                  loading="lazy"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};
