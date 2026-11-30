import { Prisma, PublishStatus } from "@/generated/prisma/client";
import { prisma } from "@/lib/server/db";

const published = { status: PublishStatus.PUBLISHED };

export async function listPublishedServices(input?: {
  skip?: number;
  take?: number;
  q?: string;
}) {
  const where: Prisma.ServiceWhereInput = {
    ...published,
    ...(input?.q
      ? {
          OR: [
            { title: { contains: input.q, mode: "insensitive" } },
            { summary: { contains: input.q, mode: "insensitive" } },
          ],
        }
      : {}),
  };

  const [items, total] = await Promise.all([
    prisma.service.findMany({
      where,
      orderBy: [{ sortOrder: "asc" }, { title: "asc" }],
      skip: input?.skip,
      take: input?.take,
      select: {
        slug: true,
        title: true,
        summary: true,
        featured: true,
        sortOrder: true,
        category: { select: { slug: true, name: true } },
      },
    }),
    prisma.service.count({ where }),
  ]);

  return { items, total };
}

export async function getPublishedServiceBySlug(slug: string) {
  return prisma.service.findFirst({
    where: { slug, ...published },
    select: {
      slug: true,
      title: true,
      summary: true,
      description: true,
      features: true,
      process: true,
      faqs: true,
      featured: true,
      category: { select: { slug: true, name: true } },
      seo: {
        select: {
          title: true,
          description: true,
          canonicalPath: true,
          noIndex: true,
        },
      },
    },
  });
}

export async function listPublishedPortfolio(input?: {
  skip?: number;
  take?: number;
  q?: string;
  category?: string;
}) {
  const where: Prisma.PortfolioWhereInput = {
    ...published,
    ...(input?.category
      ? { category: { slug: input.category } }
      : {}),
    ...(input?.q
      ? {
          OR: [
            { title: { contains: input.q, mode: "insensitive" } },
            { excerpt: { contains: input.q, mode: "insensitive" } },
            { tags: { has: input.q } },
          ],
        }
      : {}),
  };

  const [items, total] = await Promise.all([
    prisma.portfolio.findMany({
      where,
      orderBy: [{ sortOrder: "asc" }, { title: "asc" }],
      skip: input?.skip,
      take: input?.take,
      select: {
        slug: true,
        title: true,
        excerpt: true,
        summary: true,
        mediaLabel: true,
        yearLabel: true,
        tags: true,
        isDemo: true,
        category: { select: { slug: true, name: true } },
      },
    }),
    prisma.portfolio.count({ where }),
  ]);

  return { items, total };
}

export async function getPublishedPortfolioBySlug(slug: string) {
  return prisma.portfolio.findFirst({
    where: { slug, ...published },
    select: {
      slug: true,
      title: true,
      excerpt: true,
      summary: true,
      mediaLabel: true,
      yearLabel: true,
      tags: true,
      isDemo: true,
      category: { select: { slug: true, name: true } },
      media: {
        orderBy: { sortOrder: "asc" },
        select: {
          kind: true,
          url: true,
          alt: true,
          sortOrder: true,
        },
      },
      seo: {
        select: {
          title: true,
          description: true,
          canonicalPath: true,
          noIndex: true,
        },
      },
    },
  });
}

export async function listPublishedCategories(type?: string) {
  return prisma.category.findMany({
    where: type ? { type } : undefined,
    orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
    select: {
      slug: true,
      name: true,
      description: true,
      type: true,
      sortOrder: true,
    },
  });
}

export async function listPublishedBlog(input?: {
  skip?: number;
  take?: number;
  q?: string;
  category?: string;
  sort?: "newest" | "oldest" | "title";
}) {
  const where: Prisma.BlogWhereInput = {
    ...published,
    ...(input?.category ? { category: { slug: input.category } } : {}),
    ...(input?.q
      ? {
          OR: [
            { title: { contains: input.q, mode: "insensitive" } },
            { excerpt: { contains: input.q, mode: "insensitive" } },
          ],
        }
      : {}),
  };

  const orderBy: Prisma.BlogOrderByWithRelationInput[] =
    input?.sort === "oldest"
      ? [{ publishedAt: "asc" }]
      : input?.sort === "title"
        ? [{ title: "asc" }]
        : [{ publishedAt: "desc" }];

  const [items, total] = await Promise.all([
    prisma.blog.findMany({
      where,
      orderBy,
      skip: input?.skip,
      take: input?.take,
      select: {
        slug: true,
        title: true,
        excerpt: true,
        readingTime: true,
        isSample: true,
        publishedAt: true,
        category: { select: { slug: true, name: true } },
      },
    }),
    prisma.blog.count({ where }),
  ]);

  return { items, total };
}

export async function getPublishedBlogBySlug(slug: string) {
  return prisma.blog.findFirst({
    where: { slug, ...published },
    select: {
      slug: true,
      title: true,
      excerpt: true,
      body: true,
      readingTime: true,
      isSample: true,
      publishedAt: true,
      category: { select: { slug: true, name: true } },
      seo: {
        select: {
          title: true,
          description: true,
          canonicalPath: true,
          noIndex: true,
        },
      },
    },
  });
}

export async function listRelatedBlog(slug: string, categorySlug?: string | null) {
  return prisma.blog.findMany({
    where: {
      ...published,
      slug: { not: slug },
      ...(categorySlug ? { category: { slug: categorySlug } } : {}),
    },
    take: 3,
    orderBy: { publishedAt: "desc" },
    select: {
      slug: true,
      title: true,
      excerpt: true,
      category: { select: { slug: true, name: true } },
    },
  });
}

export async function listPublishedCaseStudies(input?: {
  skip?: number;
  take?: number;
  q?: string;
}) {
  const where: Prisma.CaseStudyWhereInput = {
    ...published,
    ...(input?.q
      ? {
          OR: [
            { title: { contains: input.q, mode: "insensitive" } },
            { focus: { contains: input.q, mode: "insensitive" } },
          ],
        }
      : {}),
  };

  const [items, total] = await Promise.all([
    prisma.caseStudy.findMany({
      where,
      orderBy: [{ title: "asc" }],
      skip: input?.skip,
      take: input?.take,
      select: {
        slug: true,
        title: true,
        focus: true,
        isDemo: true,
        category: { select: { slug: true, name: true } },
      },
    }),
    prisma.caseStudy.count({ where }),
  ]);

  return { items, total };
}

export async function getPublishedCaseStudyBySlug(slug: string) {
  return prisma.caseStudy.findFirst({
    where: { slug, ...published },
    select: {
      slug: true,
      title: true,
      focus: true,
      challenge: true,
      approach: true,
      solution: true,
      resultsNote: true,
      isDemo: true,
      category: { select: { slug: true, name: true } },
      seo: {
        select: {
          title: true,
          description: true,
          canonicalPath: true,
          noIndex: true,
        },
      },
    },
  });
}

export async function listPublishedPricing() {
  return prisma.pricingPlan.findMany({
    where: published,
    orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
    select: {
      slug: true,
      name: true,
      summary: true,
      suitedFor: true,
      includes: true,
      pricingNote: true,
    },
  });
}

export async function listPublishedFaqs() {
  return prisma.fAQ.findMany({
    where: published,
    orderBy: [{ sortOrder: "asc" }],
    select: {
      question: true,
      answer: true,
      sortOrder: true,
    },
  });
}

export async function listPublishedTestimonials() {
  return prisma.testimonial.findMany({
    where: {
      ...published,
      isVerified: true,
    },
    orderBy: [{ sortOrder: "asc" }],
    select: {
      quote: true,
      authorName: true,
      authorRole: true,
      company: true,
    },
  });
}

export async function getSiteSettings() {
  return prisma.siteSettings.findUnique({
    where: { id: "default" },
    select: {
      siteName: true,
      tagline: true,
      description: true,
      email: true,
      phoneDisplay: true,
      location: true,
      whatsappNumber: true,
      socialInstagram: true,
      socialLinkedin: true,
      defaultCurrency: true,
    },
  });
}

export async function searchPublishedContent(input: {
  q: string;
  skip?: number;
  take?: number;
}) {
  const q = input.q;
  const [services, portfolio, blog, caseStudies] = await Promise.all([
    prisma.service.findMany({
      where: {
        ...published,
        OR: [
          { title: { contains: q, mode: "insensitive" } },
          { summary: { contains: q, mode: "insensitive" } },
        ],
      },
      take: 10,
      select: { slug: true, title: true, summary: true },
    }),
    prisma.portfolio.findMany({
      where: {
        ...published,
        OR: [
          { title: { contains: q, mode: "insensitive" } },
          { excerpt: { contains: q, mode: "insensitive" } },
        ],
      },
      take: 10,
      select: { slug: true, title: true, excerpt: true, isDemo: true },
    }),
    prisma.blog.findMany({
      where: {
        ...published,
        OR: [
          { title: { contains: q, mode: "insensitive" } },
          { excerpt: { contains: q, mode: "insensitive" } },
        ],
      },
      take: 10,
      select: { slug: true, title: true, excerpt: true, isSample: true },
    }),
    prisma.caseStudy.findMany({
      where: {
        ...published,
        OR: [
          { title: { contains: q, mode: "insensitive" } },
          { focus: { contains: q, mode: "insensitive" } },
        ],
      },
      take: 10,
      select: { slug: true, title: true, focus: true, isDemo: true },
    }),
  ]);

  const items = [
    ...services.map((item) => ({
      type: "service" as const,
      slug: item.slug,
      title: item.title,
      summary: item.summary,
      href: `/services/${item.slug}`,
    })),
    ...portfolio.map((item) => ({
      type: "portfolio" as const,
      slug: item.slug,
      title: item.title,
      summary: item.excerpt,
      href: `/portfolio/${item.slug}`,
      isDemo: item.isDemo,
    })),
    ...blog.map((item) => ({
      type: "blog" as const,
      slug: item.slug,
      title: item.title,
      summary: item.excerpt,
      href: `/blog/${item.slug}`,
      isSample: item.isSample,
    })),
    ...caseStudies.map((item) => ({
      type: "case-study" as const,
      slug: item.slug,
      title: item.title,
      summary: item.focus,
      href: `/case-studies/${item.slug}`,
      isDemo: item.isDemo,
    })),
  ];

  const pageItems = items.slice(
    input.skip ?? 0,
    (input.skip ?? 0) + (input.take ?? 20),
  );

  return { items: pageItems, total: items.length };
}
