import { notFound } from "next/navigation";
import { PageCta } from "@/components/pages/page-cta";
import { PageHero } from "@/components/pages/page-hero";
import { Container } from "@/components/ui/container";
import { DemoBadge } from "@/components/ui/demo-badge";
import { Reveal } from "@/components/ui/reveal";
import {
  getPublishedCaseStudyBySlug,
  listPublishedCaseStudies,
} from "@/lib/server/content";
import { createPageMetadata } from "@/lib/seo";

type CaseStudyPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  try {
    const { items } = await listPublishedCaseStudies({ take: 50 });
    return items.map((study) => ({ slug: study.slug }));
  } catch {
    return [];
  }
}

export async function generateMetadata({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  try {
    const study = await getPublishedCaseStudyBySlug(slug);
    if (!study) {
      return createPageMetadata({
        title: "Case study",
        description: "Case study",
        noIndex: true,
      });
    }
    return createPageMetadata({
      title: study.seo?.title || study.title,
      description: study.seo?.description || study.challenge,
      path: `/case-studies/${study.slug}`,
    });
  } catch {
    return createPageMetadata({
      title: "Case study",
      description: "Case study",
      noIndex: true,
    });
  }
}

export default async function CaseStudyDetailPage({
  params,
}: CaseStudyPageProps) {
  const { slug } = await params;
  let study;
  try {
    study = await getPublishedCaseStudyBySlug(slug);
  } catch {
    notFound();
  }
  if (!study) notFound();

  const sections = [
    { label: "Challenge", body: study.challenge },
    { label: "Approach", body: study.approach },
    { label: "Solution", body: study.solution },
    { label: "Results", body: study.resultsNote },
  ];

  return (
    <>
      <PageHero
        eyebrow={study.focus}
        title={study.title}
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Case Studies", href: "/case-studies" },
          { label: study.title },
        ]}
      >
        <div className="mt-6">
          {study.isDemo ? <DemoBadge /> : null}
        </div>
      </PageHero>

      <section className="bg-background py-16 sm:py-24">
        <Container>
          <div className="mx-auto max-w-3xl space-y-12">
            {sections.map((section, index) => (
              <Reveal key={section.label} delay={index * 0.05}>
                <h2 className="font-display text-[0.7rem] uppercase tracking-[0.22em] text-muted">
                  {section.label}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-foreground sm:text-lg">
                  {section.body}
                </p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <PageCta
        title="Discuss a similar challenge."
        description="This page is a layout sample. Verified outcomes appear only when approved client data is available."
      />
    </>
  );
}
