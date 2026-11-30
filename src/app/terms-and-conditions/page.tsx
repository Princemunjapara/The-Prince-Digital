import { LegalDraftNotice } from "@/components/pages/legal-draft-notice";
import { PageHero } from "@/components/pages/page-hero";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { termsDraftSections } from "@/lib/content";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Terms and Conditions",
  description:
    "Draft terms and conditions for The Prince Digital — requires business and legal approval before publication.",
  path: "/terms-and-conditions",
});

export default function TermsAndConditionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Terms and Conditions"
        description="Working draft for structure only. Requires counsel review before this page is treated as live terms."
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Terms and Conditions" },
        ]}
      />

      <section className="bg-background py-16 sm:py-24">
        <Container>
          <div className="mx-auto max-w-3xl">
            <Reveal>
              <LegalDraftNotice documentLabel="Terms and Conditions document" />
            </Reveal>
            <div className="mt-12 space-y-10">
              {termsDraftSections.map((section, index) => (
                <Reveal key={section.title} delay={index * 0.04}>
                  <h2 className="font-display text-2xl tracking-tight">
                    {section.title}
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-muted">
                    {section.body}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
