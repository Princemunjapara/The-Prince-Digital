import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { DemoBadge } from "@/components/ui/demo-badge";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { demoProjects } from "@/lib/demo-content";

export function PortfolioSelected() {
  return (
    <section id="work" className="bg-surface py-20 sm:py-28">
      <Container>
        <div className="mb-12 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <Reveal>
            <SectionHeading
              eyebrow="Selected work"
              title="Projects in progress of becoming real."
              description="These entries are layout placeholders. They are not client case studies."
            />
          </Reveal>
          <Reveal delay={0.08}>
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 font-display text-[0.7rem] uppercase tracking-[0.18em] text-muted transition-colors hover:text-foreground"
            >
              Full portfolio
              <ArrowUpRight className="h-4 w-4" aria-hidden />
            </Link>
          </Reveal>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {demoProjects.map((project, index) => (
            <Reveal key={project.slug} delay={index * 0.05} as="article">
              <Link
                href={`/portfolio/${project.slug}`}
                className="group block border border-foreground/10 bg-background transition-colors hover:border-foreground/30"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[linear-gradient(135deg,var(--surface),var(--background))] editorial-grid">
                  <div className="absolute left-4 top-4 z-10">
                    <DemoBadge />
                  </div>
                  <div className="absolute inset-0 flex items-end p-6">
                    <p className="font-display text-[0.65rem] uppercase tracking-[0.2em] text-muted">
                      {project.category}
                    </p>
                  </div>
                </div>
                <div className="flex items-start justify-between gap-4 p-6">
                  <div>
                    <h3 className="font-display text-xl tracking-tight sm:text-2xl">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {project.excerpt}
                    </p>
                  </div>
                  <ArrowUpRight
                    className="mt-1 h-5 w-5 shrink-0 opacity-40 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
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
