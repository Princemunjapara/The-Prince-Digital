import { BlogBrowser } from "@/components/pages/blog-browser";
import { PageCta } from "@/components/pages/page-cta";
import { PageHero } from "@/components/pages/page-hero";
import { Container } from "@/components/ui/container";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Blog",
  description:
    "Sample articles for layout review — category filters, search, and article templates ready for CMS content.",
  path: "/blog",
});

export default function BlogPage() {
  return (
    <>
      <PageHero
        eyebrow="Blog"
        title="Notes on craft, media, and product."
        description="Every article below is labelled as sample content. Replace with CMS-authored posts in Phase 3 without changing this template."
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Blog" },
        ]}
      />

      <section className="bg-background py-16 sm:py-24">
        <Container>
          <BlogBrowser />
        </Container>
      </section>

      <PageCta
        title="Have a topic we should cover?"
        description="Send ideas via contact — editorial publishing arrives with the CMS."
      />
    </>
  );
}
