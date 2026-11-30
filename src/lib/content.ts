/**
 * Phase 2 public-page content.
 * Structured for future CMS replacement — clearly marked demo/sample where needed.
 */

import { processSteps, services } from "@/lib/demo-content";

export type ServiceDetail = {
  slug: (typeof services)[number]["slug"];
  title: string;
  summary: string;
  description: string;
  features: string[];
  process: string[];
  faqs: { question: string; answer: string }[];
};

const serviceExtras: Record<
  string,
  Omit<ServiceDetail, "slug" | "title" | "summary">
> = {
  "digital-marketing": {
    description:
      "Strategy, channel planning, and creative execution for campaigns that respect the brand and the audience. We focus on clarity of offer, measurable experiments, and creative that earns attention without noise.",
    features: [
      "Campaign strategy and channel mix",
      "Creative direction for ads and landing pages",
      "Performance reporting with plain-language insights",
      "Iteration loops tied to agreed goals",
    ],
    process: [
      "Audit current presence and goals",
      "Define audience, offer, and messaging",
      "Produce and launch creative",
      "Measure, refine, and document learnings",
    ],
    faqs: [
      {
        question: "Do you manage paid media end-to-end?",
        answer:
          "Yes — strategy, creative, and optimisation can sit in one engagement, or we can support a team that already runs media in-house.",
      },
      {
        question: "How do you report results?",
        answer:
          "We share agreed metrics and qualitative observations. We do not invent vanity numbers or fabricate case metrics.",
      },
    ],
  },
  "social-media-management": {
    description:
      "Consistent social presence with a content system your team can trust — calendars, community replies, and creatives that stay on-brand across festivals and campaigns.",
    features: [
      "Content calendars and posting cadence",
      "Caption and creative frameworks",
      "Community response guidelines",
      "Monthly performance reviews",
    ],
    process: [
      "Define voice, pillars, and platforms",
      "Build a reusable content system",
      "Produce and schedule",
      "Engage, report, and refine",
    ],
    faqs: [
      {
        question: "Which platforms do you cover?",
        answer:
          "Typically Instagram, LinkedIn, and Meta properties — scoped to where your audience actually is.",
      },
    ],
  },
  "graphic-design": {
    description:
      "Campaign assets, print, and digital layouts with a disciplined monochrome-first sensibility that can expand into brand colour systems when needed.",
    features: [
      "Campaign key visuals",
      "Print and digital layouts",
      "Social and ad creative systems",
      "File handoff ready for production",
    ],
    process: [
      "Brief and reference review",
      "Concept directions",
      "Design development",
      "Final art and export packs",
    ],
    faqs: [
      {
        question: "Can you work inside an existing brand kit?",
        answer:
          "Yes. We follow provided guidelines and flag gaps rather than inventing a conflicting system.",
      },
    ],
  },
  "festival-posting": {
    description:
      "Seasonal and cultural creatives planned ahead of festivals so brands show up on time with respectful, on-brand messaging.",
    features: [
      "Festival calendar planning",
      "Template systems for rapid posting",
      "Localized messaging options",
      "Approval-friendly production flow",
    ],
    process: [
      "Map relevant dates and themes",
      "Design a reusable template kit",
      "Produce scheduled assets",
      "Publish with review checkpoints",
    ],
    faqs: [
      {
        question: "How far in advance should we plan?",
        answer:
          "Four to six weeks before major festivals is ideal so approvals and production stay calm.",
      },
    ],
  },
  "brand-identity": {
    description:
      "Logos, typography, colour, and guidelines built to hold across print, product, and digital — editorial rather than trend-chasing.",
    features: [
      "Logo and mark systems",
      "Typography and colour",
      "Basic brand guidelines",
      "Application examples",
    ],
    process: [
      "Discovery and competitive context",
      "Concept territories",
      "System refinement",
      "Guidelines and rollout assets",
    ],
    faqs: [
      {
        question: "Do you deliver a full brand book?",
        answer:
          "Scope defines depth — from a focused identity kit to extended guidelines. We document what your team will actually use.",
      },
    ],
  },
  photography: {
    description:
      "Editorial and commercial stills with deliberate lighting, composition, and post — suited to brand campaigns, lookbooks, and web.",
    features: [
      "Pre-production planning",
      "On-set direction",
      "Retouching and colour",
      "Web and print-ready deliveries",
    ],
    process: [
      "Creative brief and shot list",
      "Production day",
      "Selects and retouching",
      "Final delivery pack",
    ],
    faqs: [
      {
        question: "Do you provide models, locations, and props?",
        answer:
          "We can coordinate production partners within scope, or work with resources you already have.",
      },
    ],
  },
  "product-photography": {
    description:
      "Clean, commerce-ready product imagery for catalogues, marketplaces, and ads — consistent lighting and cropping standards.",
    features: [
      "Packshot and lifestyle setups",
      "Consistent colour standards",
      "Marketplace crop variants",
      "Retouching for commerce",
    ],
    process: [
      "Product intake and shot matrix",
      "Studio capture",
      "Retouch and QC",
      "Export for channels",
    ],
    faqs: [
      {
        question: "Can you match an existing catalogue style?",
        answer:
          "Yes — we reverse-engineer lighting and framing references so new SKUs sit beside current assets.",
      },
    ],
  },
  "jewellery-photography": {
    description:
      "Detail-led jewellery imagery that respects metal, stone, and craftsmanship — macro clarity without over-processed glitter.",
    features: [
      "Macro and detail capture",
      "Controlled reflections",
      "Lifestyle and lookbook options",
      "Luxury-ready retouching",
    ],
    process: [
      "Piece prep and creative plan",
      "Controlled studio capture",
      "Precision retouching",
      "Delivery for web and print",
    ],
    faqs: [
      {
        question: "Do you shoot on-model as well as still life?",
        answer:
          "Both are available depending on brief — still life, on-model, or mixed campaigns.",
      },
    ],
  },
  "fashion-photography": {
    description:
      "Lookbooks and campaign imagery with editorial pacing — wardrobe, movement, and location treated as one composition.",
    features: [
      "Lookbook and campaign direction",
      "Casting and styling coordination",
      "Location or studio production",
      "Editorial retouching",
    ],
    process: [
      "Mood and shot architecture",
      "Production",
      "Selects",
      "Retouch and layout-ready files",
    ],
    faqs: [
      {
        question: "Can this pair with reels or motion?",
        answer:
          "Yes. Many fashion briefs combine stills and short-form motion in one production day.",
      },
    ],
  },
  videography: {
    description:
      "Brand films and stories with intentional craft — from concept through edit — without overpromising cinematic miracles on every budget.",
    features: [
      "Concept and treatment",
      "Production crew coordination",
      "Edit, colour, and sound",
      "Delivery for web and social",
    ],
    process: [
      "Brief and treatment",
      "Pre-production",
      "Shoot",
      "Post and final masters",
    ],
    faqs: [
      {
        question: "Do you write scripts?",
        answer:
          "We can develop treatments and scripts within the engagement, or collaborate with your writers.",
      },
    ],
  },
  "commercial-reels": {
    description:
      "Short-form video shaped for attention and conversion — hooks, pacing, and captions designed for vertical platforms.",
    features: [
      "Hook-led creative concepts",
      "Vertical production",
      "Caption and cover systems",
      "Platform-ready exports",
    ],
    process: [
      "Offer and audience clarity",
      "Shot plan for vertical",
      "Capture and edit",
      "Iterate on performance notes",
    ],
    faqs: [
      {
        question: "How many reels are typical in a package?",
        answer:
          "Packages are scoped per brief — we recommend a system of templates rather than one-off posts.",
      },
    ],
  },
  "website-development": {
    description:
      "Fast, accessible marketing and product sites with premium interaction design — built on modern Next.js foundations.",
    features: [
      "IA and page design",
      "Accessible front-end build",
      "Motion with reduced-motion respect",
      "CMS-ready content structures",
    ],
    process: [
      "Discovery and sitemap",
      "Design system and pages",
      "Build and QA",
      "Launch and handoff",
    ],
    faqs: [
      {
        question: "Do you maintain sites after launch?",
        answer:
          "Retainer and care plans are available. Phase 3+ tooling will formalise ticketing and updates.",
      },
    ],
  },
  "ecommerce-development": {
    description:
      "Storefronts built to sell with clarity — catalogue structure, checkout flow, and performance treated as product work.",
    features: [
      "Catalogue and collection UX",
      "Checkout and conversion polish",
      "Integrations planning",
      "Performance and accessibility QA",
    ],
    process: [
      "Commerce audit",
      "UX and design",
      "Build and integrations",
      "Launch checklist",
    ],
    faqs: [
      {
        question: "Which platforms do you build on?",
        answer:
          "We select based on catalogue size, ops needs, and budget — custom Next.js storefronts or established commerce platforms.",
      },
    ],
  },
  "mobile-app-development": {
    description:
      "Native-feeling mobile experiences for iOS and Android, scoped honestly around MVP outcomes rather than feature theatre.",
    features: [
      "Product discovery",
      "UX flows and UI",
      "Cross-platform or native build paths",
      "Store submission support",
    ],
    process: [
      "Problem framing and MVP scope",
      "Design prototypes",
      "Build sprints",
      "TestFlight / Play rollout",
    ],
    faqs: [
      {
        question: "Do you handle backend as well?",
        answer:
          "Yes when needed — APIs, auth, and admin can be part of the same programme.",
      },
    ],
  },
  seo: {
    description:
      "Technical and content SEO grounded in search intent — audits, structure, and editorial guidance without guaranteed ranking claims.",
    features: [
      "Technical SEO audits",
      "On-page structure",
      "Content briefs",
      "Measurement setup guidance",
    ],
    process: [
      "Crawl and baseline",
      "Priority roadmap",
      "Implement and brief content",
      "Monitor and iterate",
    ],
    faqs: [
      {
        question: "Do you guarantee rankings?",
        answer:
          "No. We work on controllable inputs and honest measurement — not fabricated promises.",
      },
    ],
  },
  "ai-automation": {
    description:
      "Practical AI workflows that remove operational friction — research, drafting, routing, and internal tools wired to your process.",
    features: [
      "Workflow mapping",
      "Automation design",
      "Human-in-the-loop controls",
      "Documentation for your team",
    ],
    process: [
      "Map repetitive work",
      "Prototype automations",
      "Harden and secure",
      "Train and hand off",
    ],
    faqs: [
      {
        question: "Will this replace our team?",
        answer:
          "We design for leverage, not replacement theatre — tools that free people for higher-judgment work.",
      },
    ],
  },
  "ai-chatbots": {
    description:
      "Conversational agents trained on your brand knowledge with clear escalation paths to humans.",
    features: [
      "Knowledge base structuring",
      "Tone and guardrails",
      "Channel deployment planning",
      "Handoff to human support",
    ],
    process: [
      "Use-case definition",
      "Content and policy prep",
      "Build and test",
      "Launch with monitoring",
    ],
    faqs: [
      {
        question: "Can the bot answer anything?",
        answer:
          "No — we constrain scope deliberately so answers stay accurate and on-brand.",
      },
    ],
  },
  "custom-software-development": {
    description:
      "Bespoke systems when off-the-shelf tools fall short — dashboards, internal tools, and productised workflows.",
    features: [
      "Requirements workshops",
      "Architecture proposals",
      "Iterative delivery",
      "Documentation and training",
    ],
    process: [
      "Problem and success criteria",
      "Technical design",
      "Build in vertical slices",
      "Handoff and support plan",
    ],
    faqs: [
      {
        question: "How do you price custom software?",
        answer:
          "After discovery we propose a scoped engagement. Fixed quotes require a clear brief; discovery itself can be a paid first step.",
      },
    ],
  },
};

export function getAllServices(): ServiceDetail[] {
  return services.map((service) => {
    const extra = serviceExtras[service.slug];
    return {
      slug: service.slug,
      title: service.title,
      summary: service.summary,
      description:
        extra?.description ??
        `${service.summary} Scoped engagements with clear deliverables.`,
      features: extra?.features ?? [
        "Discovery and scoping",
        "Creative or technical execution",
        "Review cycles",
        "Documented handoff",
      ],
      process:
        extra?.process ?? processSteps.map((step) => step.description),
      faqs: extra?.faqs ?? [
        {
          question: "How do we start?",
          answer:
            "Share a brief via Contact or Get a Quote. We respond with clarifying questions and a proposed scope.",
        },
      ],
    };
  });
}

export function getServiceBySlug(slug: string): ServiceDetail | undefined {
  return getAllServices().find((service) => service.slug === slug);
}

export const portfolioCategories = [
  "Photography",
  "Jewellery photography",
  "Product photography",
  "Fashion photography",
  "Videography",
  "Commercial reels",
  "Graphic design",
  "Branding",
  "Website development",
  "AI automation",
] as const;

export type PortfolioCategory = (typeof portfolioCategories)[number];

export type PortfolioProject = {
  slug: string;
  title: string;
  category: PortfolioCategory;
  year: string;
  excerpt: string;
  summary: string;
  mediaLabel: string;
  tags: string[];
  isDemo: true;
};

export const portfolioProjects: PortfolioProject[] = [
  {
    slug: "atelier-rebrand",
    title: "Atelier Rebrand",
    category: "Branding",
    year: "Demo",
    excerpt: "Placeholder editorial identity exploration for layout review.",
    summary:
      "Sample brand system layout used to stress-test typography, spacing, and case-study templates. Not a shipped client engagement.",
    mediaLabel: "Identity frames",
    tags: ["Logo", "Guidelines", "Editorial"],
    isDemo: true,
  },
  {
    slug: "lumen-commerce",
    title: "Lumen Commerce",
    category: "Website development",
    year: "Demo",
    excerpt: "Placeholder storefront concept — not a shipped client build.",
    summary:
      "Demo e-commerce concept for portfolio grid and detail layouts. Replace with live projects when CMS content is ready.",
    mediaLabel: "UI mockups",
    tags: ["Commerce", "UX", "Next.js"],
    isDemo: true,
  },
  {
    slug: "noir-lookbook",
    title: "Noir Lookbook",
    category: "Fashion photography",
    year: "Demo",
    excerpt: "Monochrome photography grid used as visual scaffolding.",
    summary:
      "Editorial photography scaffolding for fashion category filters and media preview patterns.",
    mediaLabel: "Lookbook stills",
    tags: ["Editorial", "Studio", "Monochrome"],
    isDemo: true,
  },
  {
    slug: "pulse-campaign",
    title: "Pulse Campaign",
    category: "Graphic design",
    year: "Demo",
    excerpt: "Sample campaign frames for homepage composition only.",
    summary:
      "Campaign creative placeholders for graphic design filtering and detail pages.",
    mediaLabel: "Campaign boards",
    tags: ["Campaign", "Social", "Print"],
    isDemo: true,
  },
  {
    slug: "facet-jewellery",
    title: "Facet Study",
    category: "Jewellery photography",
    year: "Demo",
    excerpt: "Macro jewellery study used to preview detail photography layouts.",
    summary:
      "Demo jewellery set illustrating macro stills, reflections, and luxury retouch placeholders.",
    mediaLabel: "Macro stills",
    tags: ["Macro", "Luxury", "Still life"],
    isDemo: true,
  },
  {
    slug: "shelf-products",
    title: "Shelf Specimens",
    category: "Product photography",
    year: "Demo",
    excerpt: "Catalogue-style product frames for commerce imagery patterns.",
    summary:
      "Product photography demo for packshot grids and marketplace crop variants.",
    mediaLabel: "Packshots",
    tags: ["Catalogue", "Commerce", "Studio"],
    isDemo: true,
  },
  {
    slug: "frame-narrative",
    title: "Frame Narrative",
    category: "Videography",
    year: "Demo",
    excerpt: "Brand film placeholder for motion project pages.",
    summary:
      "Videography template content — treatment, stills, and delivery notes without fabricated client claims.",
    mediaLabel: "Film stills",
    tags: ["Brand film", "Edit", "Colour"],
    isDemo: true,
  },
  {
    slug: "vertical-hooks",
    title: "Vertical Hooks",
    category: "Commercial reels",
    year: "Demo",
    excerpt: "Short-form reel frames for vertical media previews.",
    summary:
      "Commercial reels demo covering hooks, captions, and cover systems for social platforms.",
    mediaLabel: "Reel frames",
    tags: ["Reels", "Vertical", "Social"],
    isDemo: true,
  },
  {
    slug: "lens-daybook",
    title: "Lens Daybook",
    category: "Photography",
    year: "Demo",
    excerpt: "General photography series for the photography category filter.",
    summary:
      "Broader photography demo spanning editorial and commercial still language.",
    mediaLabel: "Photo series",
    tags: ["Editorial", "Commercial", "Location"],
    isDemo: true,
  },
  {
    slug: "signal-ops",
    title: "Signal Ops",
    category: "AI automation",
    year: "Demo",
    excerpt: "Automation workflow boards used as AI service portfolio samples.",
    summary:
      "Demo automation narrative for AI category — process diagrams and tooling notes only.",
    mediaLabel: "Workflow boards",
    tags: ["Automation", "Ops", "AI"],
    isDemo: true,
  },
];

export function getPortfolioBySlug(slug: string) {
  return portfolioProjects.find((project) => project.slug === slug);
}

export type CaseStudy = {
  slug: string;
  title: string;
  focus: string;
  challenge: string;
  approach: string;
  solution: string;
  resultsNote: string;
  isDemo: true;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "demo-brand-system",
    title: "Building a coherent brand system",
    focus: "Identity · Guidelines",
    challenge:
      "Sample challenge: a growing brand needed consistent identity application across digital and print without a usable guidelines set.",
    approach:
      "Sample approach: audit existing assets, define a compact system, and prototype applications before locking guidelines.",
    solution:
      "Sample solution: a focused identity kit with logo rules, type, colour, and example layouts for web and social.",
    resultsNote:
      "Results are not fabricated. Live metrics will appear only when verified client data is available through the CMS.",
    isDemo: true,
  },
  {
    slug: "demo-commerce-refresh",
    title: "Refreshing a product-led storefront",
    focus: "UX · Development",
    challenge:
      "Sample challenge: a catalogue-heavy storefront needed clearer navigation and faster page performance.",
    approach:
      "Sample approach: map shopping journeys, simplify collection templates, and prioritise performance budgets.",
    solution:
      "Sample solution: redesigned listing and product templates with accessible components and clearer hierarchy.",
    resultsNote:
      "No invented conversion lifts. Replace this narrative with verified outcomes when approved.",
    isDemo: true,
  },
  {
    slug: "demo-content-engine",
    title: "Running a seasonal content engine",
    focus: "Social · Design",
    challenge:
      "Sample challenge: festival and campaign posting lacked a reusable template system.",
    approach:
      "Sample approach: build a calendar, template kit, and approval rhythm the team can sustain.",
    solution:
      "Sample solution: modular creatives and a posting playbook for seasonal peaks.",
    resultsNote:
      "Engagement claims are omitted until real reporting is connected.",
    isDemo: true,
  },
];

export function getCaseStudyBySlug(slug: string) {
  return caseStudies.find((study) => study.slug === slug);
}

export type PricingPackage = {
  slug: string;
  name: string;
  summary: string;
  suitedFor: string;
  includes: string[];
  pricingNote: string;
};

export const pricingPackages: PricingPackage[] = [
  {
    slug: "essentials",
    name: "Essentials",
    summary: "Focused engagements for a single service or a compact campaign.",
    suitedFor: "Startups and teams with a clear, narrow brief.",
    includes: [
      "Discovery call and written scope",
      "One primary service track",
      "Defined revision rounds",
      "Documented handoff",
    ],
    pricingNote: "Inquiry-based pricing — share your brief for a tailored quote.",
  },
  {
    slug: "studio",
    name: "Studio",
    summary: "Multi-disciplinary programmes spanning brand, media, and digital.",
    suitedFor: "Brands coordinating design, content, and web in one partner.",
    includes: [
      "Cross-service roadmap",
      "Shared creative direction",
      "Bi-weekly check-ins",
      "Priority production slots",
    ],
    pricingNote: "Scoped after discovery. No public rate card until commercial terms are approved.",
  },
  {
    slug: "partner",
    name: "Partner",
    summary: "Ongoing retainer for teams that need continuous creative and technical support.",
    suitedFor: "Organisations with a steady pipeline of campaigns and product updates.",
    includes: [
      "Monthly capacity allocation",
      "Roadmap planning",
      "Dedicated communication channel",
      "Quarterly strategy reviews",
    ],
    pricingNote: "Retainer quotes are custom. Contact us with expected monthly volume.",
  },
];

export const blogCategories = [
  "Studio",
  "Design",
  "Photography",
  "Technology",
  "Marketing",
] as const;

export type BlogCategory = (typeof blogCategories)[number];

export type BlogArticle = {
  slug: string;
  title: string;
  excerpt: string;
  category: BlogCategory;
  readingTime: string;
  publishedLabel: string;
  body: string[];
  isSample: true;
};

export const blogArticles: BlogArticle[] = [
  {
    slug: "sample-monochrome-systems",
    title: "Why monochrome systems still earn attention",
    excerpt:
      "Sample article on restraint, contrast, and typography in brand systems.",
    category: "Design",
    readingTime: "5 min",
    publishedLabel: "Sample",
    body: [
      "This is sample editorial content for blog layout review. It is not a published studio essay.",
      "Monochrome systems force hierarchy through type, spacing, and photography rather than decorative colour.",
      "When live articles ship through the CMS, this placeholder will be replaced without changing the template.",
    ],
    isSample: true,
  },
  {
    slug: "sample-jewellery-light",
    title: "Lighting jewellery without the glitter cliché",
    excerpt:
      "Sample notes on controlled reflections and macro clarity for jewellery stills.",
    category: "Photography",
    readingTime: "4 min",
    publishedLabel: "Sample",
    body: [
      "Sample photography notes for category filters and article templates.",
      "Controlled specular highlights matter more than blanket sparkle effects.",
      "Replace with photographer-authored posts when content operations begin.",
    ],
    isSample: true,
  },
  {
    slug: "sample-next-performance",
    title: "Performance habits for marketing sites on Next.js",
    excerpt:
      "Sample technical article covering images, fonts, and motion budgets.",
    category: "Technology",
    readingTime: "7 min",
    publishedLabel: "Sample",
    body: [
      "Sample engineering article used to validate blog detail layouts.",
      "Prefer measurable budgets over decorative motion that ignores reduced-motion preferences.",
      "CMS-authored posts will inherit this structure in Phase 3.",
    ],
    isSample: true,
  },
  {
    slug: "sample-festival-calendar",
    title: "Building a festival content calendar that teams can keep",
    excerpt:
      "Sample marketing piece on planning seasonal creatives without last-minute chaos.",
    category: "Marketing",
    readingTime: "6 min",
    publishedLabel: "Sample",
    body: [
      "Sample marketing guidance for blog cards and related-article modules.",
      "Calendars only work when templates and approvals are designed together.",
      "Do not present this as client-proven strategy until real posts replace it.",
    ],
    isSample: true,
  },
  {
    slug: "sample-studio-notes",
    title: "Studio notes from Surat",
    excerpt:
      "Sample studio journal entry for tone-of-voice and about-adjacent storytelling.",
    category: "Studio",
    readingTime: "3 min",
    publishedLabel: "Sample",
    body: [
      "Sample studio voice content for the blog index and detail pages.",
      "The Prince Digital is based in Surat — future posts can share process without fabricating awards.",
      "Marked as sample until editorial publishing is live.",
    ],
    isSample: true,
  },
];

export function getArticleBySlug(slug: string) {
  return blogArticles.find((article) => article.slug === slug);
}

export function getRelatedArticles(slug: string, limit = 3) {
  const current = getArticleBySlug(slug);
  if (!current) return blogArticles.slice(0, limit);
  return blogArticles
    .filter(
      (article) =>
        article.slug !== slug && article.category === current.category,
    )
    .concat(
      blogArticles.filter(
        (article) =>
          article.slug !== slug && article.category !== current.category,
      ),
    )
    .slice(0, limit);
}

export const aboutContent = {
  intro:
    "The Prince Digital is a Surat-based creative and technology studio. We partner with brands that care about craft — building identities, visuals, and digital products that feel intentional rather than templated.",
  mission:
    "To create brands, media, and digital experiences that earn attention through clarity, craft, and technology used with restraint.",
  vision:
    "To be the studio teams in India trust when creativity and engineering need to sit in the same room — without theatre or fabricated claims.",
  philosophy: [
    "Editorial restraint over decorative noise",
    "Systems that teams can actually maintain",
    "Honest scoping — no invented metrics or fake testimonials",
    "Motion and technology in service of the story",
  ],
  capabilities: [
    "Brand identity and graphic systems",
    "Photography, jewellery, product, and fashion imagery",
    "Videography and commercial reels",
    "Websites, commerce, and custom software",
    "Digital marketing, social, SEO, and AI automation",
  ],
};

export const privacyDraftSections = [
  {
    title: "Who we are",
    body: "Draft: This policy will describe The Prince Digital as the data controller for this website, with contact details for privacy requests. Replace with counsel-approved language.",
  },
  {
    title: "Information we collect",
    body: "Draft: Outline of contact form fields, technical logs, cookies/analytics (if any), and communications. No live analytics vendor is assumed in Phase 2.",
  },
  {
    title: "How we use information",
    body: "Draft: Responding to inquiries, delivering services, improving the site, and legal compliance. Requires legal review before publication.",
  },
  {
    title: "Sharing and processors",
    body: "Draft: List of processors (hosting, email, CRM) to be completed when vendors are contracted. Do not publish placeholders as facts.",
  },
  {
    title: "Retention and rights",
    body: "Draft: Retention periods and rights under applicable Indian law. Must be confirmed by qualified counsel.",
  },
];

export const termsDraftSections = [
  {
    title: "Agreement to terms",
    body: "Draft: Visitors agree to these terms by using the site. Final wording requires legal approval.",
  },
  {
    title: "Services and proposals",
    body: "Draft: Website content is informational. Binding scopes, fees, and timelines appear only in written proposals or contracts.",
  },
  {
    title: "Intellectual property",
    body: "Draft: Site content and brand assets belong to The Prince Digital or licensors unless a contract states otherwise.",
  },
  {
    title: "Demo and sample content",
    body: "Draft: Portfolio, case study, and blog samples marked as demo/sample are illustrative and not client endorsements or guaranteed outcomes.",
  },
  {
    title: "Limitation of liability",
    body: "Draft: Limitation and governing law clauses must be inserted by counsel before this page is treated as live legal terms.",
  },
];
