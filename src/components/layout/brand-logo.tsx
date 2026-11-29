import Image from "next/image";
import Link from "next/link";
import { AnimatedLogo } from "@/components/layout/animated-logo";
import { cn } from "@/lib/cn";
import { SITE } from "@/lib/constants";

type BrandLogoProps = {
  className?: string;
  priority?: boolean;
  showWordmark?: boolean;
  /** Defaults to true when `priority` (header). */
  animated?: boolean;
};

const ICON = { width: 1254, height: 1254 } as const;

export function BrandLogo({
  className,
  priority = false,
  showWordmark = true,
  animated,
}: BrandLogoProps) {
  const shouldAnimate = animated ?? priority;

  return (
    <Link
      id={priority ? "tpd-nav-logo" : undefined}
      href="/"
      className={cn(
        "group inline-flex shrink-0 items-center text-foreground",
        className,
      )}
      aria-label={`${SITE.name} home`}
    >
      {showWordmark ? (
        <AnimatedLogo animated={shouldAnimate} />
      ) : (
        <Image
          src="/logo/icon.svg"
          alt=""
          width={ICON.width}
          height={ICON.height}
          priority={priority}
          className="h-14 w-14 object-contain dark:invert sm:h-16 sm:w-16"
        />
      )}
    </Link>
  );
}
