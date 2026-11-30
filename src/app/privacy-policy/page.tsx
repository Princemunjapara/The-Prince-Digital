import { LegalDraftNotice } from "@/components/pages/legal-draft-notice";
import { PageHero } from "@/components/pages/page-hero";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { privacyDraftSections } from "@/lib/content";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Privacy Policy",
  description:
    "Draft privacy policy for The Prince Digital — requires business and legal approval before publication.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        description="Working draft for structure only. Do not treat this as a published legal policy."
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Privacy Policy" },
        ]}
      />

      <section className="bg-background py-16 sm:py-24">
        <Container>
          <div className="mx-auto max-w-3xl">
            <Reveal>
              <LegalDraftNotice documentLabel="Privacy Policy" />
            </Reveal>
            <div className="mt-12 space-y-10">
              {privacyDraftSections.map((section, index) => (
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
