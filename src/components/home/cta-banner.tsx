import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";

export function CtaBanner() {
  return (
    <section className="bg-foreground py-20 text-background sm:py-28">
      <Container>
        <Reveal>
          <div className="max-w-3xl">
            <p className="font-display text-[0.7rem] uppercase tracking-[0.22em] text-background/60">
              Start a conversation
            </p>
            <h2 className="mt-4 font-display text-3xl font-medium tracking-tight text-balance sm:text-5xl">
              Ready when your next brief is.
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-background/70">
              Tell us what you are building. We will respond with clarifying
              questions and a clear path forward.
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Button
                href="/get-a-quote"
                className="bg-background text-foreground hover:opacity-90"
                size="lg"
              >
                Get a Quote
              </Button>
              <Button
                href="/contact"
                variant="secondary"
                size="lg"
                className="border-background/30 text-background hover:border-background/60 hover:bg-background/10"
              >
                Contact Us
              </Button>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
