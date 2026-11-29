import Link from "next/link";
import { BrandLogo } from "@/components/layout/brand-logo";
import { Container } from "@/components/ui/container";
import { SITE, getWhatsAppUrl } from "@/lib/constants";
import { footerNav } from "@/lib/navigation";

export function SiteFooter() {
  const whatsapp = getWhatsAppUrl(
    "Hello The Prince Digital — I'd like to discuss a project.",
  );
  return (
    <footer className="border-t border-foreground/10 bg-surface">
      <Container className="py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <BrandLogo />
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-muted">
              {SITE.tagline} A creative, digital marketing, photography and
              technology studio based in {SITE.location}.
            </p>
            <div className="mt-8 space-y-2 text-sm text-muted">
              <p>
                <a
                  href={`mailto:${SITE.email}`}
                  className="transition-colors hover:text-foreground"
                >
                  {SITE.email}
                </a>
              </p>
              {whatsapp ? (
                <p>
                  <a
                    href={whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-foreground"
                  >
                    WhatsApp
                  </a>
                </p>
              ) : (
                <p className="text-xs">
                  Add `NEXT_PUBLIC_WHATSAPP_NUMBER` to enable WhatsApp.
                </p>
              )}
            </div>
          </div>

          <div className="grid gap-10 sm:grid-cols-3 lg:col-span-7">
            {(
              [
                ["Studio", footerNav.studio],
                ["Work", footerNav.work],
                ["Resources", footerNav.resources],
              ] as const
            ).map(([title, items]) => (
              <div key={title}>
                <p className="mb-4 font-display text-[0.68rem] uppercase tracking-[0.2em] text-muted">
                  {title}
                </p>
                <ul className="space-y-3">
                  {items.map((item) => (
                    <li key={item.href + item.label}>
                      <Link
                        href={item.href}
                        className="text-sm text-foreground/80 transition-colors hover:text-foreground"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-foreground/10 pt-8 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {SITE.name}. All rights reserved.
          </p>
          <p className="font-display uppercase tracking-[0.16em]">
            {SITE.location}
          </p>
        </div>
      </Container>
    </footer>
  );
}
