import { InquiryForm } from "@/components/pages/inquiry-form";
import { PageHero } from "@/components/pages/page-hero";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SITE } from "@/lib/constants";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Contact",
  description: `Contact ${SITE.name} in ${SITE.location}. Share a brief — validated locally until Phase 3 backend.`,
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Tell us about the work."
        description={`Based in ${SITE.location}. We reply to serious inquiries with next steps — not automated spam.`}
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Contact" },
        ]}
      />

      <section className="bg-background py-16 sm:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-4">
              <div className="space-y-4 text-sm text-muted">
                <p>
                  <a
                    href={`mailto:${SITE.email}`}
                    className="text-foreground transition-opacity hover:opacity-70"
                  >
                    {SITE.email}
                  </a>
                </p>
                <p>{SITE.location}</p>
                <p className="pt-4 leading-relaxed">
                  Forms are validated in the browser. Phase 3 will store
                  submissions on the server. Until then, submit opens your mail
                  or WhatsApp client with a prefilled message — we never claim
                  an email was sent from this site alone.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.08} className="lg:col-span-8">
              <InquiryForm intent="contact" />
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  );
}
