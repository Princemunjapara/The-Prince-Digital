import Link from "next/link";
import { notFound } from "next/navigation";
import { PageCta } from "@/components/pages/page-cta";
import { PageHero } from "@/components/pages/page-hero";
import { Container } from "@/components/ui/container";
import { DemoBadge } from "@/components/ui/demo-badge";
import { Reveal } from "@/components/ui/reveal";
import {
  getPublishedPortfolioBySlug,
  listPublishedPortfolio,
} from "@/lib/server/content";
import { createPageMetadata } from "@/lib/seo";

type PortfolioDetailProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  try {
    const { items } = await listPublishedPortfolio({ take: 100 });
    return items.map((project) => ({ slug: project.slug }));
  } catch {
    return [];
  }
}

export async function generateMetadata({ params }: PortfolioDetailProps) {
  const { slug } = await params;
  try {
    const project = await getPublishedPortfolioBySlug(slug);
    if (!project) {
      return createPageMetadata({
        title: "Project",
        description: "Portfolio project",
        noIndex: true,
      });
    }
    return createPageMetadata({
      title: project.seo?.title || project.title,
      description: project.seo?.description || project.excerpt,
      path: `/portfolio/${project.slug}`,
    });
  } catch {
    return createPageMetadata({
      title: "Project",
      description: "Portfolio project",
      noIndex: true,
    });
  }
}

export default async function PortfolioDetailPage({
  params,
}: PortfolioDetailProps) {
  const { slug } = await params;
  let project;
  try {
    project = await getPublishedPortfolioBySlug(slug);
  } catch {
    notFound();
  }
  if (!project) notFound();

  return (
    <>
      <PageHero
        eyebrow={project.category?.name || "Portfolio"}
        title={project.title}
        description={project.summary}
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Portfolio", href: "/portfolio" },
          { label: project.title },
        ]}
      >
        <div className="mt-6 flex flex-wrap items-center gap-3">
          {project.isDemo ? <DemoBadge /> : null}
          <span className="font-display text-[0.65rem] uppercase tracking-[0.14em] text-muted">
            {project.yearLabel || "—"}
          </span>
        </div>
      </PageHero>

      <section className="bg-background py-16 sm:py-24">
        <Container>
          <Reveal>
            <div className="flex min-h-[280px] items-end border border-foreground/10 bg-surface p-8 editorial-grid sm:min-h-[420px]">
              <div>
                <p className="font-display text-[0.65rem] uppercase tracking-[0.16em] text-muted">
                  Media preview
                </p>
                <p className="mt-3 max-w-md font-display text-2xl tracking-tight">
                  {project.mediaLabel || "Preview"}
                </p>
                <p className="mt-3 max-w-lg text-sm text-muted">
                  Placeholder preview surface. Replace with Cloudinary media in
                  Phase 6 without changing this page shell.
                </p>
              </div>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <h2 className="font-display text-2xl tracking-tight">Overview</h2>
              <p className="mt-4 text-base leading-relaxed text-muted">
                {project.summary}
              </p>
            </Reveal>
            <Reveal delay={0.08} className="lg:col-span-5">
              <h2 className="font-display text-2xl tracking-tight">Tags</h2>
              <ul className="mt-4 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <li
                    key={tag}
                    className="border border-foreground/15 px-3 py-2 font-display text-[0.65rem] uppercase tracking-[0.14em] text-muted"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
              <p className="mt-8">
                <Link
                  href="/portfolio"
                  className="font-display text-[0.7rem] uppercase tracking-[0.18em] text-muted transition-colors hover:text-foreground"
                >
                  ← All projects
                </Link>
              </p>
            </Reveal>
          </div>
        </Container>
      </section>

      <PageCta
        title="Discuss a similar brief."
        description="Demo projects illustrate layout only. Your real engagement starts with a clear scope."
      />
    </>
  );
}
