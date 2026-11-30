import { InquiryForm } from "@/components/pages/inquiry-form";
import { PageHero } from "@/components/pages/page-hero";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { pricingPackages } from "@/lib/content";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Get a Quote",
  description:
    "Request a tailored quote — services, budget, timeline, and project description. Prepared for Phase 3 backend integration.",
  path: "/get-a-quote",
});

export default function GetAQuotePage() {
  return (
    <>
      <PageHero
        eyebrow="Get a quote"
        title="Share the brief. We will scope it carefully."
        description="Inquiry-based pricing. No fabricated rate cards and no fake “quote emailed” messages until the server pipeline ships."
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Get a Quote" },
        ]}
      />

      <section className="bg-background py-16 sm:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-4">
              <h2 className="font-display text-xl tracking-tight">
                What helps us quote well
              </h2>
              <ul className="mt-6 space-y-3 text-sm leading-relaxed text-muted">
                <li>Required services and must-have outcomes</li>
                <li>Budget range and decision timeline</li>
                <li>References, constraints, and stakeholders</li>
              </ul>
              <div className="mt-10 space-y-4 border-t border-foreground/10 pt-8">
                <p className="font-display text-[0.65rem] uppercase tracking-[0.16em] text-muted">
                  Package starting points
                </p>
                {pricingPackages.map((pack) => (
                  <p key={pack.slug} className="text-sm text-muted">
                    <span className="text-foreground">{pack.name}</span> —{" "}
                    {pack.pricingNote}
                  </p>
                ))}
              </div>
            </Reveal>
            <Reveal delay={0.08} className="lg:col-span-8">
              <InquiryForm intent="quote" />
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  );
}
