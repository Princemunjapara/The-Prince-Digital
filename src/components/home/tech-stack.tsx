import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { techStack } from "@/lib/demo-content";

export function TechStack() {
  return (
    <section id="technology" className="bg-background py-20 sm:py-28">
      <Container>
        <Reveal>
          <SectionHeading
            className="mb-12"
            eyebrow="Technology"
            title="Tools we trust in production."
            description="A practical stack for performant websites, reliable data, and deliberate motion — not a buzzword list."
          />
        </Reveal>

        <Reveal delay={0.08}>
          <ul className="flex flex-wrap gap-3">
            {techStack.map((item) => (
              <li
                key={item}
                className="border border-foreground/15 px-4 py-2 font-display text-[0.7rem] uppercase tracking-[0.16em] text-foreground/80"
              >
                {item}
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}
