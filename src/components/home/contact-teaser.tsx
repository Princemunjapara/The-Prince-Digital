"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { SITE, getWhatsAppUrl } from "@/lib/constants";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name."),
  email: z.email("Enter a valid email address."),
  message: z.string().trim().min(10, "Tell us a little more (10+ characters)."),
});

type ContactValues = z.infer<typeof contactSchema>;

export function ContactTeaser() {
  const [status, setStatus] = useState<"idle" | "sent">("idle");
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = handleSubmit((values) => {
    const body = [
      `Name: ${values.name}`,
      `Email: ${values.email}`,
      "",
      values.message,
    ].join("\n");

    const whatsapp = getWhatsAppUrl(
      `Hello ${SITE.name},\n\n${body}`,
    );

    const mailto = `mailto:${SITE.email}?subject=${encodeURIComponent(
      `Inquiry from ${values.name}`,
    )}&body=${encodeURIComponent(body)}`;
    window.open(whatsapp ?? mailto, "_blank", "noopener,noreferrer");

    setStatus("sent");
    reset();
  });

  return (
    <section id="contact" className="bg-background py-20 sm:py-28">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <SectionHeading
              eyebrow="Contact"
              title="Tell us about the work."
              description={`Based in ${SITE.location}. We reply to serious inquiries with next steps — not automated spam.`}
            />
            <div className="mt-8 space-y-2 text-sm text-muted">
              <p>
                <a
                  href={`mailto:${SITE.email}`}
                  className="text-foreground transition-opacity hover:opacity-70"
                >
                  {SITE.email}
                </a>
              </p>
              <p>{SITE.location}</p>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-7">
            <form
              onSubmit={onSubmit}
              className="space-y-5 border border-foreground/10 bg-surface p-6 sm:p-8"
              noValidate
            >
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-2 block font-display text-[0.65rem] uppercase tracking-[0.16em] text-muted"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  autoComplete="name"
                  className="h-12 w-full border border-foreground/15 bg-background px-4 text-sm outline-none transition-colors focus:border-foreground"
                  {...register("name")}
                />
                {errors.name ? (
                  <p className="mt-2 text-xs text-red-600 dark:text-red-400">
                    {errors.name.message}
                  </p>
                ) : null}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-2 block font-display text-[0.65rem] uppercase tracking-[0.16em] text-muted"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  autoComplete="email"
                  className="h-12 w-full border border-foreground/15 bg-background px-4 text-sm outline-none transition-colors focus:border-foreground"
                  {...register("email")}
                />
                {errors.email ? (
                  <p className="mt-2 text-xs text-red-600 dark:text-red-400">
                    {errors.email.message}
                  </p>
                ) : null}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-2 block font-display text-[0.65rem] uppercase tracking-[0.16em] text-muted"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  className="w-full resize-y border border-foreground/15 bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-foreground"
                  {...register("message")}
                />
                {errors.message ? (
                  <p className="mt-2 text-xs text-red-600 dark:text-red-400">
                    {errors.message.message}
                  </p>
                ) : null}
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <Button type="submit" disabled={isSubmitting}>
                  {isSubmitting ? "Sending…" : "Send inquiry"}
                </Button>
                {status === "sent" ? (
                  <p className="text-xs text-muted" role="status">
                    Opening your mail or WhatsApp client…
                  </p>
                ) : (
                  <p className="text-xs text-muted">
                    Validated locally · server inbox arrives in Phase 3
                  </p>
                )}
              </div>
            </form>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
