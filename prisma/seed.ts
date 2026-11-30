import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient, PublishStatus } from "../src/generated/prisma/client";
import {
  blogArticles,
  caseStudies,
  getAllServices,
  portfolioProjects,
  pricingPackages,
} from "../src/lib/content";
import { faqs } from "../src/lib/demo-content";
import { SITE } from "../src/lib/constants";
import { normalizePostgresUrl } from "../src/lib/server/pg-url";

const adapter = new PrismaPg({
  connectionString: normalizePostgresUrl(process.env.DATABASE_URL!),
});
const prisma = new PrismaClient({ adapter });

async function main() {
  if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL is required to seed.");
  }

  console.log("Seeding site settings…");
  await prisma.siteSettings.upsert({
    where: { id: "default" },
    create: {
      id: "default",
      siteName: SITE.name,
      tagline: SITE.tagline,
      description: SITE.description,
      email: SITE.email,
      phoneDisplay: SITE.phoneDisplay,
      location: SITE.location,
      whatsappNumber: SITE.whatsappNumber || null,
      socialInstagram: SITE.social.instagram,
      socialLinkedin: SITE.social.linkedin,
      defaultCurrency: "INR",
    },
    update: {
      siteName: SITE.name,
      tagline: SITE.tagline,
      description: SITE.description,
      email: SITE.email,
      phoneDisplay: SITE.phoneDisplay,
      location: SITE.location,
      defaultCurrency: "INR",
    },
  });

  console.log("Seeding categories…");
  const serviceCategory = await prisma.category.upsert({
    where: { slug: "services" },
    create: {
      name: "Services",
      slug: "services",
      type: "SERVICE",
      sortOrder: 0,
    },
    update: {},
  });

  const portfolioCategoryMap = new Map<string, string>();
  const uniquePortfolioCategories = [
    ...new Set(portfolioProjects.map((project) => project.category)),
  ];
  for (const [index, name] of uniquePortfolioCategories.entries()) {
    const slug = name.toLowerCase().replace(/\s+/g, "-");
    const category = await prisma.category.upsert({
      where: { slug },
      create: {
        name,
        slug,
        type: "PORTFOLIO",
        sortOrder: index,
      },
      update: { name },
    });
    portfolioCategoryMap.set(name, category.id);
  }

  const blogCategoryMap = new Map<string, string>();
  const uniqueBlogCategories = [
    ...new Set(blogArticles.map((article) => article.category)),
  ];
  for (const [index, name] of uniqueBlogCategories.entries()) {
    const slug = `blog-${name.toLowerCase()}`;
    const category = await prisma.category.upsert({
      where: { slug },
      create: {
        name,
        slug,
        type: "BLOG",
        sortOrder: index,
      },
      update: { name },
    });
    blogCategoryMap.set(name, category.id);
  }

  console.log("Seeding services…");
  const services = getAllServices();
  for (const [index, service] of services.entries()) {
    await prisma.service.upsert({
      where: { slug: service.slug },
      create: {
        slug: service.slug,
        title: service.title,
        summary: service.summary,
        description: service.description,
        features: [...service.features],
        process: [...service.process],
        faqs: service.faqs,
        status: PublishStatus.PUBLISHED,
        sortOrder: index,
        featured: [
          "digital-marketing",
          "brand-identity",
          "photography",
          "website-development",
          "commercial-reels",
          "ai-automation",
        ].includes(service.slug),
        categoryId: serviceCategory.id,
        publishedAt: new Date(),
      },
      update: {
        title: service.title,
        summary: service.summary,
        description: service.description,
        features: [...service.features],
        process: [...service.process],
        faqs: service.faqs,
        status: PublishStatus.PUBLISHED,
        sortOrder: index,
        publishedAt: new Date(),
      },
    });
  }

  console.log("Seeding portfolio (demo)…");
  for (const [index, project] of portfolioProjects.entries()) {
    await prisma.portfolio.upsert({
      where: { slug: project.slug },
      create: {
        slug: project.slug,
        title: project.title,
        excerpt: project.excerpt,
        summary: project.summary,
        mediaLabel: project.mediaLabel,
        yearLabel: project.year,
        tags: [...project.tags],
        isDemo: true,
        status: PublishStatus.PUBLISHED,
        sortOrder: index,
        categoryId: portfolioCategoryMap.get(project.category),
        publishedAt: new Date(),
      },
      update: {
        title: project.title,
        excerpt: project.excerpt,
        summary: project.summary,
        mediaLabel: project.mediaLabel,
        yearLabel: project.year,
        tags: [...project.tags],
        isDemo: true,
        status: PublishStatus.PUBLISHED,
        sortOrder: index,
        categoryId: portfolioCategoryMap.get(project.category),
        publishedAt: new Date(),
      },
    });
  }

  console.log("Seeding case studies (demo)…");
  for (const study of caseStudies) {
    await prisma.caseStudy.upsert({
      where: { slug: study.slug },
      create: {
        slug: study.slug,
        title: study.title,
        focus: study.focus,
        challenge: study.challenge,
        approach: study.approach,
        solution: study.solution,
        resultsNote: study.resultsNote,
        isDemo: true,
        status: PublishStatus.PUBLISHED,
        publishedAt: new Date(),
      },
      update: {
        title: study.title,
        focus: study.focus,
        challenge: study.challenge,
        approach: study.approach,
        solution: study.solution,
        resultsNote: study.resultsNote,
        isDemo: true,
        status: PublishStatus.PUBLISHED,
        publishedAt: new Date(),
      },
    });
  }

  console.log("Seeding blog samples…");
  for (const article of blogArticles) {
    await prisma.blog.upsert({
      where: { slug: article.slug },
      create: {
        slug: article.slug,
        title: article.title,
        excerpt: article.excerpt,
        body: [...article.body],
        readingTime: article.readingTime,
        isSample: true,
        status: PublishStatus.PUBLISHED,
        categoryId: blogCategoryMap.get(article.category),
        publishedAt: new Date(),
      },
      update: {
        title: article.title,
        excerpt: article.excerpt,
        body: [...article.body],
        readingTime: article.readingTime,
        isSample: true,
        status: PublishStatus.PUBLISHED,
        categoryId: blogCategoryMap.get(article.category),
        publishedAt: new Date(),
      },
    });
  }

  console.log("Seeding pricing…");
  for (const [index, pack] of pricingPackages.entries()) {
    await prisma.pricingPlan.upsert({
      where: { slug: pack.slug },
      create: {
        slug: pack.slug,
        name: pack.name,
        summary: pack.summary,
        suitedFor: pack.suitedFor,
        includes: [...pack.includes],
        pricingNote: pack.pricingNote,
        status: PublishStatus.PUBLISHED,
        sortOrder: index,
        publishedAt: new Date(),
      },
      update: {
        name: pack.name,
        summary: pack.summary,
        suitedFor: pack.suitedFor,
        includes: [...pack.includes],
        pricingNote: pack.pricingNote,
        status: PublishStatus.PUBLISHED,
        sortOrder: index,
        publishedAt: new Date(),
      },
    });
  }

  console.log("Seeding FAQs…");
  for (const [index, item] of faqs.entries()) {
    const existing = await prisma.fAQ.findFirst({
      where: { question: item.question },
    });
    if (existing) {
      await prisma.fAQ.update({
        where: { id: existing.id },
        data: {
          answer: item.answer,
          status: PublishStatus.PUBLISHED,
          sortOrder: index,
          publishedAt: new Date(),
        },
      });
    } else {
      await prisma.fAQ.create({
        data: {
          question: item.question,
          answer: item.answer,
          status: PublishStatus.PUBLISHED,
          sortOrder: index,
          publishedAt: new Date(),
        },
      });
    }
  }

  await prisma.quoteSequence.upsert({
    where: { id: "quote" },
    create: {
      id: "quote",
      year: new Date().getUTCFullYear(),
      lastValue: 0,
    },
    update: {},
  });

  console.log("Seed complete. No fake testimonials created.");
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
