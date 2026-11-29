import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center py-28">
      <Container>
        <p className="font-display text-[0.7rem] uppercase tracking-[0.22em] text-muted">
          404
        </p>
        <h1 className="mt-4 font-display text-4xl font-medium tracking-tight sm:text-5xl">
          This page is not here yet.
        </h1>
        <p className="mt-5 max-w-lg text-muted">
          Some public routes arrive in Phase 2. Head home or start a project
          while we finish the rest of the site.
        </p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Button href="/">Back home</Button>
          <Button href="/quote" variant="secondary">
            Start a Project
          </Button>
        </div>
      </Container>
    </section>
  );
}
