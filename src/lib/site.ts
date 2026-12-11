/**
 * Single source of truth for brand facts and site content.
 * Only genuine company information lives here — no invented clients,
 * metrics, awards, team size or history.
 */

export const site = {
  name: "SYLPHCORPS TECHNOLOGIES",
  shortName: "SylphCorps",
  tagline: "Innovation in Motion.",
  url: "https://tech.sylphcorps.com",
  email: "tech@sylphcorps.com",
  description:
    "SYLPHCORPS TECHNOLOGIES is a digital engineering studio building premium websites, web applications, mobile apps, SaaS platforms and AI-powered solutions.",
  /** Sister brand owned by the same founders. */
  sister: { name: "SylphCorps Media", url: "https://sylphcorpsmedia.com" },
  /**
   * Where the contact form sends enquiries. This site is static (GitHub Pages), so the
   * parent site, sylphcorps.com, receives them and forwards them with its server-only key.
   * NEXT_PUBLIC_CONTACT_ENDPOINT can point elsewhere while developing; it is a URL, not a secret.
   */
  contactEndpoint: process.env.NEXT_PUBLIC_CONTACT_ENDPOINT || "https://sylphcorps.com/api/contact/tech",
} as const;

export type NavItem = { label: string; href: string };

export const mainNav: NavItem[] = [
  { label: "Home", href: "/#top" },
  { label: "Services", href: "/#services" },
  { label: "Expertise", href: "/#expertise" },
  { label: "Work", href: "/#work" },
  { label: "About", href: "/#about" },
  { label: "Insights", href: "/insights" },
];

/* ───────────────────────── Services ───────────────────────── */

export type ServiceVisual = "browser" | "dashboard" | "phone" | "network";

export type Service = {
  slug: string;
  index: string;
  title: string;
  short: string;
  description: string;
  capabilities: string[];
  visual: ServiceVisual;
  /** Long-form copy for the dedicated landing page. */
  intro: string;
  approach: { title: string; body: string }[];
  seoTitle: string;
  seoDescription: string;
};

export const services: Service[] = [
  {
    slug: "website-engineering",
    index: "01",
    title: "Website Engineering",
    short: "Websites",
    description:
      "High-performance, visually exceptional websites engineered for speed, accessibility, conversions, and scalability.",
    capabilities: [
      "Corporate websites",
      "Brand websites",
      "E-commerce platforms",
      "Landing pages",
      "Headless CMS",
      "SEO-ready architecture",
    ],
    visual: "browser",
    intro:
      "Your website is often the first product a customer uses. We engineer it like one — fast on every device, accessible to everyone, easy for your team to update, and built on an architecture that grows with your business.",
    approach: [
      {
        title: "Performance by default",
        body: "Server rendering, image optimisation, code-splitting and careful use of JavaScript so pages load quickly on real-world mobile networks.",
      },
      {
        title: "Accessible and search-ready",
        body: "Semantic HTML, keyboard support, structured data, sitemaps and clean metadata are part of the build — not an afterthought.",
      },
      {
        title: "Content your team controls",
        body: "Headless CMS integrations so marketing teams can publish without waiting on developers, while design quality stays intact.",
      },
    ],
    seoTitle: "Website Engineering — Premium, High-Performance Websites",
    seoDescription:
      "Corporate, brand and e-commerce websites engineered for speed, accessibility, SEO and conversion by SYLPHCORPS TECHNOLOGIES.",
  },
  {
    slug: "web-application-development",
    index: "02",
    title: "Web Application Development",
    short: "Web Applications",
    description:
      "Powerful web applications designed around complex business workflows and real-world user needs.",
    capabilities: [
      "SaaS platforms",
      "Admin dashboards",
      "CRM and ERP systems",
      "Customer portals",
      "Real-time applications",
      "API integrations",
    ],
    visual: "dashboard",
    intro:
      "From internal tools to customer-facing platforms, we design and build web applications that make complex work feel simple — with the architecture, security and observability to run them with confidence.",
    approach: [
      {
        title: "Workflow-first design",
        body: "We map how people actually work before writing code, so the product fits the business instead of the other way around.",
      },
      {
        title: "Robust architecture",
        body: "Typed APIs, well-modelled data, role-based access and automated tests keep the application maintainable as it grows.",
      },
      {
        title: "Integrated with your stack",
        body: "Payments, identity, CRMs, ERPs and third-party APIs connected cleanly, with clear boundaries and error handling.",
      },
    ],
    seoTitle: "Web Application Development — SaaS, Dashboards & Portals",
    seoDescription:
      "Custom web applications, SaaS platforms, dashboards, CRM/ERP systems and customer portals engineered by SYLPHCORPS TECHNOLOGIES.",
  },
  {
    slug: "mobile-app-development",
    index: "03",
    title: "Mobile Application Development",
    short: "Mobile Apps",
    description:
      "Intuitive and reliable mobile experiences built for modern iOS and Android users.",
    capabilities: [
      "iOS applications",
      "Android applications",
      "Cross-platform development",
      "React Native",
      "Flutter",
      "Backend integrations",
    ],
    visual: "phone",
    intro:
      "We build mobile apps that feel at home on every device — smooth, dependable and thoughtfully designed — choosing native or cross-platform technology based on what your product genuinely needs.",
    approach: [
      {
        title: "The right technology choice",
        body: "Swift and Kotlin where native depth matters, React Native or Flutter where one codebase serves both platforms best.",
      },
      {
        title: "Built for real conditions",
        body: "Offline states, slow networks, push notifications and accessibility settings are designed and tested from the start.",
      },
      {
        title: "Store-ready delivery",
        body: "Release pipelines, crash reporting and store submission support so launches are predictable.",
      },
    ],
    seoTitle: "Mobile App Development — iOS, Android, React Native & Flutter",
    seoDescription:
      "Native and cross-platform mobile applications for iOS and Android, built with Swift, Kotlin, React Native and Flutter by SYLPHCORPS TECHNOLOGIES.",
  },
  {
    slug: "saas-ai-solutions",
    index: "04",
    title: "SaaS & AI Solutions",
    short: "SaaS & AI",
    description:
      "Scalable software products and intelligent automation systems that help businesses operate smarter.",
    capabilities: [
      "SaaS product development",
      "AI integrations",
      "Workflow automation",
      "Cloud applications",
      "Custom software",
      "Intelligent business tools",
    ],
    visual: "network",
    intro:
      "We help teams turn ideas into subscription products and put AI to practical use — automating repetitive work, surfacing insight and building intelligent tools that people trust.",
    approach: [
      {
        title: "Product thinking",
        body: "Multi-tenancy, billing, onboarding and analytics planned as product decisions, not bolted on later.",
      },
      {
        title: "Practical AI",
        body: "Language models, retrieval and agents applied where they measurably help — with guardrails, evaluation and human oversight.",
      },
      {
        title: "Cloud-native foundations",
        body: "Containerised services, managed infrastructure and monitoring so the product scales without surprises.",
      },
    ],
    seoTitle: "SaaS & AI Solutions — Product Development and Automation",
    seoDescription:
      "SaaS product development, AI integrations, AI agents and workflow automation engineered by SYLPHCORPS TECHNOLOGIES.",
  },
];

/* ───────────────────────── Process ───────────────────────── */

export const processSteps = [
  { n: "01", title: "Discover", body: "Understand business objectives, users, and technical requirements." },
  { n: "02", title: "Strategize", body: "Create product architecture, technical roadmaps, and user journeys." },
  { n: "03", title: "Design", body: "Develop intuitive interfaces, visual systems, and prototypes." },
  { n: "04", title: "Engineer", body: "Build robust frontend, backend, APIs, and application infrastructure." },
  { n: "05", title: "Launch", body: "Deploy, optimize, test, and release the product." },
  { n: "06", title: "Evolve", body: "Maintain, monitor, improve, and scale the solution." },
] as const;

/* ───────────────────────── Technology ───────────────────────── */

export type TechGroup = { category: string; items: string[] };

export const techGroups: TechGroup[] = [
  { category: "Frontend", items: ["React", "Next.js", "TypeScript", "Tailwind CSS"] },
  { category: "Backend", items: ["Node.js", "Python", "Django", "FastAPI"] },
  { category: "Mobile", items: ["React Native", "Flutter", "Swift", "Kotlin"] },
  { category: "Database", items: ["PostgreSQL", "MongoDB", "Redis", "MySQL"] },
  { category: "Infrastructure", items: ["AWS", "Google Cloud", "Docker", "Vercel"] },
  { category: "AI", items: ["OpenAI APIs", "Machine Learning", "AI Agents", "Workflow Automation"] },
];

/* ───────────────────────── Concept work ───────────────────────── */

export type ConceptMockup = "corporate" | "saas" | "commerce" | "mobile" | "ai";

export type ConceptProject = {
  id: string;
  title: string;
  category: string;
  description: string;
  stack: string[];
  mockup: ConceptMockup;
  /** What the concept explores — shown in the detail view. */
  highlights: string[];
};

export const conceptProjects: ConceptProject[] = [
  {
    id: "corporate",
    title: "Editorial Corporate Website",
    category: "Corporate Website",
    description:
      "A design concept for a corporate site with editorial storytelling, a headless CMS and sub-second page loads.",
    stack: ["Next.js", "TypeScript", "Headless CMS", "Vercel"],
    mockup: "corporate",
    highlights: [
      "Editorial layout system with reusable content blocks",
      "Statically generated pages with on-demand revalidation",
      "Accessible navigation and structured data for search",
    ],
  },
  {
    id: "saas",
    title: "Real-time Analytics Dashboard",
    category: "SaaS Dashboard",
    description:
      "A concept analytics workspace with real-time charts, role-based access and a composable widget grid.",
    stack: ["React", "Node.js", "PostgreSQL", "Redis"],
    mockup: "saas",
    highlights: [
      "Live-updating widgets over WebSockets",
      "Multi-tenant data model with workspace roles",
      "Keyboard-first command palette",
    ],
  },
  {
    id: "commerce",
    title: "Premium Commerce Storefront",
    category: "E-commerce Platform",
    description:
      "A concept storefront for a premium brand, pairing immersive product pages with a fast, frictionless checkout.",
    stack: ["Next.js", "Headless Commerce", "Tailwind CSS", "AWS"],
    mockup: "commerce",
    highlights: [
      "Image-led product storytelling with optimised media",
      "Cart and checkout designed for one-handed mobile use",
      "Inventory and order sync through APIs",
    ],
  },
  {
    id: "mobile",
    title: "Offline-first Wellbeing App",
    category: "Mobile Application",
    description:
      "A cross-platform wellbeing app concept with offline-first sync, gentle motion and native-feeling navigation.",
    stack: ["React Native", "TypeScript", "FastAPI", "PostgreSQL"],
    mockup: "mobile",
    highlights: [
      "Offline-first data with background sync",
      "Shared design tokens across iOS and Android",
      "Accessible type scaling and haptic feedback",
    ],
  },
  {
    id: "ai",
    title: "Document-aware AI Assistant",
    category: "AI-Powered Business Tool",
    description:
      "A concept assistant that answers questions over company documents and drafts routine workflows for review.",
    stack: ["Python", "OpenAI APIs", "Vector Search", "Docker"],
    mockup: "ai",
    highlights: [
      "Retrieval over private documents with source citations",
      "Agent actions require human approval",
      "Evaluation suite to track answer quality",
    ],
  },
];

/* ───────────────────────── Why us ───────────────────────── */

export const pillars = [
  { n: "01", title: "Engineering First", body: "Every solution is built with performance, architecture, and maintainability in mind.", icon: "cpu" },
  { n: "02", title: "Design That Matters", body: "We believe powerful technology deserves thoughtful user experiences.", icon: "pen" },
  { n: "03", title: "Built to Scale", body: "We build digital foundations that can evolve with business requirements.", icon: "layers" },
  { n: "04", title: "Long-Term Thinking", body: "We focus on sustainable solutions, continuous improvement, and lasting partnerships.", icon: "infinity" },
] as const;

/* ───────────────────────── Contact ───────────────────────── */

export const projectTypes = [
  "Website Development",
  "Web Application",
  "Mobile Application",
  "SaaS Development",
  "AI & Automation",
  "Custom Software",
  "Other",
] as const;

export const budgets = [
  "Under $5,000",
  "$5,000 – $15,000",
  "$15,000 – $50,000",
  "$50,000+",
  "Not sure yet",
] as const;
