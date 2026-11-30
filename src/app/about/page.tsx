import { PageCta } from "@/components/pages/page-cta";
import { PageHero } from "@/components/pages/page-hero";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { aboutContent } from "@/lib/content";
import { processSteps } from "@/lib/demo-content";
import { SITE } from "@/lib/constants";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "About",
  description: `Meet ${SITE.name} — a Surat studio where creativity meets technology.`,
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="A studio where creativity meets technology."
        description={aboutContent.intro}
        crumbs={[
          { label: "Home", href: "/" },
          { label: "About" },
        ]}
      />

      <section className="bg-background py-20 sm:py-28">
        <Container>
          <div className="grid gap-12 lg:grid-cols-2">
            <Reveal>
              <SectionHeading eyebrow="Mission" title={aboutContent.mission} />
            </Reveal>
            <Reveal delay={0.08}>
              <SectionHeading eyebrow="Vision" title={aboutContent.vision} />
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="border-y border-foreground/10 bg-surface py-20 sm:py-28">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Creative philosophy"
              title="Restraint, systems, and honest craft."
            />
          </Reveal>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2">
            {aboutContent.philosophy.map((item, index) => (
              <Reveal key={item} as="li" delay={index * 0.04}>
                <div className="border border-foreground/10 bg-background p-6">
                  <p className="font-display text-[0.65rem] uppercase tracking-[0.16em] text-muted">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <p className="mt-4 text-base leading-relaxed">{item}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      <section className="bg-background py-20 sm:py-28">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <SectionHeading
                eyebrow="Capabilities"
                title="What we practise under one roof."
              />
            </Reveal>
            <ul className="divide-y divide-foreground/10 border-y border-foreground/10 lg:col-span-7">
              {aboutContent.capabilities.map((item, index) => (
                <Reveal key={item} as="li" delay={index * 0.03}>
                  <p className="py-5 font-display text-lg tracking-tight sm:text-xl">
                    {item}
                  </p>
                </Reveal>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <section className="border-t border-foreground/10 bg-background py-20 sm:py-28">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Working process"
              title="A clear path from brief to launch."
              description="Four stages. No mystery theatre — just disciplined collaboration."
            />
          </Reveal>
          <ol className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step, index) => (
              <Reveal key={step.step} as="li" delay={index * 0.05}>
                <p className="font-display text-[0.65rem] uppercase tracking-[0.18em] text-muted">
                  {step.step}
                </p>
                <h3 className="mt-4 font-display text-2xl tracking-tight">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {step.description}
                </p>
              </Reveal>
            ))}
          </ol>
        </Container>
      </section>

      <PageCta
        title="Tell us what you are building."
        description={`Based in ${SITE.location}. Share a brief and we will respond with clarifying questions.`}
      />
    </>
  );
}
