import { ContentUnavailable } from "@/components/pages/content-unavailable";
import { PageCta } from "@/components/pages/page-cta";
import { PageHero } from "@/components/pages/page-hero";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { listPublishedPricing } from "@/lib/server/content";
import { loadContent } from "@/lib/server/safe-content";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Pricing",
  description:
    "Configurable service package layouts with inquiry-based pricing — no invented rate cards.",
  path: "/pricing",
});

export default async function PricingPage() {
  const result = await loadContent("pricing", () => listPublishedPricing());

  return (
    <>
      <PageHero
        eyebrow="Pricing"
        title="Packages shaped around the brief."
        description="We do not publish fabricated prices. Each package below is a configurable starting point — share your scope for a tailored quote."
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Pricing" },
        ]}
      />

      {!result.ok ? (
        <ContentUnavailable message={result.error} />
      ) : result.data.length === 0 ? (
        <ContentUnavailable message="No published pricing packages are available yet." />
      ) : (
        <section className="bg-background py-16 sm:py-24">
          <Container>
            <div className="grid gap-6 lg:grid-cols-3">
              {result.data.map((pack, index) => (
                <Reveal key={pack.slug} delay={index * 0.05}>
                  <article className="flex h-full flex-col border border-foreground/10 bg-surface p-6 sm:p-8">
                    <p className="font-display text-[0.65rem] uppercase tracking-[0.16em] text-muted">
                      Package
                    </p>
                    <h2 className="mt-4 font-display text-3xl tracking-tight">
                      {pack.name}
                    </h2>
                    <p className="mt-4 text-sm leading-relaxed text-muted">
                      {pack.summary}
                    </p>
                    <p className="mt-6 text-sm">
                      <span className="font-display text-[0.65rem] uppercase tracking-[0.14em] text-muted">
                        Suited for
                      </span>
                      <span className="mt-2 block leading-relaxed">
                        {pack.suitedFor}
                      </span>
                    </p>
                    <ul className="mt-8 flex-1 space-y-3 border-t border-foreground/10 pt-6">
                      {pack.includes.map((item) => (
                        <li
                          key={item}
                          className="text-sm leading-relaxed text-muted"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                    <p className="mt-8 border-t border-foreground/10 pt-6 text-sm leading-relaxed">
                      {pack.pricingNote}
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>
          </Container>
        </section>
      )}

      <PageCta
        title="Request a tailored quote."
        description="Tell us services, budget range, and timeline — we respond with clarifying questions, not pressure."
        primaryHref="/get-a-quote"
        primaryLabel="Get a Quote"
      />
    </>
  );
}
