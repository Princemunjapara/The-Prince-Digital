import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { DemoBadge } from "@/components/ui/demo-badge";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { demoCaseStudies } from "@/lib/demo-content";

export function CaseStudiesTeaser() {
  return (
    <section id="case-studies" className="border-y border-foreground/10 bg-surface py-20 sm:py-28">
      <Container>
        <div className="mb-12 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <Reveal>
            <SectionHeading
              eyebrow="Case studies"
              title="How we think through problems."
              description="Sample narratives for structure only. Live case studies will replace these after CMS content is ready."
            />
          </Reveal>
          <Reveal delay={0.08}>
            <Link
              href="/case-studies"
              className="inline-flex items-center gap-2 font-display text-[0.7rem] uppercase tracking-[0.18em] text-muted transition-colors hover:text-foreground"
            >
              All case studies
              <ArrowUpRight className="h-4 w-4" aria-hidden />
            </Link>
          </Reveal>
        </div>

        <div className="space-y-0 divide-y divide-foreground/10 border-y border-foreground/10">
          {demoCaseStudies.map((study, index) => (
            <Reveal key={study.slug} delay={index * 0.05}>
              <Link
                href={`/case-studies/${study.slug}`}
                className="group flex flex-col gap-4 py-8 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex flex-wrap items-center gap-3">
                  <h3 className="font-display text-xl tracking-tight sm:text-2xl">
                    {study.title}
                  </h3>
                  <DemoBadge />
                </div>
                <div className="flex items-center gap-6">
                  <span className="text-sm text-muted">{study.focus}</span>
                  <ArrowUpRight
                    className="h-5 w-5 opacity-40 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
                    aria-hidden
                  />
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
