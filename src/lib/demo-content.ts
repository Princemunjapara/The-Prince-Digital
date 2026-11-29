/**
 * Demo / placeholder content for Phase 1.
 * Clearly marked — replace with CMS data in Phase 3.
 * Do not present these as real clients, awards, or metrics.
 */

export const DEMO_NOTICE =
  "Demo content for layout preview — not a live client project.";

export const services = [
  {
    slug: "digital-marketing",
    title: "Digital Marketing",
    summary: "Campaigns that connect brands with the right audiences.",
  },
  {
    slug: "social-media-management",
    title: "Social Media Management",
    summary: "Consistent presence, content calendars, and community care.",
  },
  {
    slug: "graphic-design",
    title: "Graphic Design",
    summary: "Visual systems for print, digital, and campaign assets.",
  },
  {
    slug: "festival-posting",
    title: "Festival Posting",
    summary: "Seasonal creatives timed for cultural moments that matter.",
  },
  {
    slug: "brand-identity",
    title: "Brand Identity",
    summary: "Logos, typography, and guidelines that hold over time.",
  },
  {
    slug: "photography",
    title: "Photography",
    summary: "Editorial and commercial stills with a monochrome edge.",
  },
  {
    slug: "product-photography",
    title: "Product Photography",
    summary: "Clean product stories built for commerce and ads.",
  },
  {
    slug: "jewellery-photography",
    title: "Jewellery Photography",
    summary: "Detail-led jewellery imagery for luxury and retail.",
  },
  {
    slug: "fashion-photography",
    title: "Fashion Photography",
    summary: "Lookbooks and campaign imagery with editorial pacing.",
  },
  {
    slug: "videography",
    title: "Videography",
    summary: "Films and brand stories with deliberate craft.",
  },
  {
    slug: "commercial-reels",
    title: "Commercial Reels",
    summary: "Short-form video shaped for reach and conversion.",
  },
  {
    slug: "website-development",
    title: "Website Development",
    summary: "Fast, accessible sites with premium interaction design.",
  },
  {
    slug: "ecommerce-development",
    title: "E-commerce Development",
    summary: "Storefronts built to sell with clarity and speed.",
  },
  {
    slug: "mobile-app-development",
    title: "Mobile App Development",
    summary: "Native-feeling apps for iOS and Android experiences.",
  },
  {
    slug: "seo",
    title: "SEO",
    summary: "Technical and content SEO grounded in measurable search intent.",
  },
  {
    slug: "ai-automation",
    title: "AI Automation",
    summary: "Workflows that remove friction from operations and marketing.",
  },
  {
    slug: "ai-chatbots",
    title: "AI Chatbots",
    summary: "Conversational agents trained on your brand and knowledge.",
  },
  {
    slug: "custom-software-development",
    title: "Custom Software Development",
    summary: "Bespoke systems when off-the-shelf tools fall short.",
  },
] as const;

export const featuredServices = [
  "digital-marketing",
  "brand-identity",
  "photography",
  "website-development",
  "commercial-reels",
  "ai-automation",
] as const;

export type DemoProject = {
  slug: string;
  title: string;
  category: string;
  year: string;
  excerpt: string;
  isDemo: true;
};

export const demoProjects: DemoProject[] = [
  {
    slug: "atelier-rebrand",
    title: "Atelier Rebrand",
    category: "Brand Identity",
    year: "Demo",
    excerpt: "Placeholder editorial identity exploration for layout review.",
    isDemo: true,
  },
  {
    slug: "lumen-commerce",
    title: "Lumen Commerce",
    category: "E-commerce",
    year: "Demo",
    excerpt: "Placeholder storefront concept — not a shipped client build.",
    isDemo: true,
  },
  {
    slug: "noir-lookbook",
    title: "Noir Lookbook",
    category: "Fashion Photography",
    year: "Demo",
    excerpt: "Monochrome photography grid used as visual scaffolding.",
    isDemo: true,
  },
  {
    slug: "pulse-campaign",
    title: "Pulse Campaign",
    category: "Digital Marketing",
    year: "Demo",
    excerpt: "Sample campaign frames for homepage composition only.",
    isDemo: true,
  },
];

export const processSteps = [
  {
    step: "01",
    title: "Discover",
    description:
      "We listen, audit, and define the problem before proposing solutions.",
  },
  {
    step: "02",
    title: "Define",
    description:
      "Strategy, scope, and creative direction aligned to measurable goals.",
  },
  {
    step: "03",
    title: "Design",
    description:
      "Visual systems, prototypes, and narratives refined with your team.",
  },
  {
    step: "04",
    title: "Deliver",
    description:
      "Build, launch, and iterate with clear ownership and documentation.",
  },
] as const;

export const demoCaseStudies = [
  {
    slug: "demo-brand-system",
    title: "Building a coherent brand system",
    focus: "Identity · Guidelines",
    isDemo: true as const,
  },
  {
    slug: "demo-commerce-refresh",
    title: "Refreshing a product-led storefront",
    focus: "UX · Development",
    isDemo: true as const,
  },
  {
    slug: "demo-content-engine",
    title: "Running a seasonal content engine",
    focus: "Social · Design",
    isDemo: true as const,
  },
];

export const techStack = [
  "Next.js",
  "TypeScript",
  "React",
  "Tailwind CSS",
  "Three.js",
  "PostgreSQL",
  "Prisma",
  "Cloudinary",
  "Figma",
  "After Effects",
] as const;

export const faqs = [
  {
    question: "What kinds of projects do you take on?",
    answer:
      "Brand identity, photography and film, websites and commerce, digital marketing, and custom software — often as connected programmes rather than isolated deliverables.",
  },
  {
    question: "Do you work with clients outside Surat?",
    answer:
      "Yes. We are based in Surat, Gujarat, and collaborate with teams across India and internationally through structured remote workflows.",
  },
  {
    question: "How do engagements usually start?",
    answer:
      "Share a brief via Contact or Get a Quote. We respond with clarifying questions, a proposed scope, and next steps — without pressure or fabricated promises.",
  },
  {
    question: "Can we hire you for a single service?",
    answer:
      "Absolutely. Many clients begin with photography, a website, or social management and expand once the foundation is solid.",
  },
  {
    question: "How do revisions and feedback work?",
    answer:
      "Each proposal defines revision rounds. Clients receive structured feedback windows so quality stays high without endless scope drift.",
  },
] as const;
