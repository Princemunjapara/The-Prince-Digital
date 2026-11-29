import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import {
  featuredServices,
  services,
} from "@/lib/demo-content";

export function ServicesShowcase() {
  const items = services.filter((service) =>
    featuredServices.includes(
      service.slug as (typeof featuredServices)[number],
    ),
  );

  return (
    <section id="services" className="bg-background py-20 sm:py-28">
      <Container>
        <div className="mb-14 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <Reveal>
            <SectionHeading
              eyebrow="Services"
              title="Capabilities across brand, media, and product."
              description="Eighteen specialised services — here are six to start with. Full catalogue on the services page."
            />
          </Reveal>
          <Reveal delay={0.08}>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 font-display text-[0.7rem] uppercase tracking-[0.18em] text-muted transition-colors hover:text-foreground"
            >
              View all services
              <ArrowUpRight className="h-4 w-4" aria-hidden />
            </Link>
          </Reveal>
        </div>

        <ul className="divide-y divide-foreground/10 border-y border-foreground/10">
          {items.map((service, index) => (
            <Reveal key={service.slug} as="li" delay={index * 0.04}>
              <Link
                href={`/services/${service.slug}`}
                className="group grid gap-3 py-7 transition-colors sm:grid-cols-12 sm:items-center sm:gap-6"
              >
                <span className="font-display text-[0.65rem] uppercase tracking-[0.18em] text-muted sm:col-span-1">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="font-display text-xl tracking-tight sm:col-span-4 sm:text-2xl">
                  {service.title}
                </span>
                <span className="text-sm leading-relaxed text-muted sm:col-span-6">
                  {service.summary}
                </span>
                <span className="hidden justify-end sm:col-span-1 sm:flex">
                  <ArrowUpRight
                    className="h-5 w-5 translate-y-0 opacity-40 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
                    aria-hidden
                  />
                </span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
