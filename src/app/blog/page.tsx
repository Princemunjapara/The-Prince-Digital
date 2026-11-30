import { BlogBrowser } from "@/components/pages/blog-browser";
import { ContentUnavailable } from "@/components/pages/content-unavailable";
import { PageCta } from "@/components/pages/page-cta";
import { PageHero } from "@/components/pages/page-hero";
import { Container } from "@/components/ui/container";
import {
  listPublishedBlog,
  listPublishedCategories,
} from "@/lib/server/content";
import { loadContent } from "@/lib/server/safe-content";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Blog",
  description:
    "Sample articles for layout review — category filters, search, and article templates ready for CMS content.",
  path: "/blog",
});

export default async function BlogPage() {
  const result = await loadContent("blog", async () => {
    const [{ items }, categories] = await Promise.all([
      listPublishedBlog({ take: 100 }),
      listPublishedCategories("BLOG"),
    ]);
    return { items, categories };
  });

  return (
    <>
      <PageHero
        eyebrow="Blog"
        title="Notes on craft, media, and product."
        description="Sample articles are labelled. CMS-authored posts will replace them without changing this template."
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Blog" },
        ]}
      />

      {!result.ok ? (
        <ContentUnavailable message={result.error} />
      ) : (
        <section className="bg-background py-16 sm:py-24">
          <Container>
            <BlogBrowser
              articles={result.data.items.map((article) => ({
                slug: article.slug,
                title: article.title,
                excerpt: article.excerpt,
                category: article.category?.name || "Studio",
                readingTime: article.readingTime,
                isSample: article.isSample,
              }))}
              categories={result.data.categories.map((category) => category.name)}
            />
          </Container>
        </section>
      )}

      <PageCta
        title="Have a topic we should cover?"
        description="Send ideas via contact — editorial publishing arrives with the CMS."
      />
    </>
  );
}
