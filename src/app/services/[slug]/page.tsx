import Link from "next/link";
import { notFound } from "next/navigation";
import { FaqList } from "@/components/pages/faq-list";
import { PageCta } from "@/components/pages/page-cta";
import { PageHero } from "@/components/pages/page-hero";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import {
  getPublishedServiceBySlug,
  listPublishedServices,
} from "@/lib/server/content";
import { createPageMetadata } from "@/lib/seo";

type ServicePageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  try {
    const { items } = await listPublishedServices({ take: 100 });
    return items.map((service) => ({ slug: service.slug }));
  } catch {
    return [];
  }
}

export async function generateMetadata({ params }: ServicePageProps) {
  const { slug } = await params;
  try {
    const service = await getPublishedServiceBySlug(slug);
    if (!service) {
      return createPageMetadata({
        title: "Service",
        description: "Service detail",
        noIndex: true,
      });
    }
    return createPageMetadata({
      title: service.seo?.title || service.title,
      description: service.seo?.description || service.summary,
      path: `/services/${service.slug}`,
    });
  } catch {
    return createPageMetadata({
      title: "Service",
      description: "Service detail",
      noIndex: true,
    });
  }
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params;
  let service;
  try {
    service = await getPublishedServiceBySlug(slug);
  } catch {
    notFound();
  }
  if (!service) notFound();

  const faqs = Array.isArray(service.faqs)
    ? (service.faqs as { question: string; answer: string }[])
    : [];

  return (
    <>
      <PageHero
        eyebrow="Service"
        title={service.title}
        description={service.description}
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: service.title },
        ]}
      >
        <p className="mt-8">
          <Link
            href="/get-a-quote"
            className="font-display text-[0.7rem] uppercase tracking-[0.18em] underline-offset-4 hover:underline"
          >
            Inquire about {service.title}
          </Link>
        </p>
      </PageHero>

      <section className="bg-background py-20 sm:py-28">
        <Container>
          <div className="grid gap-14 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <SectionHeading eyebrow="Features" title="What this engagement covers." />
            </Reveal>
            <ul className="space-y-4 lg:col-span-7">
              {service.features.map((feature, index) => (
                <Reveal key={feature} as="li" delay={index * 0.04}>
                  <div className="border-l border-foreground/20 pl-5">
                    <p className="font-display text-[0.65rem] uppercase tracking-[0.16em] text-muted">
                      {String(index + 1).padStart(2, "0")}
                    </p>
                    <p className="mt-2 text-base leading-relaxed">{feature}</p>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <section className="border-y border-foreground/10 bg-surface py-20 sm:py-28">
        <Container>
          <Reveal>
            <SectionHeading eyebrow="Process" title="How we typically work." />
          </Reveal>
          <ol className="mt-12 grid gap-6 md:grid-cols-2">
            {service.process.map((step, index) => (
              <Reveal key={step} as="li" delay={index * 0.04}>
                <div className="border border-foreground/10 bg-background p-6">
                  <p className="font-display text-[0.65rem] uppercase tracking-[0.16em] text-muted">
                    Step {String(index + 1).padStart(2, "0")}
                  </p>
                  <p className="mt-4 text-base leading-relaxed">{step}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </Container>
      </section>

      <section className="bg-background py-20 sm:py-28">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-4">
              <SectionHeading eyebrow="FAQ" title="Common questions." />
            </Reveal>
            <div className="lg:col-span-8">
              <FaqList items={faqs} />
            </div>
          </div>
        </Container>
      </section>

      <PageCta
        title={`Start a ${service.title} inquiry.`}
        description="Share goals, timeline, and constraints — we will respond with clarifying questions."
        primaryHref="/get-a-quote"
        primaryLabel="Get a Quote"
      />
    </>
  );
}
