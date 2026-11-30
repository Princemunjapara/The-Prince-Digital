import Link from "next/link";
import { notFound } from "next/navigation";
import { PageCta } from "@/components/pages/page-cta";
import { PageHero } from "@/components/pages/page-hero";
import { Container } from "@/components/ui/container";
import { DemoBadge } from "@/components/ui/demo-badge";
import { Reveal } from "@/components/ui/reveal";
import {
  blogArticles,
  getArticleBySlug,
  getRelatedArticles,
} from "@/lib/content";
import { createPageMetadata } from "@/lib/seo";

type BlogArticlePageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return blogArticles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: BlogArticlePageProps) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) {
    return createPageMetadata({
      title: "Article",
      description: "Blog article",
      noIndex: true,
    });
  }
  return createPageMetadata({
    title: article.title,
    description: article.excerpt,
    path: `/blog/${article.slug}`,
  });
}

export default async function BlogArticlePage({ params }: BlogArticlePageProps) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const related = getRelatedArticles(article.slug);

  return (
    <>
      <PageHero
        eyebrow={article.category}
        title={article.title}
        description={article.excerpt}
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Blog", href: "/blog" },
          { label: article.title },
        ]}
      >
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <DemoBadge label="Sample article" />
          <span className="font-display text-[0.65rem] uppercase tracking-[0.14em] text-muted">
            {article.readingTime} · {article.publishedLabel}
          </span>
        </div>
      </PageHero>

      <article className="bg-background py-16 sm:py-24">
        <Container>
          <div className="mx-auto max-w-3xl space-y-6">
            {article.body.map((paragraph, index) => (
              <Reveal key={paragraph} delay={index * 0.04}>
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
                  <p className="mt-1 text-sm text-muted">{item.category}</p>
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
