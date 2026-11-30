import { Container } from "@/components/ui/container";

type ContentUnavailableProps = {
  title?: string;
  message: string;
};

export function ContentUnavailable({
  title = "Content unavailable",
  message,
}: ContentUnavailableProps) {
  return (
    <section className="bg-background py-16 sm:py-24">
      <Container>
        <div className="border border-foreground/15 bg-surface p-6 sm:p-8">
          <p className="font-display text-[0.7rem] uppercase tracking-[0.22em] text-muted">
            {title}
          </p>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
            {message}
          </p>
        </div>
      </Container>
    </section>
  );
}
