import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

export function Testimonials() {
  return (
    <section id="testimonials" className="bg-surface py-20 sm:py-28">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Testimonials"
            title="Verified client voices — when we have them."
            description="We do not publish fabricated reviews. As verified testimonials arrive through the CMS, they will appear here."
          />
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-12 border border-dashed border-foreground/20 bg-background px-6 py-14 text-center sm:px-10">
            <p className="font-display text-[0.7rem] uppercase tracking-[0.2em] text-muted">
              No testimonials published yet
            </p>
            <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-muted">
              Prefer authenticity over theatre. If you are a past client and
              would like to share feedback, use the contact form and we will
              review it before publishing.
            </p>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
