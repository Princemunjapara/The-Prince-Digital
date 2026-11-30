import Link from "next/link";
import { ContentUnavailable } from "@/components/pages/content-unavailable";
import { PageCta } from "@/components/pages/page-cta";
import { PageHero } from "@/components/pages/page-hero";
import { Container } from "@/components/ui/container";
import { DemoBadge } from "@/components/ui/demo-badge";
import { Reveal } from "@/components/ui/reveal";
import { listPublishedCaseStudies } from "@/lib/server/content";
import { loadContent } from "@/lib/server/safe-content";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Case Studies",
  description:
    "Reusable case study layouts covering challenges, approach, solutions, and results notes — without fabricated client claims.",
  path: "/case-studies",
});

export default async function CaseStudiesPage() {
  const result = await loadContent("case studies", () =>
    listPublishedCaseStudies({ take: 50 }),
  );

  return (
    <>
      <PageHero
        eyebrow="Case studies"
        title="How we think through problems."
        description="Sample narratives for structure only. We do not invent client names or results."
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Case Studies" },
        ]}
      />

      {!result.ok ? (
        <ContentUnavailable message={result.error} />
      ) : result.data.items.length === 0 ? (
        <ContentUnavailable message="No published case studies are available yet." />
      ) : (
        <section className="bg-background py-16 sm:py-24">
          <Container>
            <ul className="divide-y divide-foreground/10 border-y border-foreground/10">
              {result.data.items.map((study, index) => (
                <Reveal key={study.slug} as="li" delay={index * 0.04}>
                  <Link
                    href={`/case-studies/${study.slug}`}
                    className="group grid gap-4 py-8 sm:grid-cols-12 sm:items-center"
                  >
                    <div className="sm:col-span-3">
                      {study.isDemo ? <DemoBadge /> : null}
                      <p className="mt-3 font-display text-[0.65rem] uppercase tracking-[0.14em] text-muted">
                        {study.focus}
                      </p>
                    </div>
                    <h2 className="font-display text-2xl tracking-tight transition-opacity group-hover:opacity-70 sm:col-span-9 sm:text-3xl">
                      {study.title}
                    </h2>
                  </Link>
                </Reveal>
              ))}
            </ul>
          </Container>
        </section>
      )}

      <PageCta
        title="Want a case study for your category?"
        description="Share the problem space — we will say clearly whether we can help."
      />
    </>
  );
}
