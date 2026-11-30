import { ContentUnavailable } from "@/components/pages/content-unavailable";
import { PageCta } from "@/components/pages/page-cta";
import { PageHero } from "@/components/pages/page-hero";
import { PortfolioBrowser } from "@/components/pages/portfolio-browser";
import { Container } from "@/components/ui/container";
import {
  listPublishedCategories,
  listPublishedPortfolio,
} from "@/lib/server/content";
import { loadContent } from "@/lib/server/safe-content";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Portfolio",
  description:
    "Selected work across photography, film, branding, web, and AI — demo projects clearly labelled.",
  path: "/portfolio",
});

export default async function PortfolioPage() {
  const result = await loadContent("portfolio", async () => {
    const [{ items }, categories] = await Promise.all([
      listPublishedPortfolio({ take: 100 }),
      listPublishedCategories("PORTFOLIO"),
    ]);
    return { items, categories };
  });

  return (
    <>
      <PageHero
        eyebrow="Portfolio"
        title="Projects in progress of becoming real."
        description="Filter by category or search. Demo entries are labelled — not live client case studies."
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Portfolio" },
        ]}
      />

      {!result.ok ? (
        <ContentUnavailable message={result.error} />
      ) : (
        <section className="bg-background py-16 sm:py-24">
          <Container>
            <PortfolioBrowser
              projects={result.data.items.map((project) => ({
                slug: project.slug,
                title: project.title,
                excerpt: project.excerpt,
                category: project.category?.name || "Uncategorised",
                yearLabel: project.yearLabel,
                mediaLabel: project.mediaLabel,
                tags: project.tags,
                isDemo: project.isDemo,
              }))}
              categories={result.data.categories.map((category) => category.name)}
            />
          </Container>
        </section>
      )}

      <PageCta
        title="Have a project in mind?"
        description="Share references and goals — we will tell you honestly whether we are the right fit."
      />
    </>
  );
}
