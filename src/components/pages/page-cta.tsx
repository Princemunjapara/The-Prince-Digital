import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";

type PageCtaProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  primaryHref?: string;
  primaryLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
};

export function PageCta({
  eyebrow = "Next step",
  title,
  description,
  primaryHref = "/get-a-quote",
  primaryLabel = "Get a Quote",
  secondaryHref = "/contact",
  secondaryLabel = "Contact Us",
}: PageCtaProps) {
  return (
    <section className="border-t border-foreground/10 bg-surface py-20 sm:py-28">
      <Container>
        <Reveal>
          <div className="max-w-3xl">
            <p className="font-display text-[0.7rem] uppercase tracking-[0.22em] text-muted">
              {eyebrow}
            </p>
            <h2 className="mt-4 font-display text-3xl font-medium tracking-tight text-balance sm:text-4xl">
              {title}
            </h2>
            {description ? (
              <p className="mt-5 max-w-xl text-base leading-relaxed text-muted">
                {description}
              </p>
            ) : null}
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Button href={primaryHref} size="lg">
                {primaryLabel}
              </Button>
              <Button href={secondaryHref} variant="secondary" size="lg">
                {secondaryLabel}
              </Button>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
