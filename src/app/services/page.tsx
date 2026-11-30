import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ContentUnavailable } from "@/components/pages/content-unavailable";
import { PageCta } from "@/components/pages/page-cta";
import { PageHero } from "@/components/pages/page-hero";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { listPublishedServices } from "@/lib/server/content";
import { loadContent } from "@/lib/server/safe-content";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Services",
  description:
    "Eighteen specialised services spanning brand, media, marketing, and technology.",
  path: "/services",
});

export default async function ServicesPage() {
  const result = await loadContent("services", () =>
    listPublishedServices({ take: 50 }),
  );

  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Capabilities across brand, media, and product."
        description="Eighteen specialised services. Each detail page covers description, features, process, FAQs, and an inquiry path."
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Services" },
        ]}
      />

      {!result.ok ? (
        <ContentUnavailable message={result.error} />
      ) : result.data.items.length === 0 ? (
        <ContentUnavailable message="No published services are available yet." />
      ) : (
        <section className="bg-background py-16 sm:py-24">
          <Container>
            <ul className="divide-y divide-foreground/10 border-y border-foreground/10">
              {result.data.items.map((service, index) => (
                <Reveal key={service.slug} as="li" delay={index * 0.02}>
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
      )}

      <PageCta
        title="Not sure which service fits?"
        description="Share the problem you are solving — we will help scope the right track."
      />
    </>
  );
}
