import Link from "next/link";
import { notFound } from "next/navigation";
import { PageCta } from "@/components/pages/page-cta";
import { PageHero } from "@/components/pages/page-hero";
import { Container } from "@/components/ui/container";
import { DemoBadge } from "@/components/ui/demo-badge";
import { Reveal } from "@/components/ui/reveal";
import {
  getPublishedBlogBySlug,
  listPublishedBlog,
  listRelatedBlog,
} from "@/lib/server/content";
import { createPageMetadata } from "@/lib/seo";

type BlogArticlePageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  try {
    const { items } = await listPublishedBlog({ take: 100 });
    return items.map((article) => ({ slug: article.slug }));
  } catch {
    return [];
  }
}

export async function generateMetadata({ params }: BlogArticlePageProps) {
  const { slug } = await params;
  try {
    const article = await getPublishedBlogBySlug(slug);
    if (!article) {
      return createPageMetadata({
        title: "Article",
        description: "Blog article",
        noIndex: true,
      });
    }
    return createPageMetadata({
      title: article.seo?.title || article.title,
      description: article.seo?.description || article.excerpt,
      path: `/blog/${article.slug}`,
    });
  } catch {
    return createPageMetadata({
      title: "Article",
      description: "Blog article",
      noIndex: true,
    });
  }
}

export default async function BlogArticlePage({ params }: BlogArticlePageProps) {
  const { slug } = await params;
  let article;
  try {
    article = await getPublishedBlogBySlug(slug);
  } catch {
    notFound();
  }
  if (!article) notFound();

  const related = await listRelatedBlog(slug, article.category?.slug).catch(
    () => [],
  );

  return (
    <>
      <PageHero
        eyebrow={article.category?.name || "Blog"}
        title={article.title}
        description={article.excerpt}
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Blog", href: "/blog" },
          { label: article.title },
        ]}
      >
        <div className="mt-6 flex flex-wrap items-center gap-3">
          {article.isSample ? <DemoBadge label="Sample article" /> : null}
          <span className="font-display text-[0.65rem] uppercase tracking-[0.14em] text-muted">
            {article.readingTime || "Article"}
          </span>
        </div>
      </PageHero>

      <article className="bg-background py-16 sm:py-24">
        <Container>
          <div className="mx-auto max-w-3xl space-y-6">
            {article.body.map((paragraph) => (
              <Reveal key={paragraph}>
                <p className="text-base leading-relaxed text-muted sm:text-lg">
                  {paragraph}
                </p>
              </Reveal>
            ))}
          </div>

          <div className="mx-auto mt-20 max-w-3xl border-t border-foreground/10 pt-12">
            <h2 className="font-display text-[0.7rem] uppercase tracking-[0.22em] text-muted">
              Related articles
            </h2>
            <ul className="mt-6 space-y-4">
              {related.map((item) => (
                <li key={item.slug}>
                  <Link
                    href={`/blog/${item.slug}`}
                    className="font-display text-xl tracking-tight transition-opacity hover:opacity-70"
                  >
                    {item.title}
                  </Link>
                  <p className="mt-1 text-sm text-muted">
                    {item.category?.name}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </article>

      <PageCta
        title="Want this topic for your team?"
        description="Sample articles validate layout only. Commissioned content can be scoped separately."
      />
    </>
  );
}
