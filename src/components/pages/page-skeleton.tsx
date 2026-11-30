import { Container } from "@/components/ui/container";
import { cn } from "@/lib/cn";

function Bone({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "animate-pulse rounded-sm bg-foreground/8 dark:bg-foreground/10",
        className,
      )}
    />
  );
}

export function PageSkeleton() {
  return (
    <div className="min-h-[60vh] bg-background pt-28 pb-20" aria-hidden>
      <Container>
        <Bone className="h-3 w-40" />
        <Bone className="mt-8 h-12 w-full max-w-2xl" />
        <Bone className="mt-4 h-12 w-full max-w-xl" />
        <Bone className="mt-6 h-5 w-full max-w-lg" />
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <Bone className="h-48 w-full" />
          <Bone className="h-48 w-full" />
          <Bone className="h-48 w-full" />
        </div>
      </Container>
    </div>
  );
}
