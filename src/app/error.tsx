"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="flex min-h-[60vh] items-center py-28">
      <Container>
        <p className="font-display text-[0.7rem] uppercase tracking-[0.22em] text-muted">
          Error
        </p>
        <h1 className="mt-4 font-display text-4xl font-medium tracking-tight sm:text-5xl">
          Something went wrong.
        </h1>
        <p className="mt-5 max-w-lg text-muted">
          This page hit an unexpected error. You can try again or return home
          while we investigate.
        </p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Button type="button" onClick={reset}>
            Try again
          </Button>
          <Button href="/" variant="secondary">
            Back home
          </Button>
        </div>
      </Container>
    </section>
  );
}
