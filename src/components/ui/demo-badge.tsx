import { DEMO_NOTICE } from "@/lib/demo-content";
import { cn } from "@/lib/cn";

type DemoBadgeProps = {
  className?: string;
  label?: string;
};

export function DemoBadge({
  className,
  label = "Demo content",
}: DemoBadgeProps) {
  return (
    <span
      title={DEMO_NOTICE}
      className={cn(
        "inline-flex items-center border border-current/20 px-2 py-0.5 font-display text-[0.6rem] uppercase tracking-[0.16em] text-muted",
        className,
      )}
    >
      {label}
    </span>
  );
}
