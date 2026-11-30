import { PageCta } from "@/components/pages/page-cta";
import { PageHero } from "@/components/pages/page-hero";
import { PortfolioBrowser } from "@/components/pages/portfolio-browser";
import { Container } from "@/components/ui/container";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Portfolio",
  description:
    "Selected work across photography, film, branding, web, and AI — demo projects clearly labelled.",
  path: "/portfolio",
});

export default function PortfolioPage() {
  return (
    <>
      <PageHero
        eyebrow="Portfolio"
        title="Projects in progress of becoming real."
        description="Filter by category or search. Every entry below is demo content for layout review — not a live client case study."
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Portfolio" },
        ]}
      />

      <section className="bg-background py-16 sm:py-24">
        <Container>
          <PortfolioBrowser />
        </Container>
      </section>

      <PageCta
        title="Have a project in mind?"
        description="Share references and goals — we will tell you honestly whether we are the right fit."
      />
    </>
  );
}
