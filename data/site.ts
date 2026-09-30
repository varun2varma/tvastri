/**
 * TVASTRI — single source of truth for all editable website content.
 *
 * Anything marked `PLACEHOLDER` is NOT a verified company claim.
 * Replace it with real, approved content before launch.
 */

export type NavChild = { label: string; href: string; description?: string };
export type NavItem = { label: string; href: string; children?: NavChild[] };

export const brand = {
  name: "TVASTRI",
  legalName: "TVASTRI INNOVATIONS PRIVATE LIMITED",
  legalNameDisplay: "TVASTRI Innovations Private Limited",
  tagline: "Technology • Innovation • Precision",
  footerTagline: "Engineering a clearer tomorrow.",
} as const;

/* ------------------------------------------------------------------ */
/* Solutions (used by nav, solutions cards, routes, footer)            */
/* ------------------------------------------------------------------ */
export type SolutionIcon = "cloud" | "code" | "ai" | "data" | "consulting";

export type Solution = {
  slug: string;
  title: string;
  description: string;
  /** Extra copy revealed on hover / focus / tap. */
  detail: string;
  capabilities: string[];
  icon: SolutionIcon;
};

export const solutions: Solution[] = [
  {
    slug: "cloud-solutions",
    title: "Cloud Solutions",
    description: "Scalable, secure and high-performance cloud infrastructure.",
    detail: "Architecture, migration and operations for systems that stay dependable as they grow.",
    capabilities: ["Cloud architecture", "Migration & modernisation", "DevOps & reliability"],
    icon: "cloud",
  },
  {
    slug: "software-development",
    title: "Software Development",
    description: "Custom web and mobile applications for your business needs.",
    detail: "Product engineering from first prototype to production, built on maintainable foundations.",
    capabilities: ["Web platforms", "Mobile applications", "APIs & integrations"],
    icon: "code",
  },
  {
    slug: "ai-automation",
    title: "AI & Automation",
    description: "Intelligent systems to automate and accelerate your operations.",
    detail: "Practical AI and workflow automation applied where it removes real operational friction.",
    capabilities: ["Workflow automation", "Applied machine learning", "AI-assisted tooling"],
    icon: "ai",
  },
  {
    slug: "data-analytics",
    title: "Data & Analytics",
    description: "Turn data into actionable insights for better decisions.",
    detail: "Pipelines, warehouses and dashboards that give teams one clear view of the business.",
    capabilities: ["Data engineering", "Analytics & BI", "Reporting systems"],
    icon: "data",
  },
  {
    slug: "it-consulting",
    title: "IT Consulting",
    description: "Strategic guidance for your digital transformation.",
    detail: "Structured technology strategy, audits and roadmaps that lead to clear decisions.",
    capabilities: ["Technology strategy", "Architecture review", "Delivery advisory"],
    icon: "consulting",
  },
];

/* ------------------------------------------------------------------ */
/* Industries (PLACEHOLDER list — edit to the industries you serve)    */
/* ------------------------------------------------------------------ */
export const industries: NavChild[] = [
  { label: "Media & Content", href: "/industries#media-content" },
  { label: "Logistics", href: "/industries#logistics" },
  { label: "Fintech", href: "/industries#fintech" },
  { label: "Retail & D2C", href: "/industries#retail" },
  { label: "Real Estate", href: "/industries#real-estate" },
];

/* ------------------------------------------------------------------ */
/* Navigation                                                          */
/* ------------------------------------------------------------------ */
export const navigation: NavItem[] = [
  {
    label: "Solutions",
    href: "/solutions",
    children: solutions.map((s) => ({
      label: s.title,
      href: `/solutions/${s.slug}`,
      description: s.description,
    })),
  },
  { label: "Industries", href: "/industries", children: industries },
  { label: "Products", href: "/products" },
  { label: "About", href: "/about" },
  { label: "Careers", href: "/careers" },
  { label: "Insights", href: "/insights" },
];

export const navCta = { label: "Let's Talk", href: "/contact" } as const;

/* ------------------------------------------------------------------ */
/* Hero                                                                */
/* ------------------------------------------------------------------ */
export const hero = {
  eyebrow: "Engineering Clarity",
  headline: ["Technology", "built with"],
  headlineAccent: "precision.",
  copy: "We design and engineer digital solutions that turn complex challenges into practical systems.",
  primaryCta: { label: "Explore Solutions", href: "/solutions" },
  secondaryCta: { label: "Talk to Us", href: "/contact" },
  /** PLACEHOLDER values — replace with verified figures. */
  stats: [
    { value: 20, suffix: "+", label: "Projects" },
    { value: 12, suffix: "+", label: "Technologies" },
    { value: 5, suffix: "+", label: "Industries" },
  ],
  /** Floating labels around the 3D system. Keep configurable; only list real offerings. */
  labels: [
    { key: "ai", title: "AI", caption: "Intelligence in Action", position: "top-left" },
    { key: "cloud", title: "Cloud", caption: "Scalable Infrastructure", position: "top-right" },
    { key: "data", title: "Data", caption: "From Insights to Impact", position: "mid-right" },
    { key: "software", title: "Software", caption: "Products & Platforms", position: "bottom-left" },
    { key: "automation", title: "Automation", caption: "Smarter Operations", position: "bottom-right" },
  ],
} as const;

/* ------------------------------------------------------------------ */
/* Ecosystem bar (PLACEHOLDER — list only platforms TVASTRI works with) */
/* ------------------------------------------------------------------ */
export type LogoItem = { name: string; icon?: string };

export const ecosystem = {
  label: "Technology ecosystem",
  items: [
    { name: "Google Cloud", icon: "siGooglecloud" },
    { name: "AWS" },
    { name: "Microsoft" },
    { name: "Vercel", icon: "siVercel" },
    { name: "Supabase", icon: "siSupabase" },
    { name: "Meta", icon: "siMeta" },
    { name: "Razorpay", icon: "siRazorpay" },
  ] satisfies LogoItem[],
};

/* ------------------------------------------------------------------ */
/* Approach                                                            */
/* ------------------------------------------------------------------ */
export const approach = {
  eyebrow: "Our Approach",
  headline: "Complexity in.",
  headlineAccent: "Clarity out.",
  copy: "We simplify complex business and technology challenges through structured thinking, modern engineering and practical execution.",
  cta: { label: "See How It Works", href: "#process" },
  stages: ["Chaos", "Transformation", "Structure"],
  leftLabel: "Complex Challenges",
  rightLabel: "Scalable Solutions",
} as const;

export const solutionsSection = {
  eyebrow: "What We Engineer",
  headline: "End-to-end Technology Solutions for Modern Businesses",
  cta: { label: "Explore All Solutions", href: "/solutions" },
} as const;

/* ------------------------------------------------------------------ */
/* Process                                                             */
/* ------------------------------------------------------------------ */
export type ProcessIcon = "discover" | "design" | "engineer" | "deploy" | "evolve";

export const process = {
  eyebrow: "Our Process",
  headline: "From Idea to Infrastructure.",
  copy: "A structured approach to build, deploy and scale technology solutions that create real business impact.",
  steps: [
    { number: "01", title: "Discover", description: "Understand goals and challenges.", icon: "discover" },
    { number: "02", title: "Design", description: "Plan the right architecture.", icon: "design" },
    { number: "03", title: "Engineer", description: "Build with precision and best practices.", icon: "engineer" },
    { number: "04", title: "Deploy", description: "Launch with confidence and minimal disruption.", icon: "deploy" },
    { number: "05", title: "Evolve", description: "Optimise and scale for long-term growth.", icon: "evolve" },
  ] satisfies { number: string; title: string; description: string; icon: ProcessIcon }[],
};

/* ------------------------------------------------------------------ */
/* Selected work (PLACEHOLDER case studies — no real client claims)     */
/* ------------------------------------------------------------------ */
export type CaseStudy = {
  slug: string;
  category: string;
  title: string;
  description: string;
  /** Optional photo path in /public. When omitted a brand illustration is used. */
  image?: string;
  visual: "dashboard" | "logistics" | "towers";
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "creator-ecosystem-platform",
    category: "Media & Content",
    title: "Scalable Platform for Creator Ecosystem",
    description: "PLACEHOLDER — a platform engineered to connect, manage and scale creator workflows.",
    visual: "dashboard",
  },
  {
    slug: "smart-operations-automation",
    category: "Logistics",
    title: "Smart Operations with Automation",
    description: "PLACEHOLDER — workflow automation that brings clarity to day-to-day operations.",
    visual: "logistics",
  },
  {
    slug: "data-driven-growth-platform",
    category: "Fintech",
    title: "Data-Driven Growth Platform",
    description: "PLACEHOLDER — a data foundation that turns raw signals into decisions.",
    visual: "towers",
  },
];

export const workSection = {
  eyebrow: "Selected Work",
  headline: "Real Problems. Real Solutions.",
  cta: { label: "View All Case Studies", href: "/case-studies" },
} as const;

/* ------------------------------------------------------------------ */
/* Metrics (PLACEHOLDER — must be replaced by verified figures)         */
/* ------------------------------------------------------------------ */
export const metrics = {
  headline: ["Engineering", "at Scale"],
  copy: "Delivering impactful technology solutions across industries.",
  items: [
    { value: 20, suffix: "+", label: "Projects Delivered" },
    { value: 12, suffix: "+", label: "Technologies" },
    { value: 5, suffix: "+", label: "Industries" },
    { value: 100, suffix: "%", label: "Client Focus" },
  ],
};

/* ------------------------------------------------------------------ */
/* Technology stack (PLACEHOLDER — list only what TVASTRI really uses)  */
/* ------------------------------------------------------------------ */
export const techStack = {
  eyebrow: "Technology Stack",
  headline: "Built with the Best in the Ecosystem.",
  copy: "We work with modern, reliable and widely-adopted technologies to deliver scalable and future-ready solutions.",
  items: [
    { name: "Next.js", icon: "siNextdotjs" },
    { name: "React", icon: "siReact" },
    { name: "Node.js", icon: "siNodedotjs" },
    { name: "Python", icon: "siPython" },
    { name: "AWS" },
    { name: "Google Cloud", icon: "siGooglecloud" },
    { name: "Docker", icon: "siDocker" },
    { name: "Kubernetes", icon: "siKubernetes" },
    { name: "PostgreSQL", icon: "siPostgresql" },
    { name: "Supabase", icon: "siSupabase" },
  ] satisfies LogoItem[],
};

/* ------------------------------------------------------------------ */
/* Principles (from the brand guide)                                    */
/* ------------------------------------------------------------------ */
export const principles = {
  eyebrow: "Why TVASTRI",
  headline: "Built on Four Core Principles.",
  items: [
    { key: "precision", title: "Precision", lines: ["Clean geometry.", "Disciplined execution."] },
    { key: "modern", title: "Modern", lines: ["Digital-first.", "Simple and current."] },
    { key: "confident", title: "Confident", lines: ["Strong engineering.", "Clear decisions."] },
    { key: "innovative", title: "Innovative", lines: ["Technology-forward.", "Practical innovation."] },
  ],
} as const;

/* ------------------------------------------------------------------ */
/* Final CTA                                                           */
/* ------------------------------------------------------------------ */
export const finalCta = {
  eyebrow: "Let's Build What's Next",
  headline: ["Have a complex", "problem to solve?"],
  copy: "Let's engineer the right solution together.",
  cta: { label: "Start a Conversation", href: "/contact" },
  rail: ["Ideas", "Technology", "People", "Progress"],
} as const;

/* ------------------------------------------------------------------ */
/* Footer                                                              */
/* ------------------------------------------------------------------ */
export const footer = {
  columns: [
    {
      title: "Solutions",
      links: solutions.map((s) => ({ label: s.title, href: `/solutions/${s.slug}` })),
    },
    {
      title: "Company",
      links: [
        { label: "About", href: "/about" },
        { label: "Careers", href: "/careers" },
        { label: "Blog", href: "/insights" },
        { label: "Contact", href: "/contact" },
      ],
    },
    {
      title: "Resources",
      links: [
        { label: "Case Studies", href: "/case-studies" },
        { label: "Insights", href: "/insights" },
        { label: "Privacy Policy", href: "/privacy" },
        { label: "Terms", href: "/terms" },
      ],
    },
  ],
  newsletter: { title: "Stay Updated", copy: "Get the latest insights and updates." },
  /** PLACEHOLDER URLs — point to the real profiles. Remove an entry to hide it. */
  social: [
    { label: "LinkedIn", href: "https://www.linkedin.com/", icon: "linkedin" },
    { label: "X", href: "https://x.com/", icon: "x" },
    { label: "Instagram", href: "https://www.instagram.com/", icon: "instagram" },
    { label: "YouTube", href: "https://www.youtube.com/", icon: "youtube" },
  ],
  /** PLACEHOLDER contact — replace with the real inbox. */
  contactEmail: "hello@tvastri.com",
} as const;

/** Flat list used by the search dialog. */
export const searchIndex: NavChild[] = [
  ...solutions.map((s) => ({ label: s.title, href: `/solutions/${s.slug}`, description: s.description })),
  ...caseStudies.map((c) => ({ label: c.title, href: `/case-studies/${c.slug}`, description: c.category })),
  { label: "About", href: "/about" },
  { label: "Careers", href: "/careers" },
  { label: "Insights", href: "/insights" },
  { label: "Products", href: "/products" },
  { label: "Industries", href: "/industries" },
  { label: "Contact", href: "/contact" },
];
