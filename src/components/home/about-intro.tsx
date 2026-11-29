import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SITE } from "@/lib/constants";

export function AboutIntro() {
  return (
    <section id="about" className="border-y border-foreground/10 bg-surface py-20 sm:py-28">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-4">
            <p className="font-display text-[0.7rem] uppercase tracking-[0.22em] text-muted">
              About the studio
            </p>
          </Reveal>

          <div className="lg:col-span-8">
            <Reveal>
              <h2 className="font-display text-3xl font-medium tracking-tight text-balance sm:text-4xl lg:text-5xl">
                A Surat-based studio where creativity meets technology.
              </h2>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
                {SITE.name} partners with brands that care about craft —
                building identities, visuals, and digital products that feel
                intentional rather than templated. We work across marketing,
                photography, film, and engineering as one practice.
              </p>
            </Reveal>
            <Reveal delay={0.14}>
              <Link
                href="/about"
                className="mt-8 inline-flex items-center gap-2 font-display text-[0.7rem] uppercase tracking-[0.18em] transition-opacity hover:opacity-70"
              >
                More about us
                <ArrowUpRight className="h-4 w-4" aria-hidden />
              </Link>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
