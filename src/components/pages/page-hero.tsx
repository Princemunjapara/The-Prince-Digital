import { Breadcrumbs, type Crumb } from "@/components/pages/breadcrumbs";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/cn";

type PageHeroProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  crumbs?: Crumb[];
  className?: string;
  children?: React.ReactNode;
};

export function PageHero({
  eyebrow,
  title,
  description,
  crumbs,
  className,
  children,
}: PageHeroProps) {
  return (
    <header
      className={cn(
        "border-b border-foreground/10 bg-background pt-28 pb-14 sm:pt-32 sm:pb-16",
        className,
      )}
    >
      <Container>
        {crumbs ? <Breadcrumbs items={crumbs} /> : null}
        <Reveal>
          {eyebrow ? (
            <p className="mb-4 font-display text-[0.7rem] font-medium uppercase tracking-[0.22em] text-muted">
              {eyebrow}
            </p>
          ) : null}
          <h1 className="max-w-4xl font-display text-4xl font-medium tracking-tight text-balance sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          {description ? (
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
              {description}
            </p>
          ) : null}
          {children}
        </Reveal>
      </Container>
    </header>
  );
}
